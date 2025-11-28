import React, { useState } from 'react'
import { cn } from '../lib/utils'
import { BoxModel } from '../components/playground/BoxModel'
import { FlexLayout } from '../components/playground/FlexLayout'
import { ColorContrast } from '../components/playground/ColorContrast'
import { TypographyScale } from '../components/playground/TypographyScale'
import { Layout, Type, Palette, Box, Layers } from 'lucide-react'

export default function Playground() {
  const [activeTab, setActiveTab] = useState('auto-layout')

  const tabs = [
    { id: 'auto-layout', label: 'Auto Layout', icon: Layout, component: FlexLayout, desc: '对应 Figma 的自动布局，理解对齐与分布' },
    { id: 'box-model', label: '盒模型原理', icon: Box, component: BoxModel, desc: '理解元素的内边距、边框与外边距' },
    { id: 'color', label: '色彩可访问性', icon: Palette, component: ColorContrast, desc: '检查色彩对比度，确保设计符合 WCAG 标准' },
    { id: 'typography', label: '排版系统', icon: Type, component: TypographyScale, desc: '建立有规律的字号阶梯，拒绝随意调整' },
  ]

  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || FlexLayout

  return (
    <div className="container py-8 flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-4rem)]">
      {/* Sidebar Nav */}
      <aside className="w-full lg:w-64 flex-shrink-0 space-y-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">UI 演练场</h1>
          <p className="text-muted-foreground text-sm mt-2">
            像工程师一样思考系统，<br/>像设计师一样打磨细节。
          </p>
        </div>
        
        <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap",
                  activeTab === tab.id 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                <div className="text-left">
                  <div className="leading-none">{tab.label}</div>
                </div>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        <div className="mb-6 border-b pb-4">
           <h2 className="text-xl font-semibold">{tabs.find(t => t.id === activeTab)?.label}</h2>
           <p className="text-muted-foreground text-sm mt-1">{tabs.find(t => t.id === activeTab)?.desc}</p>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <ActiveComponent />
        </div>
      </main>
    </div>
  )
}
