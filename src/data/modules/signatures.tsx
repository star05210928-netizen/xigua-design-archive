import type { ArchiveItem } from '../../types/archive'
import { hexToRgba } from '../../utils/color'

export const signatureItems: ArchiveItem[] = [
  {
    id: 'signature-fountain-pen',
    name: '手写钢笔连笔签名',
    enName: 'Fountain Pen Stroke Signature',
    category: 'signatures',
    description: '利用 SVG stroke-dashoffset 逐笔流畅书写出艺术手写体签名，支持一键重播。',
    tags: ['手写', 'SVG 路径', '落款'],
    previewBg: 'light',
    colorSlots: [
      { key: 'ink', label: '墨水笔迹', defaultHex: '#18181B' },
      { key: 'accent', label: '落款收尾点', defaultHex: '#10B981' },
      { key: 'paper', label: '信纸底色', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors, options) => (
      <div
        key={options?.replayKey}
        className="flex h-28 w-56 flex-col items-center justify-center rounded-2xl border border-zinc-200/80 px-4 shadow-xs"
        style={{ backgroundColor: colors.paper }}
      >
        <svg viewBox="0 0 220 70" className="h-16 w-48 overflow-visible">
          <path
            d="M18 46 C 32 10, 48 12, 42 46 C 38 62, 58 26, 72 34 C 84 40, 74 52, 92 42 C 110 30, 118 14, 112 46 C 109 58, 134 28, 148 38 C 162 48, 178 32, 198 36"
            fill="none"
            stroke={colors.ink}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="420"
            style={{ animation: 'xg-draw-signature 3.6s ease-in-out infinite' }}
          />
          <circle
            cx="205"
            cy="37"
            r="3.5"
            fill={colors.accent}
            style={{ animation: 'xg-sparkle-pop 3.6s ease-in-out infinite' }}
          />
        </svg>
        <div className="mt-1 w-36 border-t border-dashed border-zinc-300 pt-1 text-center font-mono text-[9px] text-zinc-400">
          SIGNED BY XIGUA STUDIO
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 手写钢笔连笔签名 -->
<div class="xg-sign-box">
  <svg viewBox="0 0 220 70" width="220" height="70">
    <path class="xg-sign-path"
      d="M18 46 C 32 10, 48 12, 42 46 C 38 62, 58 26, 72 34 C 84 40, 74 52, 92 42 C 110 30, 118 14, 112 46 C 109 58, 134 28, 148 38 C 162 48, 178 32, 198 36"
      fill="none" stroke="${c.ink}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="420" />
    <circle cx="205" cy="37" r="3.5" fill="${c.accent}" />
  </svg>
</div>

<style>
  .xg-sign-box { padding: 16px; border-radius: 14px; background: ${c.paper}; display: inline-block; border: 1px solid #e4e4e7; }
  .xg-sign-path { animation: xgDrawSign 3.6s ease-in-out infinite; }
  @keyframes xgDrawSign { 0%, 10% { stroke-dashoffset: 420; } 55%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 420; } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function FountainPenSignature() {
  return (
    <div className="inline-flex flex-col items-center rounded-2xl border border-zinc-200 px-6 py-4" style={{ backgroundColor: '${c.paper}' }}>
      <svg viewBox="0 0 220 70" className="h-16 w-48">
        <path
          d="M18 46 C 32 10, 48 12, 42 46 C 38 62, 58 26, 72 34 C 84 40, 74 52, 92 42 C 110 30, 118 14, 112 46 C 109 58, 134 28, 148 38 C 162 48, 178 32, 198 36"
          fill="none"
          stroke="${c.ink}"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="205" cy="37" r="3.5" fill="${c.accent}" />
      </svg>
    </div>
  )
}`,
  },
  {
    id: 'signature-oriental-seal',
    name: '东方印章落款动效',
    enName: 'Oriental Stamp Seal',
    category: 'signatures',
    description: '朱红方印从上方果断盖落并微幅回弹，适合设计作品集版权印记与认证页。',
    tags: ['印章', '新中式', '认证'],
    previewBg: 'light',
    colorSlots: [
      { key: 'seal', label: '印泥朱红', defaultHex: '#E11D48' },
      { key: 'paper', label: '宣纸底色', defaultHex: '#FAF7F2' },
      { key: 'ink', label: '落款文字', defaultHex: '#18181B' },
    ],
    renderPreview: (colors, options) => (
      <div
        key={options?.replayKey}
        className="flex h-28 w-52 items-center justify-between rounded-2xl border border-zinc-200/80 px-5 shadow-xs"
        style={{ backgroundColor: colors.paper }}
      >
        <div style={{ color: colors.ink }}>
          <div className="text-xs font-semibold tracking-widest">西瓜设计造物</div>
          <div className="mt-1 font-mono text-[10px] opacity-60">EST. 2026</div>
        </div>
        <div
          className="flex h-12 w-12 items-center justify-center rounded-md border-2 text-center text-xs font-bold leading-tight"
          style={{
            borderColor: colors.seal,
            color: colors.seal,
            backgroundColor: hexToRgba(colors.seal, 0.06),
            animation: 'xg-stamp-drop 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          西瓜<br />印信
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 东方印章落款动效 -->
<div class="xg-seal-card">
  <span>西瓜设计造物</span>
  <div class="xg-seal-stamp">西瓜<br/>印信</div>
</div>

<style>
  .xg-seal-card {
    display: inline-flex; align-items: center; gap: 20px;
    padding: 18px 22px; border-radius: 16px;
    background: ${c.paper}; color: ${c.ink};
    border: 1px solid #e4e4e7; font-family: system-ui, sans-serif;
  }
  .xg-seal-stamp {
    width: 48px; height: 48px; border-radius: 6px;
    border: 2px solid ${c.seal}; color: ${c.seal};
    display: grid; place-items: center;
    font-size: 12px; font-weight: 800; line-height: 1.1;
    animation: xgStampDrop 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  @keyframes xgStampDrop {
    0%, 15% { transform: scale(1.45) rotate(-14deg); opacity: 0; }
    30%, 82% { transform: scale(1) rotate(-6deg); opacity: 1; }
    95%, 100% { opacity: 0; }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function OrientalSealSignature() {
  return (
    <div className="inline-flex items-center gap-5 rounded-2xl border border-zinc-200 px-5 py-4" style={{ backgroundColor: '${c.paper}', color: '${c.ink}' }}>
      <span className="text-xs font-semibold tracking-widest">西瓜设计造物</span>
      <div
        className="flex h-12 w-12 -rotate-6 items-center justify-center rounded-md border-2 text-center text-xs font-extrabold leading-tight"
        style={{ borderColor: '${c.seal}', color: '${c.seal}' }}
      >
        西瓜<br />印信
      </div>
    </div>
  )
}`,
  },
  {
    id: 'signature-neon-underline',
    name: '霓虹笔刷下划线签名',
    enName: 'Neon Brush Underline',
    category: 'signatures',
    description: '暗夜背景下的设计师名字配合灵动霓虹笔刷下划线动画。',
    tags: ['下划线', '暗黑', '个人页'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '笔刷荧光', defaultHex: '#22D3EE' },
      { key: 'text', label: '文字亮白', defaultHex: '#F4F4F5' },
      { key: 'surface', label: '深色画布', defaultHex: '#111114' },
    ],
    renderPreview: (colors) => (
      <div
        className="flex h-28 w-52 flex-col items-center justify-center rounded-2xl border border-white/10 px-4"
        style={{ backgroundColor: colors.surface, color: colors.text }}
      >
        <div className="text-base font-bold tracking-tight">Xigua.Design</div>
        <svg viewBox="0 0 160 20" className="mt-1 h-4 w-36 overflow-visible">
          <path
            d="M6 12 Q 55 2, 154 10"
            fill="none"
            stroke={colors.primary}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="220"
            style={{
              filter: `drop-shadow(0 0 8px ${hexToRgba(colors.primary, 0.7)})`,
              animation: 'xg-underline-draw 3s ease-in-out infinite',
            }}
          />
        </svg>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 霓虹笔刷下划线签名 -->
<div class="xg-neon-sign">
  <span>Xigua.Design</span>
  <svg viewBox="0 0 160 20" width="140" height="16">
    <path class="xg-neon-line" d="M6 12 Q 55 2, 154 10" fill="none" stroke="${c.primary}" stroke-width="4" stroke-linecap="round" stroke-dasharray="220" />
  </svg>
</div>

<style>
  .xg-neon-sign {
    display: inline-flex; flex-direction: column; align-items: center;
    padding: 20px 28px; border-radius: 16px;
    background: ${c.surface}; color: ${c.text};
    font-family: system-ui, sans-serif; font-weight: 700; font-size: 18px;
  }
  .xg-neon-line { animation: xgUnderline 3s ease-in-out infinite; filter: drop-shadow(0 0 8px ${hexToRgba(c.primary, 0.65)}); }
  @keyframes xgUnderline { 0%, 15% { stroke-dashoffset: 220; } 50%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 220; } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function NeonUnderlineSignature() {
  return (
    <div className="inline-flex flex-col items-center rounded-2xl px-6 py-5" style={{ backgroundColor: '${c.surface}', color: '${c.text}' }}>
      <span className="text-base font-bold">Xigua.Design</span>
      <svg viewBox="0 0 160 20" className="mt-1 h-4 w-36">
        <path d="M6 12 Q 55 2, 154 10" fill="none" stroke="${c.primary}" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  )
}`,
  },
  {
    id: 'signature-creator-badge',
    name: '动态设计师名片签',
    enName: 'Creator Footer Signoff',
    category: 'signatures',
    description: '带在线呼吸灯、头像徽记与斜线水印的页面页脚签名条。',
    tags: ['页脚', '名片', '个人签名'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '品牌主色', defaultHex: '#10B981' },
      { key: 'surface', label: '名片底色', defaultHex: '#FFFFFF' },
      { key: 'text', label: '文字色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div
        className="flex w-56 items-center justify-between rounded-2xl border border-zinc-200/80 p-3 shadow-sm"
        style={{ backgroundColor: colors.surface, color: colors.text }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold text-white"
            style={{ backgroundColor: colors.primary }}
          >
            西
          </div>
          <div>
            <div className="text-xs font-semibold">Crafted by 西瓜</div>
            <div className="text-[10px] opacity-60">UI & Motion Archive</div>
          </div>
        </div>
        <span
          className="h-2.5 w-2.5 animate-pulse rounded-full"
          style={{
            backgroundColor: colors.primary,
            boxShadow: `0 0 0 4px ${hexToRgba(colors.primary, 0.22)}`,
          }}
        />
      </div>
    ),
    getHtmlCode: (c) => `<!-- 动态设计师名片签 -->
<div class="xg-creator-sign">
  <div class="xg-creator-avatar">西</div>
  <div>
    <strong>Crafted by 西瓜</strong>
    <small>UI & Motion Archive</small>
  </div>
  <span class="xg-creator-dot"></span>
</div>

<style>
  .xg-creator-sign {
    display: inline-flex; align-items: center; gap: 12px;
    padding: 12px 16px; border-radius: 16px;
    background: ${c.surface}; color: ${c.text};
    border: 1px solid #e4e4e7; font-family: system-ui, sans-serif;
  }
  .xg-creator-avatar {
    width: 36px; height: 36px; border-radius: 10px;
    background: ${c.primary}; color: #fff;
    display: grid; place-items: center; font-weight: 700;
  }
  .xg-creator-sign strong { display: block; font-size: 13px; }
  .xg-creator-sign small { font-size: 11px; opacity: 0.6; }
  .xg-creator-dot {
    width: 9px; height: 9px; border-radius: 50%;
    background: ${c.primary};
    box-shadow: 0 0 0 4px ${hexToRgba(c.primary, 0.22)};
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function CreatorFooterSignoff() {
  return (
    <div
      className="inline-flex items-center gap-3 rounded-2xl border border-zinc-200 px-4 py-3 shadow-xs"
      style={{ backgroundColor: '${c.surface}', color: '${c.text}' }}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold text-white" style={{ backgroundColor: '${c.primary}' }}>
        西
      </div>
      <div>
        <div className="text-xs font-semibold">Crafted by 西瓜</div>
        <div className="text-[11px] opacity-60">UI & Motion Archive</div>
      </div>
    </div>
  )
}`,
  },
]
