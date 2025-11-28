import React, { useState } from 'react'
import { Slider } from '../ui/slider'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card'
import { cn } from '../../lib/utils'

export function BoxModel() {
  const [state, setState] = useState({
    margin: 20,
    border: 5,
    padding: 20,
    width: 200,
    height: 100,
    boxSizing: 'border-box' // or 'content-box'
  })

  const updateState = (key, value) => setState(prev => ({ ...prev, [key]: value }))

  const contentWidth = state.boxSizing === 'border-box'
    ? Math.max(0, state.width - (state.padding * 2) - (state.border * 2))
    : state.width
    
  const contentHeight = state.boxSizing === 'border-box'
    ? Math.max(0, state.height - (state.padding * 2) - (state.border * 2))
    : state.height
  
  const totalWidth = state.boxSizing === 'border-box'
      ? state.width + (state.margin * 2)
      : state.width + (state.padding * 2) + (state.border * 2) + (state.margin * 2)
  
  const totalHeight = state.boxSizing === 'border-box'
      ? state.height + (state.margin * 2)
      : state.height + (state.padding * 2) + (state.border * 2) + (state.margin * 2)


  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>控制面板</CardTitle>
          <CardDescription>调整参数观察盒模型变化</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium leading-none">Box Sizing</label>
            <div className="flex items-center space-x-2 bg-muted p-1 rounded-md">
               <button
                 className={cn("px-3 py-1 text-sm rounded-sm transition-all", state.boxSizing === 'content-box' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                 onClick={() => updateState('boxSizing', 'content-box')}
               >
                 content-box
               </button>
               <button
                 className={cn("px-3 py-1 text-sm rounded-sm transition-all", state.boxSizing === 'border-box' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                 onClick={() => updateState('boxSizing', 'border-box')}
               >
                 border-box
               </button>
            </div>
          </div>

          <Control label="Margin (外边距)" value={state.margin} onChange={v => updateState('margin', v[0])} max={100} />
          <Control label="Border (边框)" value={state.border} onChange={v => updateState('border', v[0])} max={50} />
          <Control label="Padding (内边距)" value={state.padding} onChange={v => updateState('padding', v[0])} max={100} />
          <Control label="Width (宽度)" value={state.width} onChange={v => updateState('width', v[0])} min={100} max={500} />
          <Control label="Height (高度)" value={state.height} onChange={v => updateState('height', v[0])} min={50} max={300} />
          
          <div className="rounded-md bg-muted p-4">
            <p className="text-sm font-mono">
              .element &#123;<br/>
              &nbsp;&nbsp;box-sizing: {state.boxSizing};<br/>
              &nbsp;&nbsp;margin: {state.margin}px;<br/>
              &nbsp;&nbsp;border: {state.border}px solid;<br/>
              &nbsp;&nbsp;padding: {state.padding}px;<br/>
              &nbsp;&nbsp;width: {state.width}px;<br/>
              &nbsp;&nbsp;height: {state.height}px;<br/>
              &#125;
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>实时预览</CardTitle>
          <CardDescription>
            总占用空间: {Math.round(totalWidth)}px x {Math.round(totalHeight)}px
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-950/50 overflow-hidden p-10 min-h-[400px]">
            
            {/* Margin Box */}
            <div 
              className="relative flex items-center justify-center bg-orange-200/50 border border-dashed border-orange-400 transition-all duration-300"
              style={{
                width: state.boxSizing === 'border-box' ? state.width + (state.margin * 2) : state.width + (state.padding * 2) + (state.border * 2) + (state.margin * 2),
                height: state.boxSizing === 'border-box' ? state.height + (state.margin * 2) : state.height + (state.padding * 2) + (state.border * 2) + (state.margin * 2),
              }}
            >
                <span className="absolute top-1 left-1 text-[10px] text-orange-600 font-mono">Margin</span>
                
                {/* Border Box */}
                <div 
                    className="relative flex items-center justify-center bg-yellow-200/50 border-yellow-400 transition-all duration-300"
                    style={{
                        borderWidth: state.border,
                        borderStyle: 'solid',
                        borderColor: '#facc15', // yellow-400
                        width: state.boxSizing === 'border-box' ? state.width : state.width + (state.padding * 2) + (state.border * 2),
                        height: state.boxSizing === 'border-box' ? state.height : state.height + (state.padding * 2) + (state.border * 2),
                    }}
                >
                    <span className="absolute -top-5 right-0 text-[10px] text-yellow-600 font-mono">Border</span>

                    {/* Padding Box */}
                    <div 
                        className="relative flex items-center justify-center bg-green-200/50 transition-all duration-300"
                        style={{
                           width: '100%', // Fills border-box (minus border which is handled by parent border-width)
                           height: '100%'
                        }}
                    >
                         <span className="absolute top-1 left-1 text-[10px] text-green-600 font-mono">Padding</span>

                        {/* Content Box */}
                        <div 
                            className="relative flex items-center justify-center bg-blue-400 text-white transition-all duration-300"
                            style={{
                                width: contentWidth,
                                height: contentHeight,
                            }}
                        >
                             <span className="text-xs font-bold whitespace-nowrap">{Math.round(contentWidth)} x {Math.round(contentHeight)}</span>
                             <span className="absolute bottom-1 right-1 text-[10px] text-blue-100 font-mono">Content</span>
                        </div>
                    </div>
                </div>
            </div>

        </CardContent>
      </Card>
    </div>
  )
}

function Control({ label, value, onChange, min = 0, max = 100 }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <label className="text-sm font-medium leading-none">{label}</label>
        <span className="text-sm text-muted-foreground font-mono">{value}px</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={onChange}
        max={max}
        min={min}
        step={1}
      />
    </div>
  )
}
