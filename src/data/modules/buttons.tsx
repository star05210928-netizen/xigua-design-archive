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
]
