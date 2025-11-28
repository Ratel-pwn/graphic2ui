import React, { useState, useEffect } from 'react'
import { Card } from '../ui/card'
import { Slider } from '../ui/slider'
import { Check, X, RefreshCw } from 'lucide-react'

export function ColorContrast() {
  const [foreground, setForeground] = useState('#FFFFFF')
  const [background, setBackground] = useState('#3B82F6') // blue-500
  const [contrast, setContrast] = useState(0)
  const [level, setLevel] = useState({ aa: false, aaa: false, aaLarge: false, aaaLarge: false })

  // Helper to calculate relative luminance
  const getLuminance = (hex) => {
    const rgb = hexToRgb(hex)
    const a = [rgb.r, rgb.g, rgb.b].map((v) => {
      v /= 255
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
    })
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722
  }

  // Calculate contrast ratio
  const getContrastRatio = (c1, c2) => {
    const l1 = getLuminance(c1)
    const l2 = getLuminance(c2)
    const lighter = Math.max(l1, l2)
    const darker = Math.min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)
  }

  useEffect(() => {
    const ratio = getContrastRatio(foreground, background)
    setContrast(ratio)
    setLevel({
      aa: ratio >= 4.5,
      aaa: ratio >= 7,
      aaLarge: ratio >= 3,
      aaaLarge: ratio >= 4.5
    })
  }, [foreground, background])

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Controls */}
      <div className="space-y-8">
        <Card className="p-6 space-y-6">
           <div className="flex items-center justify-between">
             <h3 className="font-semibold">色彩选择</h3>
             <button 
               onClick={() => { setForeground('#FFFFFF'); setBackground('#3B82F6') }}
               className="text-sm text-muted-foreground hover:text-primary flex items-center"
             >
               <RefreshCw className="h-3 w-3 mr-1" /> 重置
             </button>
           </div>

           <ColorPicker 
             label="文字颜色 (Foreground)" 
             value={foreground} 
             onChange={setForeground} 
           />
           
           <ColorPicker 
             label="背景颜色 (Background)" 
             value={background} 
             onChange={setBackground} 
           />
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">WCAG 2.1 标准检查</h3>
          <div className="grid grid-cols-2 gap-4">
             <StatusCard label="AA 标准 (普通文本)" pass={level.aa} desc="对比度需 ≥ 4.5" />
             <StatusCard label="AAA 标准 (普通文本)" pass={level.aaa} desc="对比度需 ≥ 7.0" />
             <StatusCard label="AA 标准 (大字号)" pass={level.aaLarge} desc="18pt+ 或 14pt Bold" />
             <StatusCard label="AAA 标准 (大字号)" pass={level.aaaLarge} desc="18pt+ 或 14pt Bold" />
          </div>
        </Card>
      </div>

      {/* Preview */}
      <div className="space-y-6">
        <Card className="p-8 min-h-[400px] flex flex-col items-center justify-center gap-8 transition-colors" style={{ backgroundColor: background }}>
           <div className="text-center space-y-2">
             <div className="text-6xl font-bold font-mono" style={{ color: foreground }}>
               {contrast.toFixed(2)}
             </div>
             <div className="text-sm opacity-80" style={{ color: foreground }}>对比度比率</div>
           </div>

           <div className="w-full max-w-md space-y-4">
              <div className="p-4 rounded-lg border border-white/20">
                 <h4 className="text-lg font-bold mb-2" style={{ color: foreground }}>这是大标题文本 (Bold)</h4>
                 <p className="text-base" style={{ color: foreground }}>
                   这是普通的正文文本。在 UI 设计中，确保文字有足够的对比度是至关重要的，这不仅关乎美观，更关乎可访问性 (Accessibility)。
                 </p>
              </div>

              <div className="flex gap-4 justify-center">
                 <button 
                   className="px-6 py-2 rounded-md font-medium transition-transform active:scale-95"
                   style={{ backgroundColor: foreground, color: background }}
                 >
                   主按钮
                 </button>
                 <button 
                   className="px-6 py-2 rounded-md font-medium border transition-transform active:scale-95"
                   style={{ borderColor: foreground, color: foreground }}
                 >
                   次按钮
                 </button>
              </div>
           </div>
        </Card>
        
        <div className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-md">
          💡 <strong>设计提示</strong>：并不是对比度越高越好。纯黑 (#000000) 搭配纯白 (#FFFFFF) 的对比度是 21:1，长时间阅读可能会导致视觉疲劳。推荐使用深灰 (如 #1F2937) 代替纯黑。
        </div>
      </div>
    </div>
  )
}

function ColorPicker({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <div className="flex gap-3">
        <div className="relative w-12 h-12 rounded-md border shadow-sm overflow-hidden">
           <input 
             type="color" 
             value={value}
             onChange={(e) => onChange(e.target.value)}
             className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer p-0 border-0"
           />
        </div>
        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-md font-mono text-sm uppercase"
          maxLength={7}
        />
      </div>
    </div>
  )
}

function StatusCard({ label, pass, desc }) {
  return (
    <div className={`p-3 rounded-lg border ${pass ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-900' : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-900'}`}>
      <div className="flex items-center justify-between mb-1">
        <span className={`text-sm font-bold ${pass ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>{label}</span>
        {pass ? <Check className="h-4 w-4 text-green-600" /> : <X className="h-4 w-4 text-red-600" />}
      </div>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  )
}

function hexToRgb(hex) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, function(m, r, g, b) {
    return r + r + g + g + b + b;
  });
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

