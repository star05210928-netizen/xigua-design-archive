import type { ArchiveItem } from '../../types/archive'
import { hexToRgba, mixHex, getContrastText } from '../../utils/color'

export const paletteItems: ArchiveItem[] = [
  {
    id: 'palette-aurora-fluid',
    name: '西瓜极光流体渐变',
    enName: 'Watermelon Aurora Fluid',
    category: 'palettes',
    description: '三色极光光斑柔和漂移，适合品牌官网 Hero、创意海报与高质感背景底板。',
    tags: ['渐变', '流体', '背景'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '翠绿主光', defaultHex: '#10B981', presets: ['#10B981', '#06B6D4', '#3B82F6', '#8B5CF6'] },
      { key: 'accent', label: '西瓜粉光', defaultHex: '#FB7185', presets: ['#FB7185', '#F43F5E', '#F97316', '#EC4899'] },
      { key: 'surface', label: '深空基底', defaultHex: '#0F172A', presets: ['#0F172A', '#18181B', '#1E1B4B', '#064E3B'] },
    ],
    renderPreview: (colors) => (
      <div
        className="relative h-36 w-56 overflow-hidden rounded-2xl border border-white/15 shadow-lg"
        style={{ backgroundColor: colors.surface }}
      >
        <div
          className="absolute -left-8 -top-8 h-32 w-32 rounded-full blur-2xl"
          style={{
            backgroundColor: hexToRgba(colors.primary, 0.78),
            animation: 'xg-aurora-drift 7s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -bottom-10 -right-6 h-36 w-36 rounded-full blur-2xl"
          style={{
            backgroundColor: hexToRgba(colors.accent, 0.75),
            animation: 'xg-aurora-drift 8.5s ease-in-out infinite reverse',
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between p-3.5 text-white">
          <div className="flex items-center justify-between text-[10px] font-medium tracking-wider uppercase opacity-80">
            <span>Aurora Mesh</span>
            <span>60 FPS</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[colors.primary, colors.accent, colors.surface].map((hex, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 font-mono text-[10px] backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: hex }} />
                {hex}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 西瓜极光流体渐变 (HTML + CSS) -->
<div class="xg-aurora-card">
  <div class="xg-blob xg-blob-a"></div>
  <div class="xg-blob xg-blob-b"></div>
  <div class="xg-aurora-content">
    <span class="xg-aurora-tag">AURORA MESH</span>
    <div class="xg-aurora-swatches">
      <span>${c.primary}</span>
      <span>${c.accent}</span>
    </div>
  </div>
</div>

<style>
  .xg-aurora-card {
    --primary: ${c.primary};
    --accent: ${c.accent};
    --surface: ${c.surface};
    position: relative;
    width: 320px;
    height: 190px;
    border-radius: 20px;
    overflow: hidden;
    background: var(--surface);
    color: #fff;
    font-family: system-ui, sans-serif;
    box-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.35);
  }
  .xg-blob {
    position: absolute;
    width: 190px;
    height: 190px;
    border-radius: 999px;
    filter: blur(42px);
    opacity: 0.78;
    animation: xgAuroraDrift 7s ease-in-out infinite;
  }
  .xg-blob-a { top: -45px; left: -35px; background: var(--primary); }
  .xg-blob-b { bottom: -55px; right: -30px; background: var(--accent); animation-direction: reverse; }
  .xg-aurora-content {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 18px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .xg-aurora-tag { font-size: 11px; letter-spacing: 0.08em; opacity: 0.8; }
  .xg-aurora-swatches { display: flex; gap: 8px; font-size: 12px; font-family: monospace; }
  .xg-aurora-swatches span {
    background: rgba(0,0,0,0.35);
    padding: 4px 10px;
    border-radius: 999px;
    backdrop-filter: blur(8px);
  }
  @keyframes xgAuroraDrift {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(24px, -14px) scale(1.08); }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function WatermelonAuroraCard() {
  return (
    <div
      className="relative h-48 w-80 overflow-hidden rounded-2xl p-5 text-white shadow-xl"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div
        className="absolute -left-10 -top-10 h-44 w-44 rounded-full blur-3xl opacity-80 animate-pulse"
        style={{ backgroundColor: '${c.primary}' }}
      />
      <div
        className="absolute -bottom-12 -right-8 h-48 w-48 rounded-full blur-3xl opacity-75 animate-pulse"
        style={{ backgroundColor: '${c.accent}' }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="text-xs font-medium tracking-widest uppercase opacity-80">
          Aurora Mesh
        </span>
        <div className="flex gap-2 font-mono text-xs">
          <span className="rounded-full bg-black/35 px-3 py-1 backdrop-blur-md">${c.primary}</span>
          <span className="rounded-full bg-black/35 px-3 py-1 backdrop-blur-md">${c.accent}</span>
        </div>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'palette-semantic-scale',
    name: '工作室语义色阶卡',
    enName: 'Semantic Studio Scale',
    category: 'palettes',
    description: '由单一品牌主色自动推导 5 阶明暗梯度，展示波浪律动色卡与 HEX 标尺。',
    tags: ['色阶', 'Design Token', '色卡'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '品牌主色', defaultHex: '#6366F1' },
      { key: 'surface', label: '卡片底色', defaultHex: '#FFFFFF' },
      { key: 'text', label: '标尺墨色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => {
      const steps = [
        mixHex(colors.primary, '#FFFFFF', 0.72),
        mixHex(colors.primary, '#FFFFFF', 0.4),
        colors.primary,
        mixHex(colors.primary, '#09090B', 0.28),
        mixHex(colors.primary, '#09090B', 0.56),
      ]
      return (
        <div
          className="w-56 rounded-2xl border border-zinc-200/80 p-3 shadow-sm"
          style={{ backgroundColor: colors.surface, color: colors.text }}
        >
          <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold">
            <span>Brand Ramp</span>
            <span className="font-mono opacity-65">{colors.primary}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {steps.map((hex, idx) => (
              <div
                key={idx}
                className="flex h-16 flex-col justify-end rounded-xl p-1.5 shadow-xs"
                style={{
                  backgroundColor: hex,
                  color: getContrastText(hex),
                  animation: `xg-swatch-pulse 2.6s ease-in-out ${idx * 0.16}s infinite`,
                }}
              >
                <span className="font-mono text-[9px] font-medium opacity-90">
                  {(idx + 1) * 200}
                </span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    getHtmlCode: (c) => {
      const s1 = mixHex(c.primary, '#FFFFFF', 0.72)
      const s2 = mixHex(c.primary, '#FFFFFF', 0.4)
      const s3 = c.primary
      const s4 = mixHex(c.primary, '#09090B', 0.28)
      const s5 = mixHex(c.primary, '#09090B', 0.56)
      return `<!-- 工作室语义色阶卡 -->
<div class="xg-scale-card">
  <div class="xg-scale-head">
    <span>Brand Ramp</span>
    <code>${c.primary}</code>
  </div>
  <div class="xg-scale-grid">
    <div class="xg-chip" style="background:${s1};animation-delay:0s">100</div>
    <div class="xg-chip" style="background:${s2};animation-delay:0.15s">300</div>
    <div class="xg-chip" style="background:${s3};color:#fff;animation-delay:0.3s">500</div>
    <div class="xg-chip" style="background:${s4};color:#fff;animation-delay:0.45s">700</div>
    <div class="xg-chip" style="background:${s5};color:#fff;animation-delay:0.6s">900</div>
  </div>
</div>

<style>
  .xg-scale-card {
    width: 300px;
    padding: 16px;
    border-radius: 16px;
    background: ${c.surface};
    color: ${c.text};
    border: 1px solid #e4e4e7;
    font-family: system-ui, sans-serif;
  }
  .xg-scale-head {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 12px;
  }
  .xg-scale-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
  .xg-chip {
    height: 76px;
    border-radius: 12px;
    display: flex;
    align-items: flex-end;
    padding: 6px;
    font-size: 11px;
    font-family: monospace;
    animation: xgSwatchPulse 2.6s ease-in-out infinite;
  }
  @keyframes xgSwatchPulse {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
</style>`
    },
    getReactCode: (c) => `import React from 'react'

const RAMP = [
  { label: '100', hex: '${mixHex(c.primary, '#FFFFFF', 0.72)}', dark: false },
  { label: '300', hex: '${mixHex(c.primary, '#FFFFFF', 0.4)}', dark: false },
  { label: '500', hex: '${c.primary}', dark: true },
  { label: '700', hex: '${mixHex(c.primary, '#09090B', 0.28)}', dark: true },
  { label: '900', hex: '${mixHex(c.primary, '#09090B', 0.56)}', dark: true },
]

export function SemanticScaleCard() {
  return (
    <div
      className="w-72 rounded-2xl border border-zinc-200 p-4 shadow-sm"
      style={{ backgroundColor: '${c.surface}', color: '${c.text}' }}
    >
      <div className="mb-3 flex items-center justify-between text-xs font-semibold">
        <span>Brand Ramp</span>
        <span className="font-mono opacity-60">${c.primary}</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {RAMP.map((item) => (
          <div
            key={item.label}
            className="flex h-20 items-end rounded-xl p-1.5 font-mono text-[10px] transition-transform duration-300 hover:-translate-y-1.5"
            style={{ backgroundColor: item.hex, color: item.dark ? '#FFFFFF' : '#18181B' }}
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  )
}`,
  },
  {
    id: 'palette-prism-spectrum',
    name: '全息棱镜流光板',
    enName: 'Holographic Prism Bar',
    category: 'palettes',
    description: '丝滑流动的多段线性渐变色带，自带高光反射与实时色值胶囊。',
    tags: ['全息', '流光', '渐变'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '棱镜起点', defaultHex: '#38BDF8' },
      { key: 'secondary', label: '棱镜中段', defaultHex: '#A855F7' },
      { key: 'accent', label: '棱镜终点', defaultHex: '#F472B6' },
    ],
    renderPreview: (colors) => (
      <div className="w-56 space-y-2.5 rounded-2xl border border-zinc-200/80 bg-white/90 p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
        <div
          className="h-20 w-full rounded-xl shadow-inner"
          style={{
            backgroundImage: `linear-gradient(120deg, ${colors.primary}, ${colors.secondary}, ${colors.accent}, ${colors.primary})`,
            backgroundSize: '240% 240%',
            animation: 'xg-prism-shift 4.2s ease infinite',
          }}
        />
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-600 dark:text-zinc-300">
          <span>{colors.primary}</span>
          <span>→</span>
          <span>{colors.secondary}</span>
          <span>→</span>
          <span>{colors.accent}</span>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 全息棱镜流光板 -->
<div class="xg-prism-wrap">
  <div class="xg-prism-bar"></div>
  <div class="xg-prism-meta">${c.primary} → ${c.secondary} → ${c.accent}</div>
</div>

<style>
  .xg-prism-wrap {
    width: 300px;
    padding: 14px;
    border-radius: 18px;
    background: #ffffff;
    border: 1px solid #e4e4e7;
    font-family: monospace;
  }
  .xg-prism-bar {
    height: 96px;
    border-radius: 12px;
    background: linear-gradient(120deg, ${c.primary}, ${c.secondary}, ${c.accent}, ${c.primary});
    background-size: 240% 240%;
    animation: xgPrismShift 4.2s ease infinite;
  }
  .xg-prism-meta {
    margin-top: 10px;
    font-size: 11px;
    color: #52525b;
    text-align: center;
  }
  @keyframes xgPrismShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function HolographicPrismBar() {
  return (
    <div className="w-72 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm">
      <div
        className="h-24 w-full rounded-xl"
        style={{
          backgroundImage: 'linear-gradient(120deg, ${c.primary}, ${c.secondary}, ${c.accent}, ${c.primary})',
          backgroundSize: '240% 240%',
          animation: 'prismShift 4.2s ease infinite',
        }}
      />
      <div className="mt-2.5 flex justify-between font-mono text-[11px] text-zinc-500">
        <span>${c.primary}</span>
        <span>${c.secondary}</span>
        <span>${c.accent}</span>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'palette-neon-orbit',
    name: '暗夜霓虹氛围色盘',
    enName: 'Neon Orbit Palette',
    category: 'palettes',
    description: '旋转的锥形光环色盘，高对比暗夜调性，适合游戏、AI 产品与音乐界面。',
    tags: ['霓虹', '暗黑', 'conic'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '电光青', defaultHex: '#22D3EE' },
      { key: 'accent', label: '炽热品红', defaultHex: '#F43F5E' },
      { key: 'surface', label: '暗夜画布', defaultHex: '#09090B' },
    ],
    renderPreview: (colors) => (
      <div
        className="flex h-36 w-56 items-center justify-center gap-4 rounded-2xl border border-white/10 p-4"
        style={{ backgroundColor: colors.surface }}
      >
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, ${colors.primary}, ${colors.accent}, ${colors.primary})`,
              animation: 'xg-spin-slow 5s linear infinite',
            }}
          />
          <div
            className="relative h-14 w-14 rounded-full border border-white/15"
            style={{ backgroundColor: colors.surface }}
          />
        </div>
        <div className="space-y-1.5 font-mono text-[10px] text-zinc-300">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: colors.primary }} />
            {colors.primary}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: colors.accent }} />
            {colors.accent}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-white/25" style={{ backgroundColor: colors.surface }} />
            {colors.surface}
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 暗夜霓虹氛围色盘 -->
<div class="xg-neon-palette">
  <div class="xg-neon-ring"><span></span></div>
  <div class="xg-neon-labels">
    <div><i style="background:${c.primary}"></i>${c.primary}</div>
    <div><i style="background:${c.accent}"></i>${c.accent}</div>
    <div><i style="background:${c.surface};border:1px solid #3f3f46"></i>${c.surface}</div>
  </div>
</div>

<style>
  .xg-neon-palette {
    width: 280px;
    padding: 20px;
    border-radius: 18px;
    background: ${c.surface};
    display: flex;
    align-items: center;
    gap: 18px;
    font-family: monospace;
    color: #e4e4e7;
    font-size: 12px;
  }
  .xg-neon-ring {
    position: relative;
    width: 84px;
    height: 84px;
    border-radius: 50%;
    background: conic-gradient(${c.primary}, ${c.accent}, ${c.primary});
    display: grid;
    place-items: center;
    animation: xgSpin 5s linear infinite;
  }
  .xg-neon-ring span {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: ${c.surface};
  }
  .xg-neon-labels { display: flex; flex-direction: column; gap: 8px; }
  .xg-neon-labels div { display: flex; align-items: center; gap: 8px; }
  .xg-neon-labels i { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
  @keyframes xgSpin { to { transform: rotate(360deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function NeonOrbitPalette() {
  return (
    <div
      className="flex w-72 items-center gap-5 rounded-2xl border border-white/10 p-5 text-zinc-200"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div
          className="absolute inset-0 animate-spin rounded-full"
          style={{
            animationDuration: '5s',
            background: 'conic-gradient(${c.primary}, ${c.accent}, ${c.primary})',
          }}
        />
        <div
          className="relative h-14 w-14 rounded-full"
          style={{ backgroundColor: '${c.surface}' }}
        />
      </div>
      <div className="space-y-1.5 font-mono text-xs">
        <div>${c.primary}</div>
        <div>${c.accent}</div>
        <div>${c.surface}</div>
      </div>
    </div>
  )
}`,
  },
]
