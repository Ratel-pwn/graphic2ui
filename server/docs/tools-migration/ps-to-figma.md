# 工具迁移：PS → Figma

## 关键观念
- 像素编辑 → 矢量/组件优先；尽量用组件与样式，而非复制图层。
- 画板 → 页面/框架（Frame）；一帧代表一个界面/状态。

## 映射关系
- 图层样式 → Text Styles / Color Styles / Effects Styles（全局复用）。
- 智能对象 → 组件（Components）与变体（Variants）。
- 标注 → Inspect 面板 + Tokens 插件。

## 操作路径
1. 建立 Design Tokens：色板、字体、阴影、圆角、间距。
2. 将重复元素做成组件，使用 Variants 管理品牌/尺寸/状态。
3. 用 Auto Layout 管理排列与自适应。
4. 使用 Prototype 连接页面，模拟真实交互与过渡。

## 小练习
- 将一个海报页拆成：导航、Hero、Feature 卡片、底部 CTA 四个组件组，并做移动端适配。
