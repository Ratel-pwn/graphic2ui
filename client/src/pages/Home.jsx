import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MoveRight, Palette, MousePointer2, Layers, Component } from 'lucide-react'
import { Button } from '../components/ui/button'

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            
            {/* Left: Text Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
                  <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                  这是一个开源实验项目
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl xl:text-7xl leading-tight">
                  从平面到界面<br/>
                  <span className="text-primary">设计的另一种可能</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-[42rem] mx-auto lg:mx-0 leading-relaxed">
                  Graphic2UI 致力于探索平面设计与用户界面设计之间的思维桥梁。我们不卖课，不营销，只想为你推开那扇通往数字产品设计的大门。
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="h-12 px-8 text-base">
                  <Link to="/docs">
                    开始探索之旅 <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="h-12 px-8 text-base hover:bg-muted/50">
                  <Link to="/playground">
                    先去玩玩看
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: Abstract Visual Visualization */}
            <div className="relative mx-auto lg:mr-0 lg:ml-auto w-full max-w-[500px] aspect-square hidden md:flex items-center justify-center">
              {/* Background Blob */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
              
              {/* Central Interaction Demo */}
              <div className="relative w-full max-w-xs">
                  <div className="absolute -top-12 -left-12 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border transform -rotate-6 animate-[bounce_3s_infinite]">
                      <Palette className="h-8 w-8 text-pink-500" />
                  </div>
                  <div className="absolute -bottom-8 -right-8 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border transform rotate-3 animate-[bounce_4s_infinite]">
                      <MousePointer2 className="h-8 w-8 text-blue-500" />
                  </div>

                  <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border rounded-2xl p-8 shadow-2xl space-y-6">
                      <div className="space-y-2">
                          <div className="h-2 w-1/3 bg-muted rounded"></div>
                          <div className="h-8 w-3/4 bg-primary/10 rounded"></div>
                      </div>
                      <div className="flex gap-4">
                          <div className="h-10 w-10 rounded-full bg-orange-100 dark:bg-orange-900/30"></div>
                          <div className="h-10 flex-1 rounded bg-muted"></div>
                      </div>
                      <div className="pt-4 border-t border-dashed">
                          <div className="flex justify-between text-sm text-muted-foreground font-mono">
                              <span>Padding: 24px</span>
                              <span>Gap: 16px</span>
                          </div>
                      </div>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto space-y-16">
             <div className="text-center space-y-4">
                 <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">设计的本质相通，只是载体不同</h2>
                 <p className="text-muted-foreground text-lg">
                    我们相信，你对美的直觉、对构图的理解，依然是巨大的财富。<br/>
                    你要做的，只是学会新的"语法"。
                 </p>
             </div>

             <div className="grid gap-12 md:grid-cols-3">
                 <ManifestoItem 
                    icon={Layers}
                    title="思维重构"
                    desc="从静态画布到动态容器。理解屏幕的多变性，让设计像水一样适应容器。"
                 />
                 <ManifestoItem 
                    icon={Component}
                    title="组件力量"
                    desc="原子化设计思维。构建可复用的设计系统，而非重复绘制孤立的页面。"
                 />
                 <ManifestoItem 
                    icon={MousePointer2}
                    title="交互反馈"
                    desc="不仅要好看，更要好用。关注用户点击前、中、后的每一个微小瞬间。"
                 />
             </div>
          </div>
        </div>
      </section>

      {/* Playground Teaser */}
      <section className="py-24 border-t">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1 space-y-6">
                    <h2 className="text-3xl font-bold tracking-tighter">不仅仅是阅读，更要亲手触摸</h2>
                    <p className="text-lg text-muted-foreground">
                        UI 设计是"用"出来的。我们在演练场准备了丰富的交互式实验，让你直观感受盒模型、弹性布局和无障碍设计的奥秘。
                    </p>
                    <Link 
                        to="/playground" 
                        className="inline-flex items-center text-primary font-semibold hover:underline underline-offset-4"
                    >
                        进入演练场 <MoveRight className="ml-1 h-4 w-4" />
                    </Link>
                </div>
                <div className="flex-1 w-full max-w-md">
                    <div className="relative group cursor-pointer">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative px-7 py-6 bg-background ring-1 ring-gray-900/5 rounded-lg leading-none flex items-top justify-start space-x-6">
                            <div className="space-y-2 w-full">
                                <p className="text-slate-800 dark:text-slate-100 font-medium">
                                   试试把鼠标悬停在这里
                                </p>
                                <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded overflow-hidden">
                                    <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
                                </div>
                                <div className="flex justify-between text-xs text-slate-500 font-mono pt-2">
                                    <span>State: Default</span>
                                    <span className="group-hover:text-primary transition-colors">State: Hover</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 border-t bg-muted/20">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
           <div>
             <span className="font-semibold text-foreground">Graphic2UI</span> &copy; {new Date().getFullYear()} Open Source Project.
           </div>
           <div className="flex gap-6">
             <Link to="/docs" className="hover:text-foreground transition-colors">文档</Link>
             <Link to="/playground" className="hover:text-foreground transition-colors">演练场</Link>
             <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">GitHub</a>
           </div>
        </div>
      </footer>
    </div>
  )
}

function ManifestoItem({ icon: Icon, title, desc }) {
    return (
        <div className="flex flex-col items-center text-center space-y-3">
            <div className="p-3 rounded-2xl bg-primary/5 text-primary mb-2">
                <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-xl">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
                {desc}
            </p>
        </div>
    )
}
