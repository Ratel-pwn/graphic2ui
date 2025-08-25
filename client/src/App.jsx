import React, { useState, createContext, useContext } from 'react'
import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Docs from './pages/Docs.jsx'

// 创建上下文来管理大纲按钮状态
const OutlineContext = createContext()

export const useOutline = () => useContext(OutlineContext)

export default function App() {
	const [showOutline, setShowOutline] = useState(false)
	const location = useLocation()
	
	// 检查是否在文档页面
	const isDocsPage = location.pathname.startsWith('/docs')

	return (
		<OutlineContext.Provider value={{ showOutline, setShowOutline }}>
			<div className="app">
				<header className="topbar">
					<nav className="nav">
						<NavLink to="/" className="logo">Graphic2UI</NavLink>
						<div className="spacer" />
						<NavLink to="/docs">文档</NavLink>
						{isDocsPage && (
							<button 
								className="nav-outline-btn" 
								onClick={() => setShowOutline(true)}
								title="打开大纲"
							>
								☰
							</button>
						)}
					</nav>
				</header>
				<main className="main">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/docs/*" element={<Docs />} />
					</Routes>
				</main>
			</div>
		</OutlineContext.Provider>
	)
}


