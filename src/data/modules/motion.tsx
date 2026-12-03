import type { ArchiveItem } from '../../types/archive'
import { hexToRgba, getContrastText } from '../../utils/color'

export const motionItems: ArchiveItem[] = [
  {
    id: 'motion-dual-marquee',
    name: '无缝双轨跑马灯',
    enName: 'Seamless Dual Marquee',
    category: 'motion',
    description: '上下双轨道反向无限无缝滚动标签墙，两侧带渐隐遮罩，适合客户 Logo 与关键词墙。',
    tags: ['跑马灯', '循环', '标签墙'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '主色标签', defaultHex: '#10B981' },
      { key: 'accent', label: '高亮胶囊', defaultHex: '#F43F5E' },
      { key: 'surface', label: '胶囊底色', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => {
      const rowA = ['Motion', 'Tokens', 'SVG', 'Glass', 'Spring']
      const rowB = ['Aurora', 'Bento', 'Drawer', 'Modal', 'Sticker']
      return (
        <div className="relative w-56 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)]">
          <div className="flex w-max gap-2" style={{ animation: 'xg-marquee 9s linear infinite' }}>
            {[...rowA, ...rowA].map((tag, i) => (
              <span
                key={i}
                className="rounded-full border px-2.5 py-1 text-[10px] font-medium whitespace-nowrap shadow-xs"
                style={{
                  backgroundColor: i % 3 === 0 ? hexToRgba(colors.primary, 0.14) : colors.surface,
                  borderColor: i % 3 === 0 ? hexToRgba(colors.primary, 0.35) : '#E4E4E7',
                  color: i % 3 === 0 ? colors.primary : '#3F3F46',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div
            className="mt-2 flex w-max gap-2"
            style={{ animation: 'xg-marquee 11s linear infinite reverse' }}
          >
            {[...rowB, ...rowB].map((tag, i) => (
              <span
                key={i}
                className="rounded-full border px-2.5 py-1 text-[10px] font-medium whitespace-nowrap shadow-xs"
                style={{
                  backgroundColor: i % 4 === 1 ? hexToRgba(colors.accent, 0.14) : colors.surface,
                  borderColor: i % 4 === 1 ? hexToRgba(colors.accent, 0.35) : '#E4E4E7',
                  color: i % 4 === 1 ? colors.accent : '#3F3F46',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )
    },
    getHtmlCode: (c) => `<!-- 无缝双轨跑马灯 -->
<div class="xg-marquee-mask">
  <div class="xg-marquee-track">
    <span>Motion</span><span>Tokens</span><span>SVG</span><span>Glass</span>
    <span>Motion</span><span>Tokens</span><span>SVG</span><span>Glass</span>
  </div>
</div>

<style>
  .xg-marquee-mask {
    width: 300px;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 16%, #000 84%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 16%, #000 84%, transparent);
  }
  .xg-marquee-track {
    display: flex;
    width: max-content;
    gap: 10px;
    animation: xgMarquee 9s linear infinite;
  }
  .xg-marquee-track span {
    padding: 6px 14px;
    border-radius: 999px;
    background: ${c.surface};
    border: 1px solid ${hexToRgba(c.primary, 0.35)};
    color: ${c.primary};
    font-size: 12px;
    font-family: system-ui, sans-serif;
  }
  @keyframes xgMarquee { to { transform: translateX(-50%); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

const TAGS = ['Motion', 'Tokens', 'SVG', 'Glass', 'Spring']

export function DualMarquee() {
  return (
    <div className="w-72 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)]">
      <div className="flex w-max gap-2 animate-[marquee_9s_linear_infinite]">
        {[...TAGS, ...TAGS].map((tag, i) => (
          <span
            key={i}
            className="rounded-full border px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: '${c.surface}',
              borderColor: '${hexToRgba(c.primary, 0.35)}',
              color: '${c.primary}',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}`,
  },
  {
    id: 'motion-fluid-tabs',
    name: '流体分段切换器',
    enName: 'Fluid Segmented Tabs',
    category: 'motion',
    description: '分段控制器内部的高亮滑块按弹性缓动曲线在三档之间无缝穿梭。',
    tags: ['Tabs', '切换器', '弹性'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '滑块主色', defaultHex: '#6366F1' },
      { key: 'track', label: '轨道底色', defaultHex: '#F4F4F5' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative grid w-52 grid-cols-3 rounded-full p-1 shadow-inner"
        style={{ backgroundColor: colors.track }}
      >
        <div
          className="absolute bottom-1 left-1 top-1 w-[calc(33.333%-3px)] rounded-full shadow-sm"
          style={{
            backgroundColor: colors.primary,
            animation: 'xg-segment-slide 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        />
        {['设计', '预览', '导出'].map((label) => (
          <span
            key={label}
            className="relative z-10 py-1.5 text-center text-[11px] font-semibold mix-blend-normal"
            style={{ color: getContrastText(colors.track) }}
          >
            {label}
          </span>
        ))}
      </div>
    ),
    getHtmlCode: (c) => `<!-- 流体分段切换器 -->
<div class="xg-seg">
  <div class="xg-seg-thumb"></div>
  <button>设计</button>
  <button>预览</button>
  <button>导出</button>
</div>

<style>
  .xg-seg {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    width: 240px;
    padding: 4px;
    border-radius: 999px;
    background: ${c.track};
    font-family: system-ui, sans-serif;
  }
  .xg-seg-thumb {
    position: absolute;
    top: 4px; bottom: 4px; left: 4px;
    width: calc(33.333% - 3px);
    border-radius: 999px;
    background: ${c.primary};
    animation: xgSegSlide 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-seg button {
    position: relative; z-index: 1;
    border: none; background: transparent;
    padding: 8px 0; font-size: 12px; font-weight: 600;
    color: #52525b;
  }
  @keyframes xgSegSlide {
    0%, 24%, 100% { transform: translateX(0%); }
    33%, 57% { transform: translateX(100%); }
    66%, 90% { transform: translateX(200%); }
  }
</style>`,
    getReactCode: (c) => `import React, { useState } from 'react'

export function FluidSegmentedTabs() {
  const [tab, setTab] = useState(0)
  const tabs = ['设计', '预览', '导出']
  return (
    <div
      className="relative grid w-60 grid-cols-3 rounded-full p-1"
      style={{ backgroundColor: '${c.track}' }}
    >
      <div
        className="absolute bottom-1 left-1 top-1 w-[calc(33.333%-3px)] rounded-full transition-transform duration-300"
        style={{
          backgroundColor: '${c.primary}',
          transform: \`translateX(\${tab * 100}%)\`,
        }}
      />
      {tabs.map((label, i) => (
        <button
          key={label}
          onClick={() => setTab(i)}
          className="relative z-10 py-1.5 text-xs font-semibold"
          style={{ color: tab === i ? '${getContrastText(c.primary)}' : '#52525B' }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'motion-orbit-ring',
    name: '行星轨道组件环',
    enName: 'Orbital Ecosystem Ring',
    category: 'motion',
    description: '中心核心与内外双层轨道反向旋转，适合展示生态整合与插件连接能力。',
    tags: ['轨道', '生态', '旋转'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '核心发光', defaultHex: '#10B981' },
      { key: 'accent', label: '卫星节点', defaultHex: '#38BDF8' },
      { key: 'surface', label: '宇宙底色', defaultHex: '#09090B' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative flex h-32 w-32 items-center justify-center rounded-2xl"
        style={{ backgroundColor: colors.surface }}
      >
        <div
          className="absolute h-24 w-24 rounded-full border border-dashed"
          style={{
            borderColor: hexToRgba(colors.accent, 0.35),
            animation: 'xg-spin-slow 12s linear infinite',
          }}
        >
          <span
            className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full shadow-md"
            style={{ backgroundColor: colors.accent }}
          />
        </div>
        <div
          className="absolute h-16 w-16 rounded-full border"
          style={{
            borderColor: hexToRgba(colors.primary, 0.45),
            animation: 'xg-spin-reverse 8s linear infinite',
          }}
        >
          <span
            className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
        </div>
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white shadow-lg"
          style={{
            backgroundColor: colors.primary,
            boxShadow: `0 0 20px ${hexToRgba(colors.primary, 0.6)}`,
          }}
        >
          ✦
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 行星轨道组件环 -->
<div class="xg-orbit-stage">
  <div class="xg-orbit xg-orbit-outer"><i></i></div>
  <div class="xg-orbit xg-orbit-inner"><i></i></div>
  <div class="xg-orbit-core">✦</div>
</div>

<style>
  .xg-orbit-stage {
    position: relative;
    width: 140px; height: 140px;
    border-radius: 20px;
    background: ${c.surface};
    display: grid; place-items: center;
  }
  .xg-orbit {
    position: absolute;
    border-radius: 50%;
    border: 1px dashed ${hexToRgba(c.accent, 0.38)};
    animation: xgOrbitSpin 10s linear infinite;
  }
  .xg-orbit-outer { width: 104px; height: 104px; }
  .xg-orbit-inner { width: 68px; height: 68px; border-style: solid; border-color: ${hexToRgba(c.primary, 0.45)}; animation-direction: reverse; }
  .xg-orbit i {
    position: absolute; top: -5px; left: 50%;
    width: 10px; height: 10px; border-radius: 50%;
    transform: translateX(-50%);
    background: ${c.accent};
  }
  .xg-orbit-inner i { background: ${c.primary}; }
  .xg-orbit-core {
    width: 34px; height: 34px; border-radius: 50%;
    background: ${c.primary}; color: #fff;
    display: grid; place-items: center;
    box-shadow: 0 0 20px ${hexToRgba(c.primary, 0.55)};
  }
  @keyframes xgOrbitSpin { to { transform: rotate(360deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function OrbitalEcosystemRing() {
  return (
    <div
      className="relative flex h-36 w-36 items-center justify-center rounded-2xl"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div
        className="absolute h-28 w-28 animate-spin rounded-full border border-dashed"
        style={{ animationDuration: '12s', borderColor: '${hexToRgba(c.accent, 0.38)}' }}
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full" style={{ backgroundColor: '${c.accent}' }} />
      </div>
      <div
        className="flex h-9 w-9 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: '${c.primary}', boxShadow: '0 0 20px ${hexToRgba(c.primary, 0.6)}' }}
      >
        ✦
      </div>
    </div>
  )
}`,
  },
  {
    id: 'motion-shiny-badge',
    name: '流光动态徽章组',
    enName: 'Animated Shiny Badge',
    category: 'motion',
    description: '内含脉冲呼吸状态灯与斜向高光扫射的微交互发布徽章。',
    tags: ['徽章', '扫光', '状态'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '徽章主色', defaultHex: '#10B981' },
      { key: 'surface', label: '胶囊背景', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white shadow-lg"
        style={{ backgroundColor: colors.surface }}
      >
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          style={{ animation: 'xg-badge-shine 2.8s ease-in-out infinite' }}
        />
        <span className="relative flex h-2 w-2">
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
            style={{ backgroundColor: colors.primary }}
          />
          <span
            className="relative inline-flex h-2 w-2 rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
        </span>
        <span>西瓜档案袋 v2.0 已上线</span>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 流光动态徽章 -->
<div class="xg-shiny-badge">
  <span class="xg-badge-dot"></span>
  <span>西瓜档案袋 v2.0 已上线</span>
</div>

<style>
  .xg-shiny-badge {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 999px;
    background: ${c.surface};
    color: #fff;
    font-size: 13px;
    font-family: system-ui, sans-serif;
    overflow: hidden;
  }
  .xg-shiny-badge::after {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 44px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent);
    animation: xgBadgeShine 2.8s ease-in-out infinite;
  }
  .xg-badge-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: ${c.primary};
    box-shadow: 0 0 0 4px ${hexToRgba(c.primary, 0.25)};
  }
  @keyframes xgBadgeShine {
    0% { transform: translateX(-120%) skewX(-20deg); }
    45%, 100% { transform: translateX(460%) skewX(-20deg); }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function ShinyStatusBadge() {
  return (
    <div
      className="relative inline-flex items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-xs font-medium text-white shadow-md"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <span className="h-2 w-2 animate-pulse rounded-full" style={{ backgroundColor: '${c.primary}' }} />
      <span>西瓜档案袋 v2.0 已上线</span>
    </div>
  )
}`,
  },
]
