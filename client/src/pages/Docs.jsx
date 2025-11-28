import React, { useEffect, useMemo, useState, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { marked } from 'marked'
import { Menu, List, ChevronRight, ChevronDown, FileText, Folder } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet'
import { cn } from '../lib/utils'

export default function Docs() {
  const location = useLocation()
  const navigate = useNavigate()
  const [tree, setTree] = useState([])
  const [content, setContent] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isTocOpen, setIsTocOpen] = useState(false)
  const [activeHeadingId, setActiveHeadingId] = useState('')

  const query = new URLSearchParams(location.search)
  const path = query.get('path') || ''

  // Fetch Tree
  useEffect(() => {
    fetch('/api/docs/tree').then(r => r.json()).then(setTree)
  }, [])

  // Default navigation
  useEffect(() => {
    if (!path && Array.isArray(tree) && tree.length > 0) {
      const first = findFirstFilePath(tree)
      if (first) {
        navigate(`/docs?path=${encodeURIComponent(first)}`, { replace: true })
      }
    }
  }, [path, tree, navigate])

  // Fetch Content
  useEffect(() => {
    if (!path) return
    fetch(`/api/docs?path=${encodeURIComponent(path)}`)
      .then(r => r.json())
      .then(d => setContent(d.content || ''))
      .catch(err => {
        console.error('Error fetching content:', err)
        setContent('')
      })
    // Close mobile drawers on path change
    setIsMenuOpen(false)
    setIsTocOpen(false)
    window.scrollTo(0, 0)
  }, [path])

  // Process Markdown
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
    })
  }, [content])

  const headings = useMemo(() => {
    if (!content) return []
    return extractHeadings(content)
  }, [content])

  // Active Heading Detection
  const updateActiveHeading = useCallback(() => {
    const headingElements = document.querySelectorAll('.prose h1, .prose h2, .prose h3')
    if (headingElements.length === 0) return

    const threshold = window.innerHeight * 0.3
    let activeId = ''
    let closestDistance = Infinity

    headingElements.forEach(heading => {
      const rect = heading.getBoundingClientRect()
      // Check if heading is somewhat near the top
      if (rect.top < window.innerHeight && rect.bottom > 0) {
         const distance = Math.abs(rect.top - threshold)
         if (distance < closestDistance) {
           closestDistance = distance
           activeId = heading.id
         }
      }
    })

    if (activeId) setActiveHeadingId(activeId)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', updateActiveHeading, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveHeading)
  }, [updateActiveHeading])


  return (
    <div className="flex w-full items-start container md:grid md:grid-cols-[240px_1fr] lg:grid-cols-[260px_1fr_240px] gap-6 py-6 md:py-10 relative">
      
      {/* Mobile Nav Triggers - Sticky Top */}
      <div className="md:hidden fixed bottom-6 right-6 z-50 flex flex-col gap-2">
         <Sheet open={isTocOpen} onOpenChange={setIsTocOpen}>
          <SheetTrigger asChild>
            {headings.length > 0 && (
                <Button size="icon" className="rounded-full shadow-lg">
                  <List className="h-5 w-5" />
                </Button>
            )}
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[60vh]">
            <SheetHeader>
              <SheetTitle>大纲</SheetTitle>
            </SheetHeader>
            <div className="mt-4 h-full overflow-y-auto pb-10">
               <TOC headings={headings} activeId={activeHeadingId} onItemClick={() => setIsTocOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>

        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button size="icon" className="rounded-full shadow-lg">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>文档目录</SheetTitle>
            </SheetHeader>
             <div className="mt-4 h-full overflow-y-auto pb-10">
                <Tree tree={tree} currentPath={path} onSelect={(p) => navigate(`/docs?path=${encodeURIComponent(p)}`)} />
             </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar (Left) */}
      <aside className="hidden md:block sticky top-20 h-[calc(100vh-6rem)] overflow-y-auto pr-4">
        <div className="space-y-4">
          <h4 className="font-medium text-sm">文档目录</h4>
          <Tree tree={tree} currentPath={path} onSelect={(p) => navigate(`/docs?path=${encodeURIComponent(p)}`)} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="w-full min-w-0">
        <div 
          className="prose prose-slate dark:prose-invert max-w-none break-words"
          dangerouslySetInnerHTML={{ __html: html }} 
        />
        <div className="h-20 md:hidden" /> {/* Spacer for mobile FABs */}
      </main>

      {/* Desktop TOC (Right) */}
      <aside className="hidden lg:block sticky top-20 h-[calc(100vh-6rem)] overflow-y-auto pl-4">
        <div className="space-y-4">
          <h4 className="font-medium text-sm">大纲</h4>
          <TOC headings={headings} activeId={activeHeadingId} />
        </div>
      </aside>
    </div>
  )
}

// --- Helper Components ---

function Tree({ tree, currentPath, onSelect }) {
  return (
    <div className="flex flex-col space-y-1">
      {tree.map((node) => (
        <TreeNode key={node.path} node={node} currentPath={currentPath} onSelect={onSelect} />
      ))}
    </div>
  )
}

function TreeNode({ node, currentPath, onSelect }) {
  const [isExpanded, setIsExpanded] = useState(true) // Default expanded
  const hasChildren = node.type === 'dir' && node.children && node.children.length > 0

  if (node.type === 'dir') {
    return (
      <div className="select-none">
        <div 
            className="flex items-center py-1 px-2 text-sm font-medium rounded-md hover:bg-accent cursor-pointer"
            onClick={() => setIsExpanded(!isExpanded)}
        >
           {hasChildren && (
             <span className="mr-1 opacity-50">
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
             </span>
           )}
           {!hasChildren && <Folder className="h-4 w-4 mr-2 opacity-50" />}
           {getDirTitle(node.name)}
        </div>
        {isExpanded && hasChildren && (
            <div className="ml-4 pl-2 border-l border-border/50 mt-1 space-y-1">
                 {node.children.map((child) => (
                    <TreeNode key={child.path} node={child} currentPath={currentPath} onSelect={onSelect} />
                ))}
            </div>
        )}
      </div>
    )
  }

  const isActive = node.path === currentPath
  return (
    <button
      onClick={() => onSelect(node.path)}
      className={cn(
        "flex items-center w-full text-left py-1.5 px-2 text-sm rounded-md transition-colors",
        isActive 
            ? "bg-primary/10 text-primary font-medium" 
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <FileText className="h-3.5 w-3.5 mr-2 opacity-70" />
      {node.title || node.name}
    </button>
  )
}

function TOC({ headings, activeId, onItemClick }) {
    if (!headings || headings.length === 0) return <p className="text-sm text-muted-foreground">暂无大纲</p>

    return (
        <div className="flex flex-col space-y-2 text-sm">
            {headings.map((h, i) => (
                <a
                    key={i}
                    href={`#${h.slug}`}
                    className={cn(
                        "block text-muted-foreground transition-all hover:text-foreground line-clamp-1",
                        activeId === h.slug && "text-primary font-medium translate-x-1",
                        h.level === 2 && "pl-0",
                        h.level === 3 && "pl-4",
                        h.level >= 4 && "pl-8"
                    )}
                    onClick={(e) => {
                        e.preventDefault()
                        const element = document.getElementById(h.slug)
                        if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                            if (onItemClick) onItemClick()
                        }
                    }}
                >
                    {h.text}
                </a>
            ))}
        </div>
    )
}

// --- Utils ---

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u4e00-\u9fa5\s-]/gi, '')
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function extractHeadings(md) {
  if (!md || typeof md !== 'string' || md.trim() === '') {
    return []
  }
  const lines = md.split(/\r?\n/)
  const hs = []
  for (const line of lines) {
    const trimmedLine = line.trim()
    const m = trimmedLine.match(/^(#{1,6})\s+(.+)$/)
    if (m) {
      const level = m[1].length
      // Only capture H2 and H3 for TOC to keep it clean
      if (level > 1 && level < 5) { 
          const text = m[2].trim()
          const slug = slugify(text)
          hs.push({ level, text, slug })
      }
    }
  }
  return hs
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
