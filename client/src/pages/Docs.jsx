import React, { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { marked } from 'marked'
import { useOutline } from '../App.jsx'

export default function Docs() {
	const location = useLocation()
	const navigate = useNavigate()
	const { showOutline, setShowOutline } = useOutline()
	const [tree, setTree] = useState([])
	const [content, setContent] = useState('')
	const [showLeft, setShowLeft] = useState(false)



	const query = new URLSearchParams(location.search)
	const path = query.get('path') || ''

	// 添加文档页面的CSS类
	useEffect(() => {
		document.body.classList.add('docs-page')
		return () => {
			document.body.classList.remove('docs-page')
		}
	}, [])

	// 控制文档内容滚动
	useEffect(() => {
		const body = document.body
		const docsPage = document.querySelector('.docs-page')

		if (showLeft || showOutline) {
			body.classList.add('scroll-disabled')
			if (docsPage) {
				docsPage.classList.add('scroll-disabled')
			}
		} else {
			body.classList.remove('scroll-disabled')
			if (docsPage) {
				docsPage.classList.remove('scroll-disabled')
			}
		}

		// 清理函数
		return () => {
			body.classList.remove('scroll-disabled')
			if (docsPage) {
				docsPage.classList.remove('scroll-disabled')
			}
		}
	}, [showLeft, showOutline])

	useEffect(() => {
		fetch('/api/docs/tree').then(r => r.json()).then(setTree)
	}, [])

	// When no path provided, navigate to the first document in the tree
	useEffect(() => {
		if (!path && Array.isArray(tree) && tree.length > 0) {
			const first = findFirstFilePath(tree)
			if (first) {
				navigate(`/docs?path=${encodeURIComponent(first)}`, { replace: true })
			}
		}
	}, [path, tree, navigate])

	useEffect(() => {
		if (!path) return
		fetch(`/api/docs?path=${encodeURIComponent(path)}`)
			.then(r => r.json())
			.then(d => setContent(d.content || ''))
			.catch(err => {
				console.error('Error fetching content:', err)
				setContent('')
			})
	}, [path])

	const html = useMemo(() => {
		if (!content) return ''

		const renderer = new marked.Renderer()
		renderer.heading = (text, level) => {
			const slug = slugify(text)
			return `<h${level} id="${slug}">${text}</h${level}>`
		}

		return marked.parse(content, {
			renderer,
			gfm: true,
			breaks: true,
			headerIds: true,
			headerPrefix: ''
		})
	}, [content])
	const headings = useMemo(() => {
		if (!content) return []
		return extractHeadings(content)
	}, [content])

	return (
		<>
			{/* 移动端专用导航栏 */}
			<div className={`mobile-docs-nav ${(showLeft || showOutline) ? 'disabled' : ''}`}>
				<button
					className="mobile-nav-btn mobile-nav-left"
					onClick={() => setShowLeft(true)}
					aria-label="打开文档目录"
					disabled={showLeft || showOutline}
				>
					目录
				</button>
				<div className="mobile-nav-logo">
					<button
						className="logo-btn"
						onClick={() => navigate('/')}
						aria-label="返回首页"
						disabled={showLeft || showOutline}
					>
						<span className="logo-text">Graphic2UI</span>
					</button>
				</div>
				<button
					className="mobile-nav-btn mobile-nav-right"
					onClick={() => setShowOutline(true)}
					aria-label="打开文档大纲"
					disabled={showLeft || showOutline}
				>
					大纲
				</button>
			</div>

			<div className="docs-grid">

				{/* Left: Tree (desktop) */}
				<aside className="docs-nav">
					<h3 className="section-title">文档目录</h3>
					<div className="nav-content">
						<Tree tree={tree} currentPath={path} onSelect={(p) => navigate(`/docs?path=${encodeURIComponent(p)}`)} />
					</div>
				</aside>

				{/* Center: content */}
				<article className="docs-content">
					<div className="content-inner">
						<div className="markdown" dangerouslySetInnerHTML={{ __html: html }} />
					</div>
				</article>

				{/* Right: TOC (desktop) */}
				<aside className="docs-toc">
					<h3 className="section-title">大纲</h3>
					<div className="toc-content">
						<TOC headings={headings} onItemClick={() => { }} />
					</div>
				</aside>



				{/* 右侧滑出大纲抽屉 - 从导航栏按钮触发 */}
				{showOutline && <Backdrop onClose={() => setShowOutline(false)} />}
				<div className={`outline-drawer ${showOutline ? 'open' : ''}`}>
					<div className="outline-drawer-header">
						<h3 className="outline-drawer-title">文档大纲</h3>
						<button className="outline-drawer-close" onClick={() => setShowOutline(false)}>
							✕
						</button>
					</div>
					<div className="outline-drawer-content">
						<TOC headings={headings} onItemClick={() => setShowOutline(false)} />
					</div>
				</div>

				{/* 左侧文档目录抽屉 */}
				{showLeft && <Backdrop onClose={() => setShowLeft(false)} />}
				<div className={`drawer drawer-left ${showLeft ? 'open' : ''}`}>
					<div className="drawer-header">
						<h3 className="drawer-title">文档目录</h3>
						<button className="drawer-close" onClick={() => setShowLeft(false)}>✕</button>
					</div>
					<div className="drawer-content">
						<Tree tree={tree} currentPath={path} onSelect={(p) => { setShowLeft(false); navigate(`/docs?path=${encodeURIComponent(p)}`) }} />
					</div>
				</div>
			</div>
		</>
	)
}

function Tree({ tree, currentPath, onSelect }) {
	return (
		<div>
			{tree.map((node) => (
				<TreeNode key={node.path} node={node} currentPath={currentPath} onSelect={onSelect} />
			))}
		</div>
	)
}

function TreeNode({ node, currentPath, onSelect }) {
	if (node.type === 'dir') {
		return (
			<div className="tree-dir">
				<div className="tree-dir-title">{getDirTitle(node.name)}</div>
				<div className="tree-children">
					{node.children?.map((child) => (
						<TreeNode key={child.path} node={child} currentPath={currentPath} onSelect={onSelect} />
					))}
				</div>
			</div>
		)
	}
	return (
		<button
			onClick={() => onSelect(node.path)}
			className={`tree-file-btn ${node.path === currentPath ? 'active' : ''}`}
		>
			{node.title || node.name}
		</button>
	)
}

function TOC({ headings, onItemClick }) {
	if (!headings || !headings.length) {
		return <div className="toc-empty">暂无大纲</div>
	}

	return (
		<div>
			{headings.map((h, i) => (
				<a
					key={i}
					href={`#${h.slug}`}
					onClick={onItemClick}
					className="toc-link"
					style={{ paddingLeft: (h.level - 1) * 8 }}
				>
					{h.text}
				</a>
			))}
		</div>
	)
}

function slugify(text) {
	return String(text)
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\u4e00-\u9fa5\s-]/gi, '')
		.replace(/\s+/g, '-')
		.replace(/^-+|-+$/g, '') // 移除开头和结尾的连字符
}

function extractHeadings(md) {
	if (!md || typeof md !== 'string' || md.trim() === '') {
		return []
	}

	const lines = md.split(/\r?\n/)
	const hs = []

	for (const line of lines) {
		const trimmedLine = line.trim()

		// 匹配 Markdown 标题格式：# 标题
		const m = trimmedLine.match(/^(#{1,6})\s+(.+)$/)
		if (m) {
			const level = m[1].length
			const text = m[2].trim()
			const slug = slugify(text)
			hs.push({ level, text, slug })
		}
	}

	return hs
}

function Backdrop({ onClose }) {
	return <div className="backdrop" onClick={onClose} />
}

function findFirstFilePath(nodes) {
	for (const n of nodes) {
		if (n.type === 'file') return n.path
		if (n.type === 'dir' && n.children && n.children.length > 0) {
			const inner = findFirstFilePath(n.children)
			if (inner) return inner
		}
	}
	return null
}

function getDirTitle(name) {
	const map = {
		'thinking-shift': '思维转变',
		'tools-migration': '工具迁移',
		'other-conversions': '其他转换',
		'practice': '演练'
	}
	return map[name] || name
}
