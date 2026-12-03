import type { ArchiveItem } from '../../types/archive'
import { hexToRgba, mixHex, getContrastText } from '../../utils/color'

export const buttonItems: ArchiveItem[] = [
  {
    id: 'button-shimmer-cta',
    name: '流光扫射主按钮',
    enName: 'Shimmer Sweep CTA',
    category: 'buttons',
    description: '斜向高光持续划过胶囊按钮表面，提升首屏转化行动点注意力。',
    tags: ['CTA', '扫光', '胶囊'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '按钮底色', defaultHex: '#10B981' },
      { key: 'glow', label: '高光光束', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <button
        type="button"
        className="relative overflow-hidden rounded-full px-6 py-2.5 text-xs font-semibold shadow-lg transition-transform hover:scale-105"
        style={{
          backgroundColor: colors.primary,
          color: getContrastText(colors.primary),
          boxShadow: `0 10px 24px -6px ${hexToRgba(colors.primary, 0.55)}`,
        }}
      >
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-10"
          style={{
            background: `linear-gradient(90deg, transparent, ${hexToRgba(colors.glow, 0.55)}, transparent)`,
            animation: 'xg-badge-shine 2.5s ease-in-out infinite',
          }}
        />
        <span className="relative z-10">立即体验档案袋 →</span>
      </button>
    ),
    getHtmlCode: (c) => `<!-- 流光扫射主按钮 -->
<button class="xg-shimmer-btn">立即体验档案袋 →</button>

<style>
  .xg-shimmer-btn {
    position: relative; overflow: hidden;
    border: none; border-radius: 999px;
    padding: 12px 26px; cursor: pointer;
    background: ${c.primary}; color: ${getContrastText(c.primary)};
    font-weight: 600; font-size: 14px;
    box-shadow: 0 10px 24px -6px ${hexToRgba(c.primary, 0.55)};
  }
  .xg-shimmer-btn::after {
    content: ""; position: absolute; inset: 0 auto 0 0; width: 44px;
    background: linear-gradient(90deg, transparent, ${hexToRgba(c.glow, 0.55)}, transparent);
    animation: xgBtnShine 2.5s ease-in-out infinite;
  }
  @keyframes xgBtnShine { 0% { transform: translateX(-120%) skewX(-20deg); } 45%, 100% { transform: translateX(460%) skewX(-20deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function ShimmerButton() {
  return (
    <button
      className="relative overflow-hidden rounded-full px-6 py-2.5 text-sm font-semibold shadow-lg transition-transform hover:scale-105"
      style={{ backgroundColor: '${c.primary}', color: '${getContrastText(c.primary)}' }}
    >
      立即体验档案袋 →
    </button>
  )
}`,
  },
  {
    id: 'button-tactile-3d',
    name: '微拟物按压按钮',
    enName: 'Tactile 3D Push Button',
    category: 'buttons',
    description: '带有底部立体厚度边的按压质感按钮，模拟真实机械按键回弹反馈。',
    tags: ['3D 按压', '拟物', '回弹'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '按键表面', defaultHex: '#F59E0B' },
      { key: 'text', label: '文字颜色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => {
      const shadowEdge = mixHex(colors.primary, '#09090B', 0.35)
      return (
        <div className="relative pt-1">
          <div
            className="rounded-xl px-6 py-2.5 text-xs font-bold"
            style={{
              backgroundColor: colors.primary,
              color: colors.text,
              boxShadow: `0 5px 0 ${shadowEdge}`,
              animation: 'xg-btn-press 2.4s ease-in-out infinite',
            }}
          >
            按下触发动效
          </div>
        </div>
      )
    },
    getHtmlCode: (c) => `<!-- 微拟物按压按钮 -->
<button class="xg-push-btn">按下触发动效</button>

<style>
  .xg-push-btn {
    border: none; border-radius: 14px;
    padding: 12px 24px; cursor: pointer;
    background: ${c.primary}; color: ${c.text};
    font-weight: 700; font-size: 14px;
    box-shadow: 0 5px 0 ${mixHex(c.primary, '#09090B', 0.35)};
    transition: transform 0.1s, box-shadow 0.1s;
  }
  .xg-push-btn:active {
    transform: translateY(4px);
    box-shadow: 0 1px 0 ${mixHex(c.primary, '#09090B', 0.35)};
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function TactilePushButton() {
  return (
    <button
      className="rounded-xl px-6 py-2.5 text-sm font-bold transition-all active:translate-y-1"
      style={{
        backgroundColor: '${c.primary}',
        color: '${c.text}',
        boxShadow: '0 5px 0 ${mixHex(c.primary, '#09090B', 0.35)}',
      }}
    >
      按下触发动效
    </button>
  )
}`,
  },
  {
    id: 'button-morph-submit',
    name: '提交态形变按钮',
    enName: 'Morphing Submit Button',
    category: 'buttons',
    description: '宽按钮平滑收缩为圆形加载态再展开完成，极大减少表单提交时的页面跳动。',
    tags: ['表单提交', '形变', '微交互'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '按钮主色', defaultHex: '#6366F1' },
      { key: 'text', label: '图标文字', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div
        className="flex h-11 items-center justify-center overflow-hidden text-xs font-semibold shadow-md"
        style={{
          backgroundColor: colors.primary,
          color: colors.text,
          animation: 'xg-btn-morph 4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        }}
      >
        <span className="whitespace-nowrap px-4">✓ 提交成功</span>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 提交态形变按钮 -->
<button class="xg-morph-btn">✓ 提交成功</button>

<style>
  .xg-morph-btn {
    height: 44px; border: none;
    background: ${c.primary}; color: ${c.text};
    font-weight: 600; overflow: hidden; white-space: nowrap;
    animation: xgBtnMorph 4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  @keyframes xgBtnMorph {
    0%, 22% { width: 140px; border-radius: 12px; }
    38%, 62% { width: 44px; border-radius: 999px; }
    78%, 100% { width: 140px; border-radius: 12px; }
  }
</style>`,
    getReactCode: (c) => `import React, { useState } from 'react'

export function MorphingSubmitButton() {
  const [loading, setLoading] = useState(false)
  return (
    <button
      onClick={() => setLoading((v) => !v)}
      className="flex h-11 items-center justify-center overflow-hidden font-semibold transition-all duration-300"
      style={{
        width: loading ? 44 : 140,
        borderRadius: loading ? 9999 : 12,
        backgroundColor: '${c.primary}',
        color: '${c.text}',
      }}
    >
      {loading ? '◌' : '提交保存'}
    </button>
  )
}`,
  },
  {
    id: 'button-liquid-fill',
    name: '双层滑动填充按钮',
    enName: 'Sliding Fill Hover Button',
    category: 'buttons',
    description: '线框按钮内部自下而上涌入实心主色背景，搭配细腻字色反相。',
    tags: ['填充', '线框', '交互'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '填充主色', defaultHex: '#F43F5E' },
      { key: 'surface', label: '初始底色', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative flex h-10 w-36 items-center justify-center overflow-hidden rounded-xl border-2 text-xs font-semibold"
        style={{ borderColor: colors.primary, backgroundColor: colors.surface }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: colors.primary,
            animation: 'xg-btn-fill 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        />
        <span className="relative z-10 mix-blend-difference text-white">探索设计档案</span>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 双层滑动填充按钮 -->
<button class="xg-fill-btn"><span>探索设计档案</span></button>

<style>
  .xg-fill-btn {
    position: relative; overflow: hidden;
    padding: 10px 24px; border-radius: 12px;
    border: 2px solid ${c.primary};
    background: ${c.surface}; color: ${c.primary};
    font-weight: 600; cursor: pointer;
    transition: color 0.3s;
  }
  .xg-fill-btn::before {
    content: ""; position: absolute; inset: 0;
    background: ${c.primary}; transform: translateY(100%);
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xg-fill-btn:hover { color: ${getContrastText(c.primary)}; }
  .xg-fill-btn:hover::before { transform: translateY(0); }
  .xg-fill-btn span { position: relative; z-index: 1; }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function SlidingFillButton() {
  return (
    <button
      className="group relative overflow-hidden rounded-xl border-2 px-6 py-2.5 text-sm font-semibold"
      style={{ borderColor: '${c.primary}', backgroundColor: '${c.surface}', color: '${c.primary}' }}
    >
      <span
        className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0"
        style={{ backgroundColor: '${c.primary}' }}
      />
      <span className="relative z-10 transition-colors group-hover:text-white">探索设计档案</span>
    </button>
  )
}`,
  },
  {
    id: 'button-glass-dark-float',
    name: '深灰悬浮玻璃导航栏',
    enName: 'Dark Floating Glass Nav',
    category: 'buttons',
    description: '低透明度深灰填充（54%）搭配 22px 背景模糊、1px 边缘高光与高对比浅色图标，清晰建立空间前后层级。',
    tags: ['玻璃拟态', '悬浮导航', '深色玻璃'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '激活光斑', defaultHex: '#10B981' },
      { key: 'surface', label: '深灰玻璃底', defaultHex: '#18181B' },
      { key: 'icon', label: '浅色图标', defaultHex: '#F4F4F5' },
    ],
    renderPreview: (colors) => (
      <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-3">
        <div
          className="absolute -left-4 top-2 h-16 w-16 rounded-full blur-xl"
          style={{
            backgroundColor: hexToRgba(colors.primary, 0.72),
            animation: 'xg-glass-orb-a 5.2s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -bottom-3 right-2 h-16 w-16 rounded-full blur-xl"
          style={{
            backgroundColor: hexToRgba('#38BDF8', 0.55),
            animation: 'xg-glass-orb-b 6s ease-in-out infinite',
          }}
        />
        <nav
          className="relative z-10 flex items-center gap-2 rounded-2xl p-1.5 shadow-2xl"
          style={{
            backgroundColor: hexToRgba(colors.surface, 0.54),
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 14px 32px rgba(0, 0, 0, 0.42)',
          }}
        >
          <div
            className="pointer-events-none absolute left-1.5 top-1.5 h-9 w-9 rounded-xl"
            style={{
              backgroundColor: hexToRgba(colors.primary, 0.26),
              border: `1px solid ${hexToRgba(colors.primary, 0.55)}`,
              boxShadow: `0 0 14px ${hexToRgba(colors.primary, 0.35)}`,
              animation: 'xg-glass-tab-glow 4.5s cubic-bezier(0.22, 1, 0.36, 1) infinite',
            }}
          />
          {['⌂', '✦', '◎', '⚙'].map((glyph, idx) => (
            <span
              key={idx}
              className="relative z-10 flex h-9 w-9 items-center justify-center rounded-xl text-sm font-medium"
              style={{ color: colors.icon }}
            >
              {glyph}
            </span>
          ))}
        </nav>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 深灰悬浮玻璃导航栏 (54% 深灰玻璃 + blur 22px + 1px 边缘高光) -->
<div class="xg-glass-stage">
  <div class="xg-orb xg-orb-1"></div>
  <nav class="xg-dark-glass-nav">
    <button class="active">⌂</button>
    <button>✦</button>
    <button>◎</button>
    <button>⚙</button>
  </nav>
</div>

<style>
  .xg-glass-stage {
    position: relative; overflow: hidden;
    padding: 28px; border-radius: 20px; background: #09090B;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .xg-orb {
    position: absolute; width: 96px; height: 96px; border-radius: 50%;
    background: ${hexToRgba(c.primary, 0.72)}; filter: blur(26px);
    animation: xgOrbDrift 5s ease-in-out infinite;
  }
  .xg-dark-glass-nav {
    position: relative; z-index: 1;
    display: flex; gap: 8px; padding: 6px; border-radius: 18px;
    background: ${hexToRgba(c.surface, 0.54)};
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 16px 36px rgba(0, 0, 0, 0.45);
  }
  .xg-dark-glass-nav button {
    width: 38px; height: 38px; border: none; border-radius: 12px;
    background: transparent; color: ${c.icon}; font-size: 16px; cursor: pointer;
    transition: background 0.2s, transform 0.2s;
  }
  .xg-dark-glass-nav button.active,
  .xg-dark-glass-nav button:hover {
    background: ${hexToRgba(c.primary, 0.26)};
    box-shadow: inset 0 0 0 1px ${hexToRgba(c.primary, 0.55)};
    transform: translateY(-1px);
  }
  @keyframes xgOrbDrift { 0%, 100% { transform: translate(-20px, 0); } 50% { transform: translate(26px, -8px); } }
</style>`,
    getReactCode: (c) => `import React, { useState } from 'react'

export function DarkFloatingGlassNav() {
  const [active, setActive] = useState(0)
  const items = ['⌂', '✦', '◎', '⚙']
  return (
    <div className="relative inline-flex items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-7">
      <div className="absolute -left-4 h-24 w-24 rounded-full blur-2xl" style={{ backgroundColor: '${hexToRgba(c.primary, 0.7)}' }} />
      <nav
        className="relative z-10 flex gap-2 rounded-2xl p-1.5 backdrop-blur-[22px]"
        style={{
          backgroundColor: '${hexToRgba(c.surface, 0.54)}',
          border: '1px solid rgba(255,255,255,0.16)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
        }}
      >
        {items.map((glyph, i) => (
          <button
            key={glyph}
            onClick={() => setActive(i)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-sm transition"
            style={{
              color: '${c.icon}',
              backgroundColor: active === i ? '${hexToRgba(c.primary, 0.26)}' : 'transparent',
            }}
          >
            {glyph}
          </button>
        ))}
      </nav>
    </div>
  )
}`,
  },
  {
    id: 'button-glass-capsule-expand',
    name: '胶囊展宽重排玻璃导航',
    enName: 'Expanding Glass Capsule Nav',
    category: 'buttons',
    description: '选中态胶囊平滑展宽露出文字标签，并自然带动相邻图标间距重排，呈现弹性流体空间感。',
    tags: ['玻璃拟态', '胶囊展宽', '弹性重排'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '展宽胶囊色', defaultHex: '#6366F1' },
      { key: 'surface', label: '底座玻璃', defaultHex: '#18181B' },
      { key: 'text', label: '高光文字', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-3">
        <div
          className="absolute inset-x-8 top-3 h-14 rounded-full blur-2xl"
          style={{
            background: `linear-gradient(90deg, ${hexToRgba(colors.primary, 0.75)}, ${hexToRgba('#EC4899', 0.55)})`,
            animation: 'xg-glass-orb-a 5s ease-in-out infinite',
          }}
        />
        <div
          className="relative z-10 flex items-center gap-1.5 rounded-full p-1.5 shadow-xl"
          style={{
            backgroundColor: hexToRgba(colors.surface, 0.54),
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          }}
        >
          <div
            className="flex h-8 items-center justify-center gap-1.5 overflow-hidden rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap"
            style={{
              backgroundColor: hexToRgba(colors.primary, 0.78),
              color: colors.text,
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.32)',
              animation: 'xg-glass-pill-expand 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
            }}
          >
            <span>✦</span>
            <span style={{ animation: 'xg-glass-pill-label 3.6s ease-in-out infinite' }}>探索发现</span>
          </div>
          {['◈', '★'].map((ic) => (
            <span
              key={ic}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs"
              style={{
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: hexToRgba(colors.text, 0.8),
              }}
            >
              {ic}
            </span>
          ))}
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 胶囊展宽重排玻璃导航 -->
<div class="xg-capsule-bg">
  <nav class="xg-capsule-glass" id="xgCapNav">
    <button class="active" data-label="探索">✦<span>探索</span></button>
    <button data-label="灵感">◈<span>灵感</span></button>
    <button data-label="收藏">★<span>收藏</span></button>
  </nav>
</div>

<style>
  .xg-capsule-bg {
    padding: 28px; border-radius: 20px; background: #09090B;
    background-image: radial-gradient(circle at 30% 30%, ${hexToRgba(c.primary, 0.5)}, transparent 60%);
    display: inline-flex;
  }
  .xg-capsule-glass {
    display: flex; gap: 6px; padding: 6px; border-radius: 999px;
    background: ${hexToRgba(c.surface, 0.54)};
    backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
  }
  .xg-capsule-glass button {
    display: inline-flex; align-items: center; gap: 0; height: 34px; padding: 0 11px;
    border: none; border-radius: 999px; cursor: pointer;
    background: rgba(255, 255, 255, 0.06); color: ${c.text};
    font-size: 12px; font-weight: 600; transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xg-capsule-glass button span { max-width: 0; overflow: hidden; opacity: 0; transition: all 0.32s ease; }
  .xg-capsule-glass button.active {
    gap: 6px; padding: 0 14px;
    background: ${hexToRgba(c.primary, 0.78)};
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
  }
  .xg-capsule-glass button.active span { max-width: 48px; opacity: 1; }
</style>
<script>
  document.querySelectorAll('#xgCapNav button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#xgCapNav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
</script>`,
    getReactCode: (c) => `import React, { useState } from 'react'

const TABS = [
  { icon: '✦', label: '探索' },
  { icon: '◈', label: '灵感' },
  { icon: '★', label: '收藏' },
]

export function ExpandingGlassCapsuleNav() {
  const [active, setActive] = useState(0)
  return (
    <nav
      className="inline-flex items-center gap-1.5 rounded-full p-1.5 backdrop-blur-[22px]"
      style={{
        backgroundColor: '${hexToRgba(c.surface, 0.54)}',
        border: '1px solid rgba(255,255,255,0.16)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
      }}
    >
      {TABS.map((t, i) => {
        const isActive = active === i
        return (
          <button
            key={t.label}
            onClick={() => setActive(i)}
            className="flex h-8 items-center rounded-full text-xs font-semibold transition-all duration-300"
            style={{
              paddingInline: isActive ? 14 : 10,
              gap: isActive ? 6 : 0,
              backgroundColor: isActive ? '${hexToRgba(c.primary, 0.78)}' : 'rgba(255,255,255,0.06)',
              color: '${c.text}',
            }}
          >
            <span>{t.icon}</span>
            <span className={\`overflow-hidden transition-all duration-300 \${isActive ? 'max-w-12 opacity-100' : 'max-w-0 opacity-0'}\`}>
              {t.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}`,
  },
  {
    id: 'button-glass-54-frost',
    name: '54% 精细磨砂透光按钮',
    enName: '54% Frost Specular Button',
    category: 'buttons',
    description: '将玻璃填充不透明度从 80% 调优至 54%，保留 22px 背景模糊与 1px 边缘高光，让底层彩色光影自然透出。',
    tags: ['玻璃拟态', '54%透光', '边缘高光'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '底层主光', defaultHex: '#FB7185' },
      { key: 'secondary', label: '底层辅光', defaultHex: '#38BDF8' },
      { key: 'glass', label: '玻璃基色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-3">
        <div
          className="absolute left-6 top-2 h-16 w-16 rounded-full blur-xl"
          style={{
            backgroundColor: colors.primary,
            animation: 'xg-glass-orb-a 4.4s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-2 right-6 h-16 w-16 rounded-full blur-xl"
          style={{
            backgroundColor: colors.secondary,
            animation: 'xg-glass-orb-b 4.8s ease-in-out infinite',
          }}
        />
        <button
          type="button"
          className="relative z-10 flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-semibold text-white"
          style={{
            backgroundColor: hexToRgba(colors.glass, 0.54),
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1px solid rgba(255, 255, 255, 0.24)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.34), 0 12px 28px rgba(0, 0, 0, 0.35)',
          }}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.primary }} />
          <span>54% 透光玻璃</span>
          <span className="rounded-md bg-white/15 px-1.5 py-0.5 font-mono text-[9px]">22px</span>
        </button>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 54% 精细磨砂透光按钮 -->
<div class="xg-frost-stage">
  <span class="xg-frost-orb a"></span>
  <span class="xg-frost-orb b"></span>
  <button class="xg-frost-btn">54% 透光玻璃 · blur(22px)</button>
</div>

<style>
  .xg-frost-stage {
    position: relative; overflow: hidden;
    padding: 30px; border-radius: 20px; background: #09090B;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .xg-frost-orb {
    position: absolute; width: 72px; height: 72px; border-radius: 50%; filter: blur(22px);
    animation: xgFrostOrb 4.6s ease-in-out infinite;
  }
  .xg-frost-orb.a { left: 26px; top: 10px; background: ${c.primary}; }
  .xg-frost-orb.b { right: 26px; bottom: 10px; background: ${c.secondary}; animation-direction: reverse; }
  .xg-frost-btn {
    position: relative; z-index: 1;
    padding: 12px 22px; border-radius: 16px; cursor: pointer;
    color: #FFFFFF; font-weight: 600; font-size: 13px;
    background: ${hexToRgba(c.glass, 0.54)};
    backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
    border: 1px solid rgba(255, 255, 255, 0.24);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 12px 28px rgba(0, 0, 0, 0.35);
    transition: transform 0.2s, border-color 0.2s;
  }
  .xg-frost-btn:hover { transform: translateY(-2px); border-color: rgba(255, 255, 255, 0.42); }
  @keyframes xgFrostOrb { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(18px, -10px); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function FrostSpecularButton() {
  return (
    <div className="relative inline-flex items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 p-7">
      <span className="absolute left-6 top-2 h-16 w-16 rounded-full blur-xl" style={{ backgroundColor: '${c.primary}' }} />
      <span className="absolute bottom-2 right-6 h-16 w-16 rounded-full blur-xl" style={{ backgroundColor: '${c.secondary}' }} />
      <button
        className="relative z-10 rounded-2xl px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-[22px] transition-transform hover:-translate-y-0.5"
        style={{
          backgroundColor: '${hexToRgba(c.glass, 0.54)}',
          border: '1px solid rgba(255,255,255,0.24)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.34)',
        }}
      >
        54% 透光玻璃 · blur(22px)
      </button>
    </div>
  )
}`,
  },
  {
    id: 'button-glass-color-bleed',
    name: '透色护字玻璃动作条',
    enName: 'Color-Bleed Glass Action Bar',
    category: 'buttons',
    description: '深色设计中让背景色彩渗透半透明底栏并叠加局部暗色护字渐变，展开的操作菜单延续同一玻璃材质。',
    tags: ['玻璃拟态', '透色护字', '延续菜单'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '透色背景光', defaultHex: '#EC4899' },
      { key: 'accent', label: '高亮动作色', defaultHex: '#10B981' },
      { key: 'surface', label: '玻璃面板', defaultHex: '#121216' },
    ],
    renderPreview: (colors) => (
      <div className="relative flex h-32 w-56 flex-col justify-end overflow-hidden rounded-2xl p-2.5">
        {/* 透色艺术背景 */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 22% 20%, ${colors.primary}, transparent 62%), radial-gradient(circle at 82% 35%, ${colors.accent}, #09090B 72%)`,
          }}
        />
        {/* 局部暗色护字渐变 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        {/* 延续玻璃材质的展开菜单 */}
        <div
          className="relative z-10 mb-1.5 ml-auto flex w-28 flex-col gap-1 rounded-xl p-1.5 text-[10px] text-white"
          style={{
            backgroundColor: hexToRgba(colors.surface, 0.56),
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            animation: 'xg-glass-menu-pop 4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <div className="flex items-center justify-between rounded-md bg-white/10 px-2 py-0.5">
            <span>复制配色</span>
            <span style={{ color: colors.accent }}>⌘C</span>
          </div>
          <div className="px-2 py-0.5 text-white/75">导出 React</div>
        </div>

        {/* 底部透色玻璃动作条 */}
        <div
          className="relative z-10 flex items-center justify-between rounded-xl px-2.5 py-1.5 text-[10px] text-white"
          style={{
            backgroundColor: hexToRgba(colors.surface, 0.54),
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          }}
        >
          <span className="font-medium">Color Bleed Bar</span>
          <span
            className="rounded-lg px-2 py-0.5 font-semibold text-zinc-950"
            style={{ backgroundColor: colors.accent }}
          >
            菜单 ▾
          </span>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 透色护字玻璃动作条 + 延续材质菜单 -->
<div class="xg-bleed-card">
  <div class="xg-bleed-scrim"></div>
  <div class="xg-bleed-menu">
    <button class="active">复制配色</button>
    <button>导出 React</button>
  </div>
  <div class="xg-bleed-bar">
    <span>Color Bleed Bar</span>
    <button class="xg-bleed-trigger">菜单 ▾</button>
  </div>
</div>

<style>
  .xg-bleed-card {
    position: relative; width: 260px; height: 150px; padding: 12px; box-sizing: border-box;
    border-radius: 18px; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end;
    background: radial-gradient(circle at 20% 20%, ${c.primary}, transparent 60%),
                radial-gradient(circle at 85% 30%, ${c.accent}, #09090B 72%);
    font-family: system-ui, sans-serif; color: #fff;
  }
  .xg-bleed-scrim {
    position: absolute; inset: auto 0 0 0; height: 90px;
    background: linear-gradient(to top, rgba(0,0,0,0.72), transparent);
  }
  .xg-bleed-menu, .xg-bleed-bar {
    position: relative; z-index: 1;
    background: ${hexToRgba(c.surface, 0.54)};
    backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
    border: 1px solid rgba(255,255,255,0.16);
  }
  .xg-bleed-menu {
    width: 120px; margin: 0 0 6px auto; padding: 6px; border-radius: 12px;
    display: flex; flex-direction: column; gap: 4px;
    animation: xgMenuPop 4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-bleed-menu button {
    border: none; background: transparent; color: rgba(255,255,255,0.8);
    text-align: left; padding: 5px 8px; border-radius: 7px; font-size: 11px;
  }
  .xg-bleed-menu button.active { background: rgba(255,255,255,0.12); color: #fff; }
  .xg-bleed-bar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 8px 10px; border-radius: 14px; font-size: 12px;
  }
  .xg-bleed-trigger {
    border: none; border-radius: 8px; padding: 4px 10px;
    background: ${c.accent}; color: #09090B; font-weight: 700; font-size: 11px;
  }
  @keyframes xgMenuPop { 0%, 16%, 100% { opacity: 0; transform: translateY(8px); } 30%, 78% { opacity: 1; transform: translateY(0); } }
</style>`,
    getReactCode: (c) => `import React, { useState } from 'react'

export function ColorBleedGlassBar() {
  const [open, setOpen] = useState(true)
  return (
    <div
      className="relative flex h-40 w-64 flex-col justify-end overflow-hidden rounded-2xl p-3 text-white"
      style={{
        background: 'radial-gradient(circle at 20% 20%, ${c.primary}, transparent 60%), radial-gradient(circle at 85% 30%, ${c.accent}, #09090B 72%)',
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent" />
      {open && (
        <div
          className="relative z-10 mb-1.5 ml-auto w-32 rounded-xl p-1.5 text-xs backdrop-blur-[22px]"
          style={{ backgroundColor: '${hexToRgba(c.surface, 0.54)}', border: '1px solid rgba(255,255,255,0.16)' }}
        >
          <div className="rounded-lg bg-white/10 px-2.5 py-1">复制配色</div>
          <div className="px-2.5 py-1 text-white/75">导出 React</div>
        </div>
      )}
      <div
        className="relative z-10 flex items-center justify-between rounded-xl px-3 py-2 text-xs backdrop-blur-[22px]"
        style={{ backgroundColor: '${hexToRgba(c.surface, 0.54)}', border: '1px solid rgba(255,255,255,0.16)' }}
      >
        <span>Color Bleed Bar</span>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg px-2.5 py-1 text-[11px] font-bold text-zinc-950"
          style={{ backgroundColor: '${c.accent}' }}
        >
          菜单 ▾
        </button>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'button-glass-light-solid-cta',
    name: '浅玻叠层与实色主按钮',
    enName: 'Light Glass + Solid CTA',
    category: 'buttons',
    description: '低饱和度弥散浅底搭配扇形叠放样片建立纵深，浅色玻璃说明条内刻意保留高对比实色主按钮。',
    tags: ['浅色玻璃', '扇形叠卡', '实色主按钮'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '实色主按钮', defaultHex: '#18181B' },
      { key: 'tintA', label: '弥散暖色', defaultHex: '#FDA4AF' },
      { key: 'tintB', label: '弥散冷色', defaultHex: '#93C5FD' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative flex h-32 w-56 flex-col justify-end overflow-hidden rounded-2xl border border-zinc-200/80 p-2.5"
        style={{
          background: `radial-gradient(circle at 20% 25%, ${hexToRgba(colors.tintA, 0.42)}, transparent 55%), radial-gradient(circle at 80% 20%, ${hexToRgba(colors.tintB, 0.45)}, #F8FAFC 70%)`,
        }}
      >
        {/* 扇形叠放样片 */}
        <div className="relative mx-auto mb-1 flex h-12 w-36 items-center justify-center">
          <div
            className="absolute h-14 w-11 rounded-lg border border-white/80 shadow-xs"
            style={{
              background: `linear-gradient(135deg, ${colors.tintA}, #FDE68A)`,
              transformOrigin: 'bottom center',
              animation: 'xg-glass-fan-left 3.6s ease-in-out infinite',
              left: '14px',
            }}
          />
          <div
            className="absolute h-14 w-11 rounded-lg border border-white/80 shadow-xs"
            style={{
              background: `linear-gradient(135deg, ${colors.tintB}, #C4B5FD)`,
              transformOrigin: 'bottom center',
              animation: 'xg-glass-fan-right 3.6s ease-in-out infinite',
              right: '14px',
            }}
          />
          <div
            className="relative z-10 h-15 w-12 rounded-lg border border-white shadow-md"
            style={{
              background: `linear-gradient(155deg, ${colors.tintA}, ${colors.tintB})`,
            }}
          />
        </div>

        {/* 浅色玻璃说明条 + 高对比实色主按钮 */}
        <div
          className="relative z-20 flex items-center justify-between rounded-xl px-2.5 py-2 shadow-sm"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.62)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid rgba(255, 255, 255, 0.85)',
          }}
        >
          <div>
            <div className="text-[10px] font-bold text-zinc-900">Olive Hour</div>
            <div className="text-[8px] text-zinc-500">浅色玻璃 · 实色焦点</div>
          </div>
          <button
            type="button"
            className="rounded-full px-3 py-1 text-[10px] font-semibold shadow-sm"
            style={{
              backgroundColor: colors.primary,
              color: getContrastText(colors.primary),
            }}
          >
            播放 ▶
          </button>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 浅玻叠层与实色主按钮 -->
<div class="xg-light-glass-card">
  <div class="xg-fan-cards">
    <span class="c1"></span>
    <span class="c2"></span>
    <span class="c3"></span>
  </div>
  <div class="xg-light-glass-bar">
    <div>
      <strong>Olive Hour</strong>
      <small>浅色玻璃保留实色主操作</small>
    </div>
    <button>播放 ▶</button>
  </div>
</div>

<style>
  .xg-light-glass-card {
    position: relative; width: 260px; height: 156px; padding: 12px; box-sizing: border-box;
    border-radius: 20px; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end;
    background: radial-gradient(circle at 20% 25%, ${hexToRgba(c.tintA, 0.45)}, transparent 55%),
                radial-gradient(circle at 80% 20%, ${hexToRgba(c.tintB, 0.45)}, #F8FAFC 70%);
    font-family: system-ui, sans-serif; border: 1px solid #e4e4e7;
  }
  .xg-fan-cards { position: relative; height: 64px; display: flex; justify-content: center; }
  .xg-fan-cards span {
    position: absolute; width: 50px; height: 66px; border-radius: 10px;
    border: 1.5px solid rgba(255,255,255,0.9); box-shadow: 0 8px 18px rgba(0,0,0,0.08);
  }
  .xg-fan-cards .c1 { background: ${c.tintA}; transform: translateX(-28px) rotate(-10deg); }
  .xg-fan-cards .c2 { background: ${c.tintB}; transform: translateX(28px) rotate(10deg); }
  .xg-fan-cards .c3 { background: linear-gradient(145deg, ${c.tintA}, ${c.tintB}); z-index: 1; }
  .xg-light-glass-bar {
    position: relative; z-index: 2;
    display: flex; align-items: center; justify-content: space-between;
    padding: 9px 12px; border-radius: 14px;
    background: rgba(255, 255, 255, 0.62);
    backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.85);
  }
  .xg-light-glass-bar strong { display: block; font-size: 12px; color: #18181b; }
  .xg-light-glass-bar small { font-size: 10px; color: #71717a; }
  .xg-light-glass-bar button {
    border: none; border-radius: 999px; padding: 6px 12px; cursor: pointer;
    background: ${c.primary}; color: ${getContrastText(c.primary)}; font-size: 11px; font-weight: 600;
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function LightGlassSolidCtaCard() {
  return (
    <div
      className="flex h-40 w-64 flex-col justify-end overflow-hidden rounded-2xl border border-zinc-200 p-3"
      style={{
        background: 'radial-gradient(circle at 20% 25%, ${hexToRgba(c.tintA, 0.45)}, transparent 55%), radial-gradient(circle at 80% 20%, ${hexToRgba(c.tintB, 0.45)}, #F8FAFC 70%)',
      }}
    >
      <div
        className="flex items-center justify-between rounded-xl px-3 py-2 backdrop-blur-lg"
        style={{ backgroundColor: 'rgba(255,255,255,0.62)', border: '1px solid rgba(255,255,255,0.85)' }}
      >
        <div>
          <div className="text-xs font-bold text-zinc-900">Olive Hour</div>
          <div className="text-[10px] text-zinc-500">浅色玻璃 · 实色焦点</div>
        </div>
        <button
          className="rounded-full px-3 py-1 text-[11px] font-semibold"
          style={{ backgroundColor: '${c.primary}', color: '${getContrastText(c.primary)}' }}
        >
          播放 ▶
        </button>
      </div>
    </div>
  )
}`,
  },
]
