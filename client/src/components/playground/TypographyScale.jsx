import React, { useState } from 'react'
import { Card } from '../ui/card'
import { Slider } from '../ui/slider'

export function TypographyScale() {
  const [baseSize, setBaseSize] = useState(16)
  const [ratio, setRatio] = useState(1.250) // Major Third
  const [scaleName, setScaleName] = useState('Major Third')

  const ratios = [
    { name: 'Minor Second', value: 1.067 },
    { name: 'Major Second', value: 1.125 },
    { name: 'Minor Third', value: 1.200 },
    { name: 'Major Third', value: 1.250 },
    { name: 'Perfect Fourth', value: 1.333 },
    { name: 'Augmented Fourth', value: 1.414 },
    { name: 'Perfect Fifth', value: 1.500 },
    { name: 'Golden Ratio', value: 1.618 },
  ]

  const handleRatioChange = (value) => {
    const selected = ratios.find(r => r.value.toString() === value)
    if (selected) {
        setRatio(selected.value)
        setScaleName(selected.name)
    }
  }

  // Generate scale
  const levels = ['sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']
  const scale = levels.map((level, i) => {
      const power = i - 1 // base is index 1
      const size = baseSize * Math.pow(ratio, power)
      return {
          name: level,
          size: size.toFixed(1),
          rem: (size / 16).toFixed(3)
      }
  })

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <Card className="h-fit p-6 space-y-8">
        <div className="space-y-4">
           <div className="space-y-2">
             <label className="text-sm font-medium">基准字号 (Base Size)</label>
             <div className="flex items-center justify-between">
               <span className="text-2xl font-bold">{baseSize}px</span>
               <span className="text-xs text-muted-foreground">1rem</span>
             </div>
             <Slider 
               value={[baseSize]} 
               onValueChange={v => setBaseSize(v[0])} 
               min={12} max={24} step={1} 
             />
           </div>

             <div className="space-y-2">
             <label className="text-sm font-medium">比例因子 (Scale Ratio)</label>
             <NativeSelect 
                value={ratio} 
                onChange={e => handleRatioChange(e.target.value)}
                options={ratios}
             />
             <div className="text-xs text-muted-foreground pt-1">
                当前选择: <span className="font-medium text-primary">{scaleName} ({ratio})</span>
             </div>
           </div>
        </div>

        <div className="bg-muted/50 p-4 rounded-md text-sm text-muted-foreground">
           <p>
             <strong>为什么需要字体阶梯？</strong><br/>
             就像音乐中的音阶一样，建立数学上的比例关系能让版面看起来更有韵律感和逻辑性，避免"凭感觉"设置字号造成的混乱。
           </p>
        </div>
      </Card>

      <div className="space-y-8">
        <div className="space-y-0 divide-y border rounded-lg overflow-hidden bg-white dark:bg-slate-950">
           {scale.reverse().map((item) => (
               <div key={item.name} className="p-6 flex items-center gap-8 group hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <div className="w-24 flex-shrink-0 text-right space-y-1">
                      <div className="text-xs font-mono text-muted-foreground">{item.name}</div>
                      <div className="text-sm font-bold">{item.size}px</div>
                      <div className="text-xs text-muted-foreground">{item.rem}rem</div>
                  </div>
                  <div 
                    className="flex-1 truncate"
                    style={{ fontSize: `${item.size}px`, lineHeight: 1.2 }}
                  >
                    The quick brown fox
                  </div>
               </div>
           ))}
        </div>
      </div>
    </div>
  )
}

function NativeSelect({ value, onChange, options }) {
    return (
        <div className="relative">
            <select
                value={value}
                onChange={onChange}
                className="w-full appearance-none bg-background border border-input hover:bg-accent hover:text-accent-foreground px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
                {options.map(opt => (
                    <option key={opt.name} value={opt.value}>
                        {opt.name} ({opt.value})
                    </option>
                ))}
            </select>
            {/* Chevron Icon */}
            <div className="absolute right-3 top-2.5 pointer-events-none opacity-50">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </div>
    )
}

