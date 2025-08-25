import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
	return (
		<div className="home">
			{/* Hero Section */}
			<section className="hero">
				<div className="hero-content">
					<h1 className="hero-title">平面设计师转 UI 设计</h1>
					<p className="hero-subtitle">
						专为平面设计师打造的 UI 设计转型平台
					</p>
					<p className="hero-description">
						从思维模式到工具使用，从设计规范到实战演练，帮助您顺利完成从平面设计到 UI 设计的职业转型
					</p>
					<Link to="/docs" className="cta-button">
						开始学习
					</Link>
				</div>
			</section>

			{/* Features Section */}
			<section className="features">
				<h2 className="section-title">学习模块</h2>
				<div className="features-grid">
					<FeatureCard 
						icon="📚"
						title="文档库" 
						desc="系统化的转型指南，涵盖思维转变、工具迁移、设计规范等核心内容"
						to="/docs" 
					/>
					<FeatureCard 
						icon="🛠️"
						title="工具迁移" 
						desc="从 PS、AI 到 Figma、即时设计，详细的工具转换教程"
						to="/docs?path=tools-migration" 
					/>
					<FeatureCard 
						icon="🧠"
						title="思维转变" 
						desc="理解 UI 设计的核心思维，掌握用户体验和交互设计原则"
						to="/docs?path=thinking-shift" 
					/>
					<FeatureCard 
						icon="🎯"
						title="演练场" 
						desc="即将上线：实战项目演练，在实践中巩固所学知识"
						to="#" 
						disabled
					/>
				</div>
			</section>

			{/* Why Section */}
			<section className="why-section">
				<h2 className="section-title">为什么选择我们？</h2>
				<div className="why-grid">
					<div className="why-item">
						<h3>📱 移动优先</h3>
						<p>专为移动端优化，随时随地学习，充分利用碎片时间</p>
					</div>
					<div className="why-item">
						<h3>🎯 针对性强</h3>
						<p>专门为平面设计师设计，理解您的背景和转型痛点</p>
					</div>
					<div className="why-item">
						<h3>📖 系统完整</h3>
						<p>从理论到实践，从工具到思维，全方位覆盖转型所需</p>
					</div>
					<div className="why-item">
						<h3>🚀 实战导向</h3>
						<p>注重实际应用，提供真实项目案例和动手练习</p>
					</div>
				</div>
			</section>
		</div>
	)
}

function FeatureCard({ icon, title, desc, to, disabled = false }) {
	const content = (
		<div className={`feature-card ${disabled ? 'disabled' : ''}`}>
			<div className="feature-icon">{icon}</div>
			<h3 className="feature-title">{title}</h3>
			<p className="feature-desc">{desc}</p>
			{disabled && <span className="coming-soon">即将上线</span>}
		</div>
	)

	if (disabled || to === '#') {
		return content
	}

	return (
		<Link to={to} className="feature-link">
			{content}
		</Link>
	)
}
