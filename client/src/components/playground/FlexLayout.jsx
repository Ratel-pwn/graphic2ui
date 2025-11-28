import React, { useState } from 'react'
import { Slider } from '../ui/slider'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip'
import { 
  ArrowRight, ArrowDown, 
  AlignStartVertical, AlignCenterVertical, AlignEndVertical, 
  AlignStartHorizontal, AlignCenterHorizontal, AlignEndHorizontal,
  StretchHorizontal, StretchVertical,
  LayoutGrid, LayoutList, WrapText, Plus, Minus, RefreshCw, Code, Box
} from 'lucide-react'
import { cn } from '../../lib/utils'

export function FlexLayout() {
  const [container, setContainer] = useState({
    direction: 'row',
    justify: 'flex-start',
    align: 'center',
    wrap: 'nowrap',
    gap: 16,
    padding: 24
  })
  const [items, setItems] = useState([1, 2, 3])
  const [showCode, setShowCode] = useState(false)

  const updateContainer = (key, value) => setContainer(prev => ({ ...prev, [key]: value }))
  const addItem = () => setItems(prev => [...prev, prev.length + 1])
  const removeItem = () => setItems(prev => prev.slice(0, -1))
  const reset = () => {
      setItems([1, 2, 3])
      setContainer({
        direction: 'row',
        justify: 'flex-start',
        align: 'center',
        wrap: 'nowrap',
        gap: 16,
        padding: 24
      })
  }

  const isRow = container.direction.startsWith('row')

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      {/* Control Panel - Figma Style */}
      <Card className="h-fit">
        <div className="p-4 space-y-6">
          
          {/* Direction */}
          <div className="space-y-3">
            <Label>方向 (Direction)</Label>
            <div className="flex bg-muted p-1 rounded-md">
               <IconButton 
                 active={container.direction === 'row'} 
                 onClick={() => updateContainer('direction', 'row')}
                 icon={ArrowRight} 
                 tooltip="水平 (Horizontal)"
               />
               <IconButton 
                 active={container.direction === 'column'} 
                 onClick={() => updateContainer('direction', 'column')}
                 icon={ArrowDown} 
                 tooltip="垂直 (Vertical)"
               />
               <IconButton 
                 active={container.wrap === 'wrap'} 
                 onClick={() => updateContainer('wrap', container.wrap === 'wrap' ? 'nowrap' : 'wrap')}
                 icon={WrapText} 
                 tooltip="自动换行 (Wrap)"
                 className={container.wrap === 'wrap' ? "ml-auto text-primary" : "ml-auto"}
               />
            </div>
          </div>

          {/* Alignment & Distribution */}
          <div className="space-y-3">
            <Label>对齐与分布 (Align & Distribute)</Label>
            <div className="grid grid-cols-3 gap-2 bg-muted p-2 rounded-md">
               {/* Justify Content Options (Distribution) */}
               <AlignButton 
                 active={container.justify === 'flex-start'} 
                 onClick={() => updateContainer('justify', 'flex-start')}
                 icon={isRow ? AlignStartHorizontal : AlignStartVertical}
                 tooltip="起始对齐 (Start)"
               />
               <AlignButton 
                 active={container.justify === 'center'} 
                 onClick={() => updateContainer('justify', 'center')}
                 icon={isRow ? AlignCenterHorizontal : AlignCenterVertical}
                 tooltip="居中分布 (Center)"
               />
               <AlignButton 
                 active={container.justify === 'flex-end'} 
                 onClick={() => updateContainer('justify', 'flex-end')}
                 icon={isRow ? AlignEndHorizontal : AlignEndVertical}
                 tooltip="末尾对齐 (End)"
               />
               <AlignButton 
                 active={container.justify === 'space-between'} 
                 onClick={() => updateContainer('justify', 'space-between')}
                 icon={LayoutGrid}
                 tooltip="两端对齐 (Space Between)"
               />
               
               {/* Align Items Options (Cross Axis) */}
               <div className="col-span-3 h-px bg-border my-1" />
               
               <AlignButton 
                 active={container.align === 'flex-start'} 
                 onClick={() => updateContainer('align', 'flex-start')}
                 icon={isRow ? AlignStartVertical : AlignStartHorizontal}
                 tooltip="顶端/左侧对齐"
               />
               <AlignButton 
                 active={container.align === 'center'} 
                 onClick={() => updateContainer('align', 'center')}
                 icon={isRow ? AlignCenterVertical : AlignCenterHorizontal}
                 tooltip="居中对齐"
               />
               <AlignButton 
                 active={container.align === 'flex-end'} 
                 onClick={() => updateContainer('align', 'flex-end')}
                 icon={isRow ? AlignEndVertical : AlignEndHorizontal}
                 tooltip="底端/右侧对齐"
               />
               <AlignButton 
                 active={container.align === 'stretch'} 
                 onClick={() => updateContainer('align', 'stretch')}
                 icon={isRow ? StretchVertical : StretchHorizontal}
                 tooltip="拉伸 (Stretch)"
               />
            </div>
          </div>

          {/* Spacing */}
          <div className="space-y-4">
            <div className="space-y-3">
                <div className="flex justify-between">
                    <Label>间距 (Gap)</Label>
                    <span className="text-xs font-mono text-muted-foreground">{container.gap}px</span>
                </div>
                <Slider
                    value={[container.gap]}
                    onValueChange={v => updateContainer('gap', v[0])}
                    max={64}
                    step={4}
                />
            </div>
            
            <div className="space-y-3">
                <div className="flex justify-between">
                    <Label>内边距 (Padding)</Label>
                    <span className="text-xs font-mono text-muted-foreground">{container.padding}px</span>
                </div>
                <Slider
                    value={[container.padding]}
                    onValueChange={v => updateContainer('padding', v[0])}
                    max={64}
                    step={4}
                />
            </div>
          </div>

          {/* Items Manager */}
          <div className="pt-4 border-t flex items-center justify-between">
             <span className="text-sm font-medium text-muted-foreground">子元素 ({items.length})</span>
             <div className="flex gap-1">
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={removeItem} disabled={items.length <= 1}>
                    <Minus className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={addItem} disabled={items.length >= 12}>
                    <Plus className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={reset}>
                    <RefreshCw className="h-3.5 w-3.5" />
                </Button>
             </div>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full text-xs text-muted-foreground"
            onClick={() => setShowCode(!showCode)}
          >
            <Code className="h-3.5 w-3.5 mr-2" />
            {showCode ? "隐藏 CSS 代码" : "查看 CSS 代码"}
          </Button>

        </div>
      </Card>

      {/* Preview Area */}
      <div className="flex flex-col gap-4">
        <div className="flex-1 rounded-xl border bg-slate-50/50 dark:bg-slate-950/50 p-8 flex overflow-hidden min-h-[500px] relative">
             {/* Guide Lines Visualizer (Optional, can be enhanced later) */}
             
             <div 
                className="w-full h-full rounded-lg border-2 border-dashed border-primary/20 transition-all bg-background shadow-sm"
                style={{
                    display: 'flex',
                    flexDirection: container.direction,
                    justifyContent: container.justify,
                    alignItems: container.align,
                    flexWrap: container.wrap,
                    gap: `${container.gap}px`,
                    padding: `${container.padding}px`
                }}
            >
                {items.map((item) => (
                    <div 
                        key={item}
                        className="flex items-center justify-center bg-primary/10 text-primary border border-primary/20 rounded-md font-bold text-lg shadow-sm transition-all animate-in zoom-in duration-300 select-none relative group"
                        style={{
                            width: isRow ? '100px' : container.align === 'stretch' ? 'auto' : '100%', 
                            height: !isRow ? '80px' : container.align === 'stretch' ? 'auto' : '80px',
                            minWidth: '60px',
                            minHeight: '60px'
                        }}
                    >
                        {item}
                        {/* Hover Dimensions */}
                        <span className="absolute inset-0 border-2 border-blue-400 opacity-0 group-hover:opacity-100 rounded-md pointer-events-none" />
                    </div>
                ))}
            </div>
        </div>

        {showCode && (
            <div className="rounded-lg bg-slate-950 p-4 font-mono text-xs text-slate-50 overflow-x-auto">
                <pre>
{`.container {
  display: flex;
  flex-direction: ${container.direction};
  justify-content: ${container.justify};
  align-items: ${container.align};
  flex-wrap: ${container.wrap};
  gap: ${container.gap}px;
  padding: ${container.padding}px;
}`}
                </pre>
            </div>
        )}
      </div>
    </div>
  )
}

function Label({ children }) {
    return <h4 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">{children}</h4>
}

function IconButton({ active, onClick, icon: Icon, tooltip, className }) {
    return (
        <TooltipProvider delayDuration={300}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <button
                        onClick={onClick}
                        className={cn(
                            "flex-1 flex items-center justify-center py-1.5 rounded-sm transition-all",
                            active ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground",
                            className
                        )}
                    >
                        <Icon className="h-4 w-4" />
                    </button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                    <p>{tooltip}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}

function AlignButton({ active, onClick, icon: Icon, tooltip }) {
    return (
        <TooltipProvider delayDuration={300}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <button
                        onClick={onClick}
                        className={cn(
                            "flex items-center justify-center py-1.5 rounded-sm transition-all hover:bg-background/50",
                            active ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"
                        )}
                    >
                        <Icon className="h-4 w-4" />
                    </button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{tooltip}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}
