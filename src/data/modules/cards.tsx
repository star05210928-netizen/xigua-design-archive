import type { ArchiveItem } from '../../types/archive'
import { hexToRgba } from '../../utils/color'

export const cardItems: ArchiveItem[] = [
  {
    id: 'card-border-beam',
    name: '流光描边卡片',
    enName: 'Animated Border Beam Card',
    category: 'cards',
    description: '高光束沿圆角边框持续巡航，适用于核心定价卡、AI 功能卡或 VIP 权益展示。',
    tags: ['流光', '边框', '高级感'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '流光主色', defaultHex: '#10B981' },
      { key: 'accent', label: '流光尾迹', defaultHex: '#38BDF8' },
      { key: 'surface', label: '卡片基底', defaultHex: '#121216' },
    ],
    renderPreview: (colors) => (
      <div className="relative h-32 w-56 overflow-hidden rounded-2xl p-[1.5px] shadow-xl">
        <div
          className="absolute -inset-12"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg 260deg, ${colors.primary} 310deg, ${colors.accent} 348deg, transparent 360deg)`,
            animation: 'xg-border-beam 3.6s linear infinite',
          }}
        />
        <div
          className="relative flex h-full w-full flex-col justify-between rounded-[14.5px] p-3.5 text-white"
          style={{ backgroundColor: colors.surface }}
        >
          <div className="flex items-center justify-between">
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{ backgroundColor: hexToRgba(colors.primary, 0.16), color: colors.primary }}
            >
              Studio Pro
            </span>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.accent }} />
          </div>
          <div>
            <div className="text-xs font-semibold">实时流光边界</div>
            <div className="mt-0.5 text-[10px] text-zinc-400">Conic Gradient Mask</div>
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 流光描边卡片 -->
<div class="xg-beam-card">
  <div class="xg-beam-inner">
    <span class="xg-beam-badge">Studio Pro</span>
    <h3>实时流光边界</h3>
    <p>360° 巡航高光描边，纯 CSS 实现。</p>
  </div>
</div>

<style>
  .xg-beam-card {
    position: relative;
    width: 300px;
    padding: 2px;
    border-radius: 18px;
    overflow: hidden;
  }
  .xg-beam-card::before {
    content: "";
    position: absolute;
    inset: -60%;
    background: conic-gradient(transparent 260deg, ${c.primary} 310deg, ${c.accent} 350deg, transparent 360deg);
    animation: xgBeamSpin 3.6s linear infinite;
  }
  .xg-beam-inner {
    position: relative;
    z-index: 1;
    border-radius: 16px;
    padding: 20px;
    background: ${c.surface};
    color: #fff;
    font-family: system-ui, sans-serif;
  }
  .xg-beam-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
    background: ${hexToRgba(c.primary, 0.18)};
    color: ${c.primary};
  }
  .xg-beam-inner h3 { margin: 14px 0 6px; font-size: 16px; }
  .xg-beam-inner p { margin: 0; font-size: 12px; color: #a1a1aa; }
  @keyframes xgBeamSpin { to { transform: rotate(360deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function BorderBeamCard() {
  return (
    <div className="relative w-72 overflow-hidden rounded-2xl p-[1.5px]">
      <div
        className="absolute -inset-24 animate-spin"
        style={{
          animationDuration: '3.6s',
          background: 'conic-gradient(transparent 260deg, ${c.primary} 310deg, ${c.accent} 350deg, transparent 360deg)',
        }}
      />
      <div
        className="relative rounded-[14.5px] p-5 text-white"
        style={{ backgroundColor: '${c.surface}' }}
      >
        <span
          className="inline-block rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{ backgroundColor: '${hexToRgba(c.primary, 0.18)}', color: '${c.primary}' }}
        >
          Studio Pro
        </span>
        <h3 className="mt-4 text-base font-semibold">实时流光边界</h3>
        <p className="mt-1 text-xs text-zinc-400">可实时调节主色与尾迹颜色。</p>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'card-glass-metric',
    name: '悬浮磨砂数据卡',
    enName: 'Live Metric Glass Card',
    category: 'cards',
    description: '带呼吸柱状折线与实时增长角标的轻量仪表盘数据卡。',
    tags: ['数据卡', '柱状图', '仪表盘'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '柱状主色', defaultHex: '#6366F1' },
      { key: 'accent', label: '增长角标', defaultHex: '#10B981' },
      { key: 'surface', label: '卡片表面', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => {
      const heights = [42, 68, 54, 86, 62, 95, 76]
      return (
        <div
          className="w-56 rounded-2xl border border-zinc-200/80 p-3.5 shadow-sm"
          style={{ backgroundColor: colors.surface }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[10px] font-medium text-zinc-400">组件调用量</div>
              <div className="text-lg font-bold tracking-tight text-zinc-900">12,840</div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: hexToRgba(colors.accent, 0.14), color: colors.accent }}
            >
              +24.8%
            </span>
          </div>
          <div className="mt-3 flex h-12 items-end gap-1.5">
            {heights.map((h, i) => (
              <div
                key={i}
                className="flex-1 origin-bottom rounded-t-md"
                style={{
                  height: `${h}%`,
                  backgroundColor: i === 5 ? colors.primary : hexToRgba(colors.primary, 0.35),
                  animation: `xg-bar-grow 2.2s ease-in-out ${i * 0.12}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      )
    },
    getHtmlCode: (c) => `<!-- 悬浮磨砂数据卡 -->
<div class="xg-metric-card">
  <div class="xg-metric-top">
    <div>
      <small>组件调用量</small>
      <strong>12,840</strong>
    </div>
    <span class="xg-metric-delta">+24.8%</span>
  </div>
  <div class="xg-bars">
    <i style="height:45%;animation-delay:0s"></i>
    <i style="height:70%;animation-delay:0.1s"></i>
    <i style="height:55%;animation-delay:0.2s"></i>
    <i style="height:88%;animation-delay:0.3s"></i>
    <i class="active" style="height:96%;animation-delay:0.4s"></i>
    <i style="height:76%;animation-delay:0.5s"></i>
  </div>
</div>

<style>
  .xg-metric-card {
    width: 260px;
    padding: 18px;
    border-radius: 18px;
    background: ${c.surface};
    border: 1px solid #e4e4e7;
    font-family: system-ui, sans-serif;
  }
  .xg-metric-top { display: flex; justify-content: space-between; align-items: flex-start; }
  .xg-metric-top small { display: block; font-size: 11px; color: #71717a; }
  .xg-metric-top strong { font-size: 24px; color: #18181b; }
  .xg-metric-delta {
    padding: 3px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    background: ${hexToRgba(c.accent, 0.14)};
    color: ${c.accent};
  }
  .xg-bars { display: flex; align-items: flex-end; gap: 6px; height: 54px; margin-top: 16px; }
  .xg-bars i {
    flex: 1;
    border-radius: 6px 6px 2px 2px;
    background: ${hexToRgba(c.primary, 0.32)};
    transform-origin: bottom;
    animation: xgBarGrow 2.2s ease-in-out infinite;
  }
  .xg-bars i.active { background: ${c.primary}; }
  @keyframes xgBarGrow { 0%, 100% { transform: scaleY(0.6); } 50% { transform: scaleY(1); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function LiveMetricCard() {
  const bars = [45, 70, 55, 88, 96, 76]
  return (
    <div
      className="w-64 rounded-2xl border border-zinc-200 p-4 shadow-sm"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-zinc-500">组件调用量</p>
          <p className="text-2xl font-bold text-zinc-900">12,840</p>
        </div>
        <span
          className="rounded-full px-2 py-0.5 text-xs font-semibold"
          style={{ backgroundColor: '${hexToRgba(c.accent, 0.14)}', color: '${c.accent}' }}
        >
          +24.8%
        </span>
      </div>
      <div className="mt-4 flex h-14 items-end gap-1.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md transition-all"
            style={{
              height: h + '%',
              backgroundColor: i === 4 ? '${c.primary}' : '${hexToRgba(c.primary, 0.32)}',
            }}
          />
        ))}
      </div>
    </div>
  )
}`,
  },
  {
    id: 'card-bento-stack',
    name: '叠层 Bento 档案卡',
    enName: 'Stacked Bento Archive',
    category: 'cards',
    description: '双层扑克叠压质感，后层卡片周期性微探头，突出设计资产集合感。',
    tags: ['Bento', '叠层', '档案'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '后层底卡', defaultHex: '#FB7185' },
      { key: 'secondary', label: '中层辅卡', defaultHex: '#FBBF24' },
      { key: 'surface', label: '主卡底色', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div className="relative mt-2 h-28 w-52">
        <div
          className="absolute inset-x-4 -top-3 h-24 rounded-2xl opacity-90 shadow-sm"
          style={{
            backgroundColor: colors.secondary,
            animation: 'xg-stack-peek 3.2s ease-in-out infinite',
          }}
        />
        <div
          className="absolute inset-x-2 -top-1.5 h-24 rounded-2xl shadow-sm"
          style={{ backgroundColor: colors.primary }}
        />
        <div
          className="relative flex h-24 flex-col justify-between rounded-2xl border border-zinc-200/80 p-3.5 shadow-md"
          style={{ backgroundColor: colors.surface }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-900">Xigua Assets v2</span>
            <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-600">44 件</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-zinc-500">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.primary }} />
            <span>SVG · CSS · React</span>
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 叠层 Bento 档案卡 -->
<div class="xg-stack-wrap">
  <div class="xg-stack-back"></div>
  <div class="xg-stack-mid"></div>
  <div class="xg-stack-front">
    <strong>Xigua Assets v2</strong>
    <span>44 套可调色动态组件</span>
  </div>
</div>

<style>
  .xg-stack-wrap { position: relative; width: 240px; height: 110px; margin-top: 16px; font-family: system-ui, sans-serif; }
  .xg-stack-back, .xg-stack-mid, .xg-stack-front {
    position: absolute;
    inset: 0;
    border-radius: 18px;
  }
  .xg-stack-back {
    inset: -12px 16px 12px;
    background: ${c.secondary};
    animation: xgStackPeek 3.2s ease-in-out infinite;
  }
  .xg-stack-mid { inset: -6px 8px 6px; background: ${c.primary}; }
  .xg-stack-front {
    background: ${c.surface};
    border: 1px solid #e4e4e7;
    padding: 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 12px 24px -10px rgba(0,0,0,0.12);
  }
  .xg-stack-front span { font-size: 12px; color: #71717a; }
  @keyframes xgStackPeek { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function StackedBentoCard() {
  return (
    <div className="group relative mt-3 h-28 w-60">
      <div
        className="absolute inset-x-4 -top-3 h-24 rounded-2xl transition-transform duration-300 group-hover:-translate-y-2"
        style={{ backgroundColor: '${c.secondary}' }}
      />
      <div
        className="absolute inset-x-2 -top-1.5 h-24 rounded-2xl transition-transform duration-300 group-hover:-translate-y-1"
        style={{ backgroundColor: '${c.primary}' }}
      />
      <div
        className="relative flex h-24 flex-col justify-between rounded-2xl border border-zinc-200 p-4 shadow-md"
        style={{ backgroundColor: '${c.surface}' }}
      >
        <span className="text-sm font-semibold text-zinc-900">Xigua Assets v2</span>
        <span className="text-xs text-zinc-500">SVG · CSS · React</span>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'card-spotlight-reveal',
    name: '聚光灯探索卡片',
    enName: 'Spotlight Sweep Card',
    category: 'cards',
    description: '柔光聚光灯在暗色网格表面游走，营造线性工作室的精密仪器感。',
    tags: ['聚光灯', '暗色', '网格'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '聚光光晕', defaultHex: '#22D3EE' },
      { key: 'surface', label: '暗底卡片', defaultHex: '#111114' },
      { key: 'text', label: '文字亮白', defaultHex: '#F4F4F5' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative h-32 w-56 overflow-hidden rounded-2xl border border-white/10 p-4"
        style={{ backgroundColor: colors.surface, color: colors.text }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          style={{
            backgroundColor: hexToRgba(colors.primary, 0.35),
            animation: 'xg-spotlight-sweep 4.8s ease-in-out infinite',
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-lg border border-white/15 bg-white/5 text-center leading-6 text-xs" style={{ color: colors.primary }}>
              ✦
            </span>
            <span className="text-xs font-semibold">Spotlight Engine</span>
          </div>
          <p className="text-[10px] leading-relaxed opacity-70">
            光晕跟随或巡航扫过网格表面，提升内容层次感。
          </p>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 聚光灯探索卡片 -->
<div class="xg-spotlight-card">
  <div class="xg-spot"></div>
  <div class="xg-spot-body">
    <h4>Spotlight Engine</h4>
    <p>光晕在暗色磨砂表面柔和巡航。</p>
  </div>
</div>

<style>
  .xg-spotlight-card {
    position: relative;
    width: 280px;
    height: 150px;
    border-radius: 18px;
    background: ${c.surface};
    color: ${c.text};
    border: 1px solid rgba(255,255,255,0.1);
    overflow: hidden;
    padding: 20px;
    box-sizing: border-box;
    font-family: system-ui, sans-serif;
  }
  .xg-spot {
    position: absolute;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    background: ${hexToRgba(c.primary, 0.36)};
    filter: blur(34px);
    animation: xgSpotSweep 4.8s ease-in-out infinite;
  }
  .xg-spot-body { position: relative; z-index: 1; }
  .xg-spot-body h4 { margin: 0 0 8px; font-size: 15px; }
  .xg-spot-body p { margin: 0; font-size: 12px; opacity: 0.7; }
  @keyframes xgSpotSweep {
    0%, 100% { transform: translate(-20%, -20%); }
    50% { transform: translate(65%, 35%); }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function SpotlightCard() {
  return (
    <div
      className="relative h-36 w-72 overflow-hidden rounded-2xl border border-white/10 p-5"
      style={{ backgroundColor: '${c.surface}', color: '${c.text}' }}
    >
      <div
        className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full blur-2xl animate-pulse"
        style={{ backgroundColor: '${hexToRgba(c.primary, 0.36)}' }}
      />
      <div className="relative z-10">
        <h4 className="text-sm font-semibold">Spotlight Engine</h4>
        <p className="mt-2 text-xs opacity-70">极简工作室聚光灯探索卡片。</p>
      </div>
    </div>
  )
}`,
  },
]
