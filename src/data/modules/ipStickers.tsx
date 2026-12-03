import type { ArchiveItem } from '../../types/archive'
import { mixHex } from '../../utils/color'

/**
 * IP 表情模块（当前内置原创可调色“小西瓜”矢量动态表情）
 * 后续当你提供自己的专属 IP 形象/参考图后，只需替换对应表情的 SVG 主体即可保留全部实时调色与导出能力。
 */
export const ipStickerItems: ArchiveItem[] = [
  {
    id: 'ip-xigua-wave',
    name: '小西瓜 · 开心招手',
    enName: 'Xigua Mascot Wave',
    category: 'ip-stickers',
    description: '原创“小西瓜”切片角色招手问候动态贴纸（支持随时替换为你的专属 IP 形象）。',
    tags: ['IP 表情', '招手', 'SVG 动效'],
    previewBg: 'light',
    colorSlots: [
      { key: 'flesh', label: '果肉主色', defaultHex: '#FB7185' },
      { key: 'rind', label: '瓜皮绿边', defaultHex: '#10B981' },
      { key: 'stroke', label: '描边墨色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <svg viewBox="0 0 120 120" className="h-28 w-28">
        <g style={{ animation: 'xg-ip-bob 2.2s ease-in-out infinite' }}>
          {/* 招手小手臂 */}
          <g style={{ transformOrigin: '92px 66px', animation: 'xg-ip-wave 1.5s ease-in-out infinite' }}>
            <path
              d="M88 66c8-8 16-14 18-20"
              fill="none"
              stroke={colors.stroke}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="107" cy="44" r="5.5" fill={colors.flesh} stroke={colors.stroke} strokeWidth="2.8" />
          </g>
          {/* 西瓜外皮 */}
          <path
            d="M20 56a40 40 0 0 0 80 0Z"
            fill={colors.rind}
            stroke={colors.stroke}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* 西瓜果肉 */}
          <path
            d="M26 56a34 34 0 0 0 68 0Z"
            fill={colors.flesh}
            stroke={colors.stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* 眉眼与腮红 */}
          <g style={{ transformOrigin: '60px 68px', animation: 'xg-ip-blink 3.4s ease-in-out infinite' }}>
            <circle cx="48" cy="68" r="3.2" fill={colors.stroke} />
            <circle cx="72" cy="68" r="3.2" fill={colors.stroke} />
          </g>
          <ellipse cx="40" cy="73" rx="4.2" ry="2.4" fill={mixHex(colors.flesh, '#F43F5E', 0.45)} />
          <ellipse cx="80" cy="73" rx="4.2" ry="2.4" fill={mixHex(colors.flesh, '#F43F5E', 0.45)} />
          <path d="M54 73q6 6 12 0" fill="none" stroke={colors.stroke} strokeWidth="2.8" strokeLinecap="round" />
          {/* 瓜籽 */}
          <ellipse cx="38" cy="63" rx="1.6" ry="2.6" fill={colors.stroke} />
          <ellipse cx="82" cy="63" rx="1.6" ry="2.6" fill={colors.stroke} />
        </g>
      </svg>
    ),
    getHtmlCode: (c) => `<!-- 小西瓜 · 开心招手动态表情 -->
<svg viewBox="0 0 120 120" width="120" height="120">
  <g class="xg-mascot-bob">
    <g class="xg-mascot-arm">
      <path d="M88 66c8-8 16-14 18-20" fill="none" stroke="${c.stroke}" stroke-width="4.5" stroke-linecap="round" />
      <circle cx="107" cy="44" r="5.5" fill="${c.flesh}" stroke="${c.stroke}" stroke-width="2.8" />
    </g>
    <path d="M20 56a40 40 0 0 0 80 0Z" fill="${c.rind}" stroke="${c.stroke}" stroke-width="3.5" stroke-linejoin="round" />
    <path d="M26 56a34 34 0 0 0 68 0Z" fill="${c.flesh}" stroke="${c.stroke}" stroke-width="2.8" stroke-linejoin="round" />
    <circle cx="48" cy="68" r="3.2" fill="${c.stroke}" />
    <circle cx="72" cy="68" r="3.2" fill="${c.stroke}" />
    <path d="M54 73q6 6 12 0" fill="none" stroke="${c.stroke}" stroke-width="2.8" stroke-linecap="round" />
  </g>
</svg>

<style>
  .xg-mascot-bob { animation: xgBob 2.2s ease-in-out infinite; }
  .xg-mascot-arm { transform-origin: 92px 66px; animation: xgWave 1.5s ease-in-out infinite; }
  @keyframes xgBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes xgWave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-22deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function XiguaWaveSticker() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 animate-bounce" style={{ animationDuration: '2.2s' }}>
      <path d="M88 66c8-8 16-14 18-20" fill="none" stroke="${c.stroke}" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="107" cy="44" r="5.5" fill="${c.flesh}" stroke="${c.stroke}" strokeWidth="2.8" />
      <path d="M20 56a40 40 0 0 0 80 0Z" fill="${c.rind}" stroke="${c.stroke}" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M26 56a34 34 0 0 0 68 0Z" fill="${c.flesh}" stroke="${c.stroke}" strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="48" cy="68" r="3.2" fill="${c.stroke}" />
      <circle cx="72" cy="68" r="3.2" fill="${c.stroke}" />
      <path d="M54 73q6 6 12 0" fill="none" stroke="${c.stroke}" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}`,
  },
  {
    id: 'ip-xigua-think',
    name: '小西瓜 · 灵感思考',
    enName: 'Xigua Thinking Bubble',
    category: 'ip-stickers',
    description: '托腮思考并冒出悬浮灵感泡泡，适合 AI 正在生成、加载等待或空状态提示。',
    tags: ['IP 表情', '思考', 'AI 状态'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'flesh', label: '角色主色', defaultHex: '#FB7185' },
      { key: 'rind', label: '瓜皮绿边', defaultHex: '#10B981' },
      { key: 'bubble', label: '气泡主色', defaultHex: '#FBBF24' },
    ],
    renderPreview: (colors) => (
      <svg viewBox="0 0 120 120" className="h-28 w-28">
        <g style={{ animation: 'xg-float 2.8s ease-in-out infinite' }}>
          <path d="M18 62a38 38 0 0 0 76 0Z" fill={colors.rind} stroke="#18181B" strokeWidth="3.4" strokeLinejoin="round" />
          <path d="M24 62a32 32 0 0 0 64 0Z" fill={colors.flesh} stroke="#18181B" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="41" y1="73" x2="48" y2="73" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="66" cy="73" r="3" fill="#18181B" />
          <circle cx="57" cy="82" r="2.6" fill="#18181B" />
        </g>
        {/* 思考气泡 */}
        <circle cx="88" cy="48" r="4" fill={colors.bubble} stroke="#18181B" strokeWidth="2" style={{ animation: 'xg-ip-think-dot 1.8s ease-in-out infinite' }} />
        <circle cx="98" cy="36" r="6" fill={colors.bubble} stroke="#18181B" strokeWidth="2.2" style={{ animation: 'xg-ip-think-dot 1.8s ease-in-out 0.25s infinite' }} />
        <g style={{ animation: 'xg-ip-think-dot 1.8s ease-in-out 0.45s infinite' }}>
          <rect x="82" y="10" width="28" height="18" rx="9" fill={colors.bubble} stroke="#18181B" strokeWidth="2.2" />
          <text x="96" y="23" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#18181B">?</text>
        </g>
      </svg>
    ),
    getHtmlCode: (c) => `<!-- 小西瓜 · 灵感思考 -->
<svg viewBox="0 0 120 120" width="120" height="120">
  <path d="M18 62a38 38 0 0 0 76 0Z" fill="${c.rind}" stroke="#18181B" stroke-width="3.4" />
  <path d="M24 62a32 32 0 0 0 64 0Z" fill="${c.flesh}" stroke="#18181B" stroke-width="2.6" />
  <circle cx="88" cy="48" r="4" fill="${c.bubble}" stroke="#18181B" stroke-width="2" class="xg-think" />
  <rect x="82" y="12" width="28" height="18" rx="9" fill="${c.bubble}" stroke="#18181B" stroke-width="2.2" class="xg-think" />
</svg>
<style>
  .xg-think { animation: xgThink 1.8s ease-in-out infinite; }
  @keyframes xgThink { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function XiguaThinkSticker() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28">
      <path d="M18 62a38 38 0 0 0 76 0Z" fill="${c.rind}" stroke="#18181B" strokeWidth="3.4" />
      <path d="M24 62a32 32 0 0 0 64 0Z" fill="${c.flesh}" stroke="#18181B" strokeWidth="2.6" />
      <rect x="82" y="12" width="28" height="18" rx="9" fill="${c.bubble}" stroke="#18181B" strokeWidth="2.2" className="animate-pulse" />
    </svg>
  )
}`,
  },
  {
    id: 'ip-xigua-spin',
    name: '小西瓜 · 转圈加载中',
    enName: 'Xigua Spin Loader',
    category: 'ip-stickers',
    description: '整只圆滚滚小西瓜自带星环轨道旋转，替代枯燥菊花图。',
    tags: ['IP 表情', '加载', '趣味'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'rind', label: '瓜皮深绿', defaultHex: '#10B981' },
      { key: 'flesh', label: '果肉亮色', defaultHex: '#FB7185' },
      { key: 'ring', label: '轨道高光', defaultHex: '#38BDF8' },
    ],
    renderPreview: (colors) => (
      <svg viewBox="0 0 120 120" className="h-28 w-28">
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke={colors.ring}
          strokeWidth="3"
          strokeDasharray="65 30 14 30"
          strokeLinecap="round"
          style={{ transformOrigin: '60px 60px', animation: 'xg-spin-slow 2.4s linear infinite' }}
        />
        <g style={{ transformOrigin: '60px 60px', animation: 'xg-spin-reverse 4s linear infinite' }}>
          <circle cx="60" cy="60" r="30" fill={colors.rind} stroke="#18181B" strokeWidth="3.2" />
          <circle cx="60" cy="60" r="23" fill={colors.flesh} />
          <circle cx="52" cy="57" r="2.8" fill="#18181B" />
          <circle cx="68" cy="57" r="2.8" fill="#18181B" />
          <path d="M55 65q5 4 10 0" fill="none" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    ),
    getHtmlCode: (c) => `<!-- 小西瓜 · 转圈加载中 -->
<svg viewBox="0 0 120 120" width="120" height="120">
  <circle cx="60" cy="60" r="46" fill="none" stroke="${c.ring}" stroke-width="3" stroke-dasharray="65 30" stroke-linecap="round" class="xg-ring" />
  <circle cx="60" cy="60" r="30" fill="${c.rind}" stroke="#18181B" stroke-width="3.2" />
  <circle cx="60" cy="60" r="23" fill="${c.flesh}" />
</svg>
<style>
  .xg-ring { transform-origin: 60px 60px; animation: xgSpin 2.4s linear infinite; }
  @keyframes xgSpin { to { transform: rotate(360deg); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function XiguaSpinLoader() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28">
      <circle cx="60" cy="60" r="46" fill="none" stroke="${c.ring}" strokeWidth="3" strokeDasharray="65 30" className="origin-center animate-spin" />
      <circle cx="60" cy="60" r="30" fill="${c.rind}" stroke="#18181B" strokeWidth="3.2" />
      <circle cx="60" cy="60" r="23" fill="${c.flesh}" />
    </svg>
  )
}`,
  },
  {
    id: 'ip-xigua-celebrate',
    name: '小西瓜 · 惊喜撒花',
    enName: 'Xigua Celebrate Sticker',
    category: 'ip-stickers',
    description: '支付成功、任务达成或发布完成时的开心蹦跳撒花表情贴纸。',
    tags: ['IP 表情', '庆祝', '成功态'],
    previewBg: 'light',
    colorSlots: [
      { key: 'flesh', label: '果肉暖粉', defaultHex: '#F43F5E' },
      { key: 'rind', label: '瓜皮嫩绿', defaultHex: '#10B981' },
      { key: 'confetti', label: '彩带星光', defaultHex: '#F59E0B' },
    ],
    renderPreview: (colors) => (
      <svg viewBox="0 0 120 120" className="h-28 w-28">
        {/* 撒花纸屑 */}
        <circle cx="28" cy="34" r="3.5" fill={colors.confetti} style={{ animation: 'xg-ip-confetti 1.8s ease-out infinite' }} />
        <rect x="86" y="28" width="6" height="6" rx="1.5" fill={colors.rind} style={{ animation: 'xg-ip-confetti 1.8s ease-out 0.35s infinite' }} />
        <circle cx="60" cy="22" r="3" fill={colors.flesh} style={{ animation: 'xg-ip-confetti 1.8s ease-out 0.7s infinite' }} />
        <g style={{ animation: 'xg-ip-bob 1.4s ease-in-out infinite' }}>
          <path d="M22 60a38 38 0 0 0 76 0Z" fill={colors.rind} stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M28 60a32 32 0 0 0 64 0Z" fill={colors.flesh} stroke="#18181B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M44 71q4-5 8 0" fill="none" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M68 71q4-5 8 0" fill="none" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M52 76q8 9 16 0Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
        </g>
      </svg>
    ),
    getHtmlCode: (c) => `<!-- 小西瓜 · 惊喜撒花 -->
<svg viewBox="0 0 120 120" width="120" height="120">
  <circle cx="28" cy="34" r="3.5" fill="${c.confetti}" class="xg-confetti" />
  <g class="xg-celebrate-bob">
    <path d="M22 60a38 38 0 0 0 76 0Z" fill="${c.rind}" stroke="#18181B" stroke-width="3.5" />
    <path d="M28 60a32 32 0 0 0 64 0Z" fill="${c.flesh}" stroke="#18181B" stroke-width="2.6" />
    <path d="M52 76q8 9 16 0Z" fill="#fff" stroke="#18181B" stroke-width="2.2" />
  </g>
</svg>
<style>
  .xg-celebrate-bob { animation: xgCelebrate 1.4s ease-in-out infinite; }
  .xg-confetti { animation: xgConfetti 1.8s ease-out infinite; }
  @keyframes xgCelebrate { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes xgConfetti { 0% { opacity: 0; transform: translateY(8px); } 40% { opacity: 1; } 100% { opacity: 0; transform: translateY(-16px); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function XiguaCelebrateSticker() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 animate-bounce">
      <circle cx="28" cy="34" r="3.5" fill="${c.confetti}" />
      <path d="M22 60a38 38 0 0 0 76 0Z" fill="${c.rind}" stroke="#18181B" strokeWidth="3.5" />
      <path d="M28 60a32 32 0 0 0 64 0Z" fill="${c.flesh}" stroke="#18181B" strokeWidth="2.6" />
      <path d="M52 76q8 9 16 0Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
    </svg>
  )
}`,
  },
]
