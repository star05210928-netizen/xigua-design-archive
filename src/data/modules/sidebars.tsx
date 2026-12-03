import type { ArchiveItem } from '../../types/archive'
import { hexToRgba } from '../../utils/color'

export const sidebarItems: ArchiveItem[] = [
  {
    id: 'sidebar-spring-pill',
    name: '弹性滑块导航栏',
    enName: 'Spring Indicator Sidebar',
    category: 'sidebars',
    description: '激活态胶囊在菜单项之间弹性滑移，直观呈现后台管理系统的焦点切换。',
    tags: ['导航', '滑块', 'SaaS'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '激活滑块', defaultHex: '#10B981' },
      { key: 'surface', label: '边栏底色', defaultHex: '#FFFFFF' },
      { key: 'text', label: '菜单文字', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div
        className="w-44 rounded-2xl border border-zinc-200/80 p-2.5 shadow-sm"
        style={{ backgroundColor: colors.surface, color: colors.text }}
      >
        <div className="relative space-y-1">
          <div
            className="absolute inset-x-0 top-0 h-[26px] rounded-lg"
            style={{
              backgroundColor: hexToRgba(colors.primary, 0.14),
              borderLeft: `3px solid ${colors.primary}`,
              animation: 'xg-sidebar-pill 4.5s cubic-bezier(0.22, 1, 0.36, 1) infinite',
            }}
          />
          {['工作台 Overview', '组件档案 Assets', '主题配色 Tokens'].map((label, idx) => (
            <div key={idx} className="relative z-10 flex h-[26px] items-center gap-2 px-2.5 text-[11px] font-medium">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colors.primary }} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 弹性滑块导航栏 -->
<aside class="xg-nav-box">
  <div class="xg-nav-track">
    <div class="xg-nav-pill"></div>
    <a class="xg-nav-item">工作台 Overview</a>
    <a class="xg-nav-item">组件档案 Assets</a>
    <a class="xg-nav-item">主题配色 Tokens</a>
  </div>
</aside>

<style>
  .xg-nav-box {
    width: 210px;
    padding: 12px;
    border-radius: 16px;
    background: ${c.surface};
    color: ${c.text};
    border: 1px solid #e4e4e7;
    font-family: system-ui, sans-serif;
  }
  .xg-nav-track { position: relative; display: flex; flex-direction: column; gap: 4px; }
  .xg-nav-pill {
    position: absolute;
    left: 0; right: 0; top: 0;
    height: 32px;
    border-radius: 10px;
    background: ${hexToRgba(c.primary, 0.15)};
    border-left: 3px solid ${c.primary};
    animation: xgNavSlide 4.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-nav-item {
    position: relative;
    z-index: 1;
    height: 32px;
    display: flex;
    align-items: center;
    padding: 0 12px;
    font-size: 13px;
    font-weight: 500;
  }
  @keyframes xgNavSlide {
    0%, 22%, 100% { transform: translateY(0); }
    35%, 55% { transform: translateY(36px); }
    68%, 88% { transform: translateY(72px); }
  }
</style>`,
    getReactCode: (c) => `import React, { useState } from 'react'

const ITEMS = ['工作台 Overview', '组件档案 Assets', '主题配色 Tokens']

export function SpringSidebar() {
  const [active, setActive] = useState(0)
  return (
    <aside
      className="w-52 rounded-2xl border border-zinc-200 p-3 shadow-sm"
      style={{ backgroundColor: '${c.surface}', color: '${c.text}' }}
    >
      <div className="relative space-y-1">
        <div
          className="absolute inset-x-0 h-8 rounded-lg transition-transform duration-300"
          style={{
            transform: \`translateY(\${active * 36}px)\`,
            backgroundColor: '${hexToRgba(c.primary, 0.15)}',
            borderLeft: '3px solid ${c.primary}',
          }}
        />
        {ITEMS.map((item, i) => (
          <button
            key={item}
            onClick={() => setActive(i)}
            className="relative z-10 flex h-8 w-full items-center px-3 text-left text-xs font-medium"
          >
            {item}
          </button>
        ))}
      </div>
    </aside>
  )
}`,
  },
  {
    id: 'sidebar-collapsible-rail',
    name: '可折叠胶囊边栏',
    enName: 'Collapsible Rail Sidebar',
    category: 'sidebars',
    description: '宽度在完整展开与极简图标轨之间自动平滑收放，节省画布空间。',
    tags: ['折叠', '图标轨', '自适应'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '焦点图标色', defaultHex: '#6366F1' },
      { key: 'surface', label: '边栏背景', defaultHex: '#18181B' },
      { key: 'text', label: '文字颜色', defaultHex: '#F4F4F5' },
    ],
    renderPreview: (colors) => (
      <div
        className="flex h-32 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-2.5 shadow-lg"
        style={{
          backgroundColor: colors.surface,
          color: colors.text,
          animation: 'xg-sidebar-collapse 4.6s ease-in-out infinite',
        }}
      >
        <div className="flex items-center gap-2.5 overflow-hidden whitespace-nowrap px-1">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
            style={{ backgroundColor: colors.primary }}
          >
            X
          </span>
          <span className="text-xs font-semibold">Xigua UI</span>
        </div>
        <div className="space-y-1.5">
          {['首页', '档案', '设置'].map((item, i) => (
            <div
              key={item}
              className="flex items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-lg px-2 py-1 text-[11px]"
              style={{
                backgroundColor: i === 0 ? hexToRgba(colors.primary, 0.22) : 'transparent',
              }}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: i === 0 ? colors.primary : hexToRgba(colors.text, 0.4) }}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 可折叠胶囊边栏 -->
<aside class="xg-rail">
  <div class="xg-rail-brand"><i>X</i><span>Xigua UI</span></div>
  <div class="xg-rail-item active"><b></b><span>首页</span></div>
  <div class="xg-rail-item"><b></b><span>档案</span></div>
</aside>

<style>
  .xg-rail {
    height: 160px;
    padding: 12px;
    border-radius: 18px;
    background: ${c.surface};
    color: ${c.text};
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-family: system-ui, sans-serif;
    animation: xgRailWidth 4.6s ease-in-out infinite;
  }
  .xg-rail-brand, .xg-rail-item {
    display: flex;
    align-items: center;
    gap: 10px;
    white-space: nowrap;
  }
  .xg-rail-brand i {
    width: 28px; height: 28px; flex-shrink: 0;
    border-radius: 8px;
    background: ${c.primary};
    color: #fff;
    font-style: normal;
    display: grid; place-items: center; font-weight: 700;
  }
  .xg-rail-item { padding: 6px 8px; border-radius: 10px; font-size: 13px; }
  .xg-rail-item.active { background: ${hexToRgba(c.primary, 0.2)}; }
  .xg-rail-item b { width: 10px; height: 10px; flex-shrink: 0; border-radius: 3px; background: ${c.primary}; }
  @keyframes xgRailWidth { 0%, 35%, 100% { width: 168px; } 50%, 85% { width: 56px; } }
</style>`,
    getReactCode: (c) => `import React, { useState } from 'react'

export function CollapsibleRail() {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <aside
      onClick={() => setCollapsed((v) => !v)}
      className="cursor-pointer overflow-hidden rounded-2xl p-3 transition-all duration-300"
      style={{
        width: collapsed ? 64 : 180,
        backgroundColor: '${c.surface}',
        color: '${c.text}',
      }}
    >
      <div className="flex items-center gap-3 whitespace-nowrap">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-bold text-white"
          style={{ backgroundColor: '${c.primary}' }}
        >
          X
        </span>
        <span className="text-sm font-semibold">点击折叠</span>
      </div>
    </aside>
  )
}`,
  },
  {
    id: 'sidebar-floating-dock',
    name: '悬浮磨砂工具栏',
    enName: 'Floating Vertical Dock',
    category: 'sidebars',
    description: '桌面画布侧边磁吸悬浮停靠栏，图标依次弹性放大跃起。',
    tags: ['Dock', '磨砂', '画布工具'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '激活指示', defaultHex: '#F43F5E' },
      { key: 'surface', label: '胶囊玻璃', defaultHex: '#FFFFFF' },
      { key: 'icon', label: '图标底色', defaultHex: '#27272A' },
    ],
    renderPreview: (colors) => (
      <div
        className="flex flex-col items-center gap-2 rounded-full border border-zinc-200/90 px-2 py-3 shadow-lg"
        style={{ backgroundColor: colors.surface }}
      >
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{
              backgroundColor: idx === 1 ? colors.primary : colors.icon,
              animation: `xg-dock-bounce 2.8s ease-in-out ${idx * 0.45}s infinite`,
            }}
          >
            {['✦', '✎', '▣', '⚙'][idx]}
          </div>
        ))}
      </div>
    ),
    getHtmlCode: (c) => `<!-- 悬浮磨砂工具栏 -->
<nav class="xg-float-dock">
  <button>✦</button>
  <button class="active">✎</button>
  <button>▣</button>
  <button>⚙</button>
</nav>

<style>
  .xg-float-dock {
    display: inline-flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 9px;
    border-radius: 999px;
    background: ${c.surface};
    border: 1px solid #e4e4e7;
    box-shadow: 0 12px 30px -10px rgba(0,0,0,0.16);
  }
  .xg-float-dock button {
    width: 34px; height: 34px;
    border-radius: 50%;
    border: none;
    background: ${c.icon};
    color: #fff;
    cursor: pointer;
    transition: transform 0.2s;
  }
  .xg-float-dock button.active { background: ${c.primary}; }
  .xg-float-dock button:hover { transform: scale(1.18); }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function FloatingVerticalDock() {
  const tools = ['✦', '✎', '▣', '⚙']
  return (
    <nav
      className="inline-flex flex-col gap-2.5 rounded-full border border-zinc-200 px-2.5 py-3 shadow-lg"
      style={{ backgroundColor: '${c.surface}' }}
    >
      {tools.map((t, i) => (
        <button
          key={t}
          className="flex h-8 w-8 items-center justify-center rounded-full text-xs text-white transition-transform hover:scale-125"
          style={{ backgroundColor: i === 1 ? '${c.primary}' : '${c.icon}' }}
        >
          {t}
        </button>
      ))}
    </nav>
  )
}`,
  },
  {
    id: 'sidebar-tree-guide',
    name: '多级档案树边栏',
    enName: 'Animated Tree Sidebar',
    category: 'sidebars',
    description: '带纵深引导线的层级目录树，子节点渐次展开点亮，适合文档站与组件库。',
    tags: ['目录树', '文档站', '引导线'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '引导高亮', defaultHex: '#0EA5E9' },
      { key: 'surface', label: '面板底色', defaultHex: '#FFFFFF' },
      { key: 'text', label: '层级文字', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div
        className="w-48 rounded-2xl border border-zinc-200/80 p-3 text-[11px] shadow-sm"
        style={{ backgroundColor: colors.surface, color: colors.text }}
      >
        <div className="mb-1.5 flex items-center gap-1.5 font-semibold">
          <span className="text-[9px]" style={{ color: colors.primary }}>▼</span>
          <span>Design System</span>
        </div>
        <div
          className="ml-2 space-y-1.5 border-l-2 pl-2.5"
          style={{ borderColor: hexToRgba(colors.primary, 0.3) }}
        >
          {['01. Colors', '02. Motion', '03. Stickers'].map((node, i) => (
            <div
              key={node}
              className="flex items-center gap-1.5 rounded-md px-1.5 py-0.5"
              style={{
                backgroundColor: i === 1 ? hexToRgba(colors.primary, 0.12) : 'transparent',
                color: i === 1 ? colors.primary : colors.text,
                animation: `xg-tree-branch 3s ease-in-out ${i * 0.35}s infinite`,
              }}
            >
              <span className="h-1 w-1 rounded-full" style={{ backgroundColor: colors.primary }} />
              <span>{node}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 多级档案树边栏 -->
<div class="xg-tree-nav">
  <div class="xg-tree-root">▼ Design System</div>
  <div class="xg-tree-children">
    <div>01. Colors</div>
    <div class="active">02. Motion</div>
    <div>03. Stickers</div>
  </div>
</div>

<style>
  .xg-tree-nav {
    width: 210px;
    padding: 14px;
    border-radius: 16px;
    background: ${c.surface};
    color: ${c.text};
    border: 1px solid #e4e4e7;
    font-family: system-ui, sans-serif;
    font-size: 13px;
  }
  .xg-tree-root { font-weight: 600; margin-bottom: 8px; }
  .xg-tree-children {
    margin-left: 8px;
    padding-left: 12px;
    border-left: 2px solid ${hexToRgba(c.primary, 0.3)};
    display: flex; flex-direction: column; gap: 6px;
  }
  .xg-tree-children div { padding: 4px 8px; border-radius: 6px; }
  .xg-tree-children div.active { background: ${hexToRgba(c.primary, 0.14)}; color: ${c.primary}; font-weight: 600; }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function TreeGuideSidebar() {
  const nodes = ['01. Colors', '02. Motion', '03. Stickers']
  return (
    <div
      className="w-52 rounded-2xl border border-zinc-200 p-3.5 text-xs shadow-sm"
      style={{ backgroundColor: '${c.surface}', color: '${c.text}' }}
    >
      <div className="mb-2 font-semibold">▼ Design System</div>
      <div className="ml-2 space-y-1.5 border-l-2 pl-3" style={{ borderColor: '${hexToRgba(c.primary, 0.3)}' }}>
        {nodes.map((node, i) => (
          <div
            key={node}
            className="rounded-md px-2 py-1"
            style={i === 1 ? { backgroundColor: '${hexToRgba(c.primary, 0.14)}', color: '${c.primary}' } : undefined}
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  )
}`,
  },
]
