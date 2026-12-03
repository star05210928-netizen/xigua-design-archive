import type { ArchiveItem } from '../../types/archive'
import { hexToRgba } from '../../utils/color'

export const loaderItems: ArchiveItem[] = [
  {
    id: 'loader-jelly-dots',
    name: '弹性果冻三点',
    enName: 'Elastic Jelly Dots',
    category: 'loaders',
    description: '带挤压与拉伸物理形变的三点跳跃加载器，轻盈活泼。',
    tags: ['加载', '果冻', '挤压拉伸'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '首点颜色', defaultHex: '#10B981' },
      { key: 'secondary', label: '中点颜色', defaultHex: '#38BDF8' },
      { key: 'accent', label: '尾点颜色', defaultHex: '#FB7185' },
    ],
    renderPreview: (colors) => (
      <div className="flex items-center gap-3 pt-2">
        {[colors.primary, colors.secondary, colors.accent].map((hex, i) => (
          <span
            key={i}
            className="h-4 w-4 rounded-full shadow-sm"
            style={{
              backgroundColor: hex,
              animation: `xg-jelly-bounce 1.2s cubic-bezier(0.36, 0, 0.66, 1) ${i * 0.16}s infinite`,
            }}
          />
        ))}
      </div>
    ),
    getHtmlCode: (c) => `<!-- 弹性果冻三点 -->
<div class="xg-jelly-loader">
  <span style="background:${c.primary}"></span>
  <span style="background:${c.secondary};animation-delay:0.16s"></span>
  <span style="background:${c.accent};animation-delay:0.32s"></span>
</div>

<style>
  .xg-jelly-loader { display: inline-flex; gap: 12px; align-items: center; }
  .xg-jelly-loader span {
    width: 14px; height: 14px; border-radius: 50%;
    animation: xgJelly 1.2s cubic-bezier(0.36, 0, 0.66, 1) infinite;
  }
  @keyframes xgJelly {
    0%, 80%, 100% { transform: translateY(0) scale(1, 1); }
    35% { transform: translateY(-14px) scale(0.92, 1.12); }
    55% { transform: translateY(2px) scale(1.12, 0.88); }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function JellyDotsLoader() {
  const dots = ['${c.primary}', '${c.secondary}', '${c.accent}']
  return (
    <div className="flex items-center gap-3">
      {dots.map((hex, i) => (
        <span
          key={i}
          className="h-3.5 w-3.5 animate-bounce rounded-full"
          style={{ backgroundColor: hex, animationDelay: \`\${i * 150}ms\` }}
        />
      ))}
    </div>
  )
}`,
  },
  {
    id: 'loader-dual-ring',
    name: '双轨星环加载',
    enName: 'Dual Orbital Spinner',
    category: 'loaders',
    description: '内外双圆环反向加速旋转，干净利落的极简工程加载态。',
    tags: ['Spinner', '双环', '极简'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '外环主色', defaultHex: '#6366F1' },
      { key: 'accent', label: '内环辅色', defaultHex: '#22D3EE' },
    ],
    renderPreview: (colors) => (
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border-[3.5px] border-transparent"
          style={{
            borderTopColor: colors.primary,
            borderRightColor: hexToRgba(colors.primary, 0.25),
            animation: 'xg-spin-slow 1s linear infinite',
          }}
        />
        <div
          className="h-9 w-9 rounded-full border-[3.5px] border-transparent"
          style={{
            borderBottomColor: colors.accent,
            borderLeftColor: hexToRgba(colors.accent, 0.3),
            animation: 'xg-spin-reverse 0.75s linear infinite',
          }}
        />
      </div>
    ),
    getHtmlCode: (c) => `<!-- 双轨星环加载 -->
<div class="xg-dual-ring"><span></span></div>

<style>
  .xg-dual-ring {
    position: relative; width: 56px; height: 56px;
    display: grid; place-items: center;
  }
  .xg-dual-ring::before, .xg-dual-ring span {
    content: ""; position: absolute; border-radius: 50%;
    border: 3.5px solid transparent;
  }
  .xg-dual-ring::before {
    inset: 0;
    border-top-color: ${c.primary};
    border-right-color: ${hexToRgba(c.primary, 0.25)};
    animation: xgSpin 1s linear infinite;
  }
  .xg-dual-ring span {
    width: 32px; height: 32px;
    border-bottom-color: ${c.accent};
    border-left-color: ${hexToRgba(c.accent, 0.25)};
    animation: xgSpin 0.75s linear infinite reverse;
  }
  @keyframes xgSpin { to { transform: rotate(360deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function DualRingLoader() {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <div
        className="absolute inset-0 animate-spin rounded-full border-[3.5px] border-transparent"
        style={{ borderTopColor: '${c.primary}', borderRightColor: '${hexToRgba(c.primary, 0.25)}' }}
      />
      <div
        className="h-8 w-8 animate-spin rounded-full border-[3.5px] border-transparent"
        style={{
          animationDirection: 'reverse',
          animationDuration: '0.75s',
          borderBottomColor: '${c.accent}',
        }}
      />
    </div>
  )
}`,
  },
  {
    id: 'loader-liquid-orb',
    name: '液态波浪进度球',
    enName: 'Liquid Wave Orb',
    category: 'loaders',
    description: '透明玻璃球体内双层正弦波浪持续涌动，适合文件上传、同步与电量指示。',
    tags: ['波浪', '进度球', 'SVG'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '前景浪色', defaultHex: '#10B981' },
      { key: 'accent', label: '后景浪色', defaultHex: '#34D399' },
      { key: 'stroke', label: '玻璃环边', defaultHex: '#D4D4D8' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative h-24 w-24 overflow-hidden rounded-full border-2 bg-white shadow-inner dark:bg-zinc-900"
        style={{ borderColor: colors.stroke }}
      >
        <div
          className="absolute bottom-0 left-0 h-14 w-[200%]"
          style={{ animation: 'xg-wave-move 2.6s linear infinite' }}
        >
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M0 20 Q 25 5, 50 20 T 100 20 T 150 20 T 200 20 L 200 60 L 0 60 Z"
              fill={hexToRgba(colors.accent, 0.5)}
            />
            <path
              d="M0 24 Q 25 36, 50 24 T 100 24 T 150 24 T 200 24 L 200 60 L 0 60 Z"
              fill={colors.primary}
            />
          </svg>
        </div>
        <div className="relative z-10 flex h-full items-center justify-center font-mono text-xs font-bold text-zinc-800 drop-shadow-xs dark:text-white">
          68%
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 液态波浪进度球 -->
<div class="xg-liquid-orb">
  <svg class="xg-wave" viewBox="0 0 200 60" preserveAspectRatio="none">
    <path d="M0 20 Q 25 5, 50 20 T 100 20 T 150 20 T 200 20 L 200 60 L 0 60 Z" fill="${hexToRgba(c.accent, 0.55)}" />
    <path d="M0 24 Q 25 36, 50 24 T 100 24 T 150 24 T 200 24 L 200 60 L 0 60 Z" fill="${c.primary}" />
  </svg>
  <span>68%</span>
</div>

<style>
  .xg-liquid-orb {
    position: relative; width: 96px; height: 96px;
    border-radius: 50%; overflow: hidden;
    border: 2px solid ${c.stroke};
    display: grid; place-items: center;
    font-family: monospace; font-weight: 700;
  }
  .xg-wave {
    position: absolute; bottom: 0; left: 0;
    width: 200%; height: 56px;
    animation: xgWave 2.6s linear infinite;
  }
  .xg-liquid-orb span { position: relative; z-index: 1; }
  @keyframes xgWave { to { transform: translateX(-50%); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function LiquidWaveOrb({ percent = 68 }: { percent?: number }) {
  return (
    <div
      className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 bg-white"
      style={{ borderColor: '${c.stroke}' }}
    >
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-14 w-[200%]">
        <path d="M0 20 Q 25 5, 50 20 T 100 20 T 150 20 T 200 20 L 200 60 L 0 60 Z" fill="${hexToRgba(c.accent, 0.5)}" />
        <path d="M0 24 Q 25 36, 50 24 T 100 24 T 150 24 T 200 24 L 200 60 L 0 60 Z" fill="${c.primary}" />
      </svg>
      <span className="relative z-10 font-mono text-xs font-bold">{percent}%</span>
    </div>
  )
}`,
  },
  {
    id: 'loader-morph-cube',
    name: '几何形变方圆',
    enName: 'Morphing Geometry Loader',
    category: 'loaders',
    description: '在圆角正方形、正圆与有机液滴之间循环旋转形变。',
    tags: ['形变', '几何', '品牌'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '渐变起点', defaultHex: '#A855F7' },
      { key: 'accent', label: '渐变终点', defaultHex: '#EC4899' },
    ],
    renderPreview: (colors) => (
      <div
        className="h-14 w-14 shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
          boxShadow: `0 10px 26px -6px ${hexToRgba(colors.accent, 0.55)}`,
          animation: 'xg-morph-shape 3s ease-in-out infinite',
        }}
      />
    ),
    getHtmlCode: (c) => `<!-- 几何形变方圆 -->
<div class="xg-morph-box"></div>

<style>
  .xg-morph-box {
    width: 56px; height: 56px;
    background: linear-gradient(135deg, ${c.primary}, ${c.accent});
    animation: xgMorph 3s ease-in-out infinite;
  }
  @keyframes xgMorph {
    0%, 100% { border-radius: 22%; transform: rotate(0deg) scale(1); }
    33% { border-radius: 50%; transform: rotate(120deg) scale(0.88); }
    66% { border-radius: 36% 64% 62% 38% / 44% 38% 62% 56%; transform: rotate(240deg) scale(1.06); }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function MorphingCubeLoader() {
  return (
    <div
      className="h-14 w-14 animate-spin rounded-2xl shadow-lg"
      style={{
        animationDuration: '3s',
        background: 'linear-gradient(135deg, ${c.primary}, ${c.accent})',
      }}
    />
  )
}`,
  },
]
