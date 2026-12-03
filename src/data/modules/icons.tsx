import type { ArchiveItem } from '../../types/archive'
import { mixHex } from '../../utils/color'

export const iconItems: ArchiveItem[] = [
  {
    id: 'icon-folder-breath',
    name: '呼吸档案文件夹',
    enName: 'Layered Breath Folder',
    category: 'icons',
    description: '采用后片、内页与前片分层构造的动态矢量文件夹，循环微抬露出文档页脚。',
    tags: ['SVG', '分层', '文件夹'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '文件夹主色', defaultHex: '#10B981' },
      { key: 'paper', label: '内页纸张', defaultHex: '#FFFFFF' },
      { key: 'stroke', label: '外描边色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => {
      const backColor = mixHex(colors.primary, '#09090B', 0.22)
      const frontHighlight = mixHex(colors.primary, '#FFFFFF', 0.25)
      return (
        <svg viewBox="0 0 96 96" className="h-28 w-28 drop-shadow-sm">
          {/* 后片 */}
          <path
            d="M14 26a8 8 0 0 1 8-8h18l6 7h28a8 8 0 0 1 8 8v39a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V26Z"
            fill={backColor}
            stroke={colors.stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* 中层文档 */}
          <g style={{ animation: 'xg-folder-paper 2.6s ease-in-out infinite' }}>
            <rect
              x="24"
              y="26"
              width="48"
              height="36"
              rx="6"
              fill={colors.paper}
              stroke={colors.stroke}
              strokeWidth="2.8"
            />
            <line x1="33" y1="36" x2="57" y2="36" stroke={colors.primary} strokeWidth="3" strokeLinecap="round" />
            <line x1="33" y1="44" x2="49" y2="44" stroke={mixHex(colors.stroke, '#FFFFFF', 0.55)} strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* 前片 */}
          <g style={{ transformOrigin: '48px 76px', animation: 'xg-folder-flap 2.6s ease-in-out infinite' }}>
            <path
              d="M12 40a7 7 0 0 1 7-7h58a7 7 0 0 1 7 7l-3 32a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8l-3-32Z"
              fill={colors.primary}
              stroke={colors.stroke}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M21 38h54"
              stroke={frontHighlight}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      )
    },
    getHtmlCode: (c) => {
      const back = mixHex(c.primary, '#09090B', 0.22)
      return `<!-- 呼吸档案文件夹动态 SVG -->
<svg viewBox="0 0 96 96" width="96" height="96" class="xg-folder-svg">
  <path d="M14 26a8 8 0 0 1 8-8h18l6 7h28a8 8 0 0 1 8 8v39a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V26Z"
        fill="${back}" stroke="${c.stroke}" stroke-width="3.2" stroke-linejoin="round" />
  <g class="xg-folder-paper">
    <rect x="24" y="26" width="48" height="36" rx="6" fill="${c.paper}" stroke="${c.stroke}" stroke-width="2.8" />
    <line x1="33" y1="36" x2="57" y2="36" stroke="${c.primary}" stroke-width="3" stroke-linecap="round" />
  </g>
  <path class="xg-folder-front"
        d="M12 40a7 7 0 0 1 7-7h58a7 7 0 0 1 7 7l-3 32a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8l-3-32Z"
        fill="${c.primary}" stroke="${c.stroke}" stroke-width="3.2" stroke-linejoin="round" />
</svg>

<style>
  .xg-folder-paper { animation: xgPaperPeek 2.6s ease-in-out infinite; }
  .xg-folder-front { transform-origin: 48px 76px; animation: xgFlapDip 2.6s ease-in-out infinite; }
  @keyframes xgPaperPeek { 0%, 100% { transform: translateY(4px); } 50% { transform: translateY(-7px); } }
  @keyframes xgFlapDip { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.92); } }
</style>`
    },
    getReactCode: (c) => `import React from 'react'

export function BreathFolderIcon() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24">
      <path
        d="M14 26a8 8 0 0 1 8-8h18l6 7h28a8 8 0 0 1 8 8v39a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V26Z"
        fill="${mixHex(c.primary, '#09090B', 0.22)}"
        stroke="${c.stroke}"
        strokeWidth="3.2"
      />
      <g className="transition-transform duration-300 hover:-translate-y-2">
        <rect x="24" y="26" width="48" height="36" rx="6" fill="${c.paper}" stroke="${c.stroke}" strokeWidth="2.8" />
        <line x1="33" y1="36" x2="57" y2="36" stroke="${c.primary}" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path
        d="M12 40a7 7 0 0 1 7-7h58a7 7 0 0 1 7 7l-3 32a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8l-3-32Z"
        fill="${c.primary}"
        stroke="${c.stroke}"
        strokeWidth="3.2"
      />
    </svg>
  )
}`,
  },
  {
    id: 'icon-mail-pop',
    name: '飞信弹出信封',
    enName: 'Pop-Open Envelope',
    category: 'icons',
    description: '信封盖随节拍掀开，内部消息卡片轻盈升起，适合通知中心与反馈入口。',
    tags: ['SVG', '信封', '通知'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '信封本体', defaultHex: '#3B82F6' },
      { key: 'accent', label: '信件高光', defaultHex: '#FBBF24' },
      { key: 'stroke', label: '描边线条', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => {
      const innerColor = mixHex(colors.primary, '#09090B', 0.25)
      return (
        <svg viewBox="0 0 96 96" className="h-28 w-28 drop-shadow-sm">
          <rect x="14" y="34" width="68" height="44" rx="8" fill={innerColor} stroke={colors.stroke} strokeWidth="3.2" />
          <g style={{ transformOrigin: '48px 36px', animation: 'xg-mail-lid 3s ease-in-out infinite' }}>
            <path d="M16 35L48 16L80 35Z" fill={colors.primary} stroke={colors.stroke} strokeWidth="3.2" strokeLinejoin="round" />
          </g>
          <g style={{ animation: 'xg-mail-card 3s ease-in-out infinite' }}>
            <rect x="24" y="24" width="48" height="32" rx="6" fill="#FFFFFF" stroke={colors.stroke} strokeWidth="2.6" />
            <circle cx="35" cy="36" r="4" fill={colors.accent} />
            <line x1="43" y1="36" x2="62" y2="36" stroke={colors.stroke} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="31" y1="45" x2="57" y2="45" stroke={colors.primary} strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <path
            d="M14 38l34 22 34-22v32a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V38Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    getHtmlCode: (c) => `<!-- 飞信弹出信封 -->
<svg viewBox="0 0 96 96" width="96" height="96">
  <rect x="14" y="34" width="68" height="44" rx="8" fill="${mixHex(c.primary, '#09090B', 0.25)}" stroke="${c.stroke}" stroke-width="3.2" />
  <g class="xg-mail-card">
    <rect x="24" y="24" width="48" height="32" rx="6" fill="#fff" stroke="${c.stroke}" stroke-width="2.6" />
    <circle cx="35" cy="36" r="4" fill="${c.accent}" />
    <line x1="43" y1="36" x2="62" y2="36" stroke="${c.stroke}" stroke-width="2.8" stroke-linecap="round" />
  </g>
  <path d="M14 38l34 22 34-22v32a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V38Z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="3.2" stroke-linejoin="round" />
</svg>

<style>
  .xg-mail-card { animation: xgMailCard 3s ease-in-out infinite; }
  @keyframes xgMailCard { 0%, 100% { transform: translateY(8px); } 50% { transform: translateY(-9px); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function MailPopIcon() {
  return (
    <svg viewBox="0 0 96 96" className="group h-24 w-24 cursor-pointer">
      <rect x="14" y="34" width="68" height="44" rx="8" fill="${mixHex(c.primary, '#09090B', 0.25)}" stroke="${c.stroke}" strokeWidth="3.2" />
      <g className="transition-transform duration-300 group-hover:-translate-y-3">
        <rect x="24" y="24" width="48" height="32" rx="6" fill="#FFFFFF" stroke="${c.stroke}" strokeWidth="2.6" />
        <circle cx="35" cy="36" r="4" fill="${c.accent}" />
        <line x1="43" y1="36" x2="62" y2="36" stroke="${c.stroke}" strokeWidth="2.8" strokeLinecap="round" />
      </g>
      <path d="M14 38l34 22 34-22v32a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V38Z" fill="${c.primary}" stroke="${c.stroke}" strokeWidth="3.2" />
    </svg>
  )
}`,
  },
  {
    id: 'icon-bell-chime',
    name: '灵动铃铛提醒',
    enName: 'Chime Bell Icon',
    category: 'icons',
    description: '带物理摆动衰减曲线的提醒铃铛，右上角角标同步脉冲提示。',
    tags: ['SVG', '铃铛', '动效'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '铃铛金色', defaultHex: '#F59E0B' },
      { key: 'accent', label: '提示红点', defaultHex: '#F43F5E' },
      { key: 'stroke', label: '描边色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <svg viewBox="0 0 96 96" className="h-28 w-28 drop-shadow-sm">
        <g style={{ transformOrigin: '48px 18px', animation: 'xg-bell-ring 2.4s ease-in-out infinite' }}>
          <circle cx="48" cy="70" r="8" fill={mixHex(colors.primary, '#09090B', 0.2)} stroke={colors.stroke} strokeWidth="3" />
          <path
            d="M48 16c-13 0-21 10-21 24v12l-6 10a3 3 0 0 0 2.6 4.5h48.8a3 3 0 0 0 2.6-4.5l-6-10V40c0-14-8-24-21-24Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M35 32c2-6 6-9 11-10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
        <circle
          cx="68"
          cy="24"
          r="9"
          fill={colors.accent}
          stroke="#FFFFFF"
          strokeWidth="2.8"
          style={{ transformOrigin: '68px 24px', animation: 'xg-sparkle-pop 2.4s ease-in-out infinite' }}
        />
      </svg>
    ),
    getHtmlCode: (c) => `<!-- 灵动铃铛提醒 -->
<svg viewBox="0 0 96 96" width="96" height="96">
  <g class="xg-bell">
    <circle cx="48" cy="70" r="8" fill="${mixHex(c.primary, '#09090B', 0.2)}" stroke="${c.stroke}" stroke-width="3" />
    <path d="M48 16c-13 0-21 10-21 24v12l-6 10a3 3 0 0 0 2.6 4.5h48.8a3 3 0 0 0 2.6-4.5l-6-10V40c0-14-8-24-21-24Z"
          fill="${c.primary}" stroke="${c.stroke}" stroke-width="3.2" />
  </g>
  <circle cx="68" cy="24" r="9" fill="${c.accent}" stroke="#fff" stroke-width="2.8" />
</svg>

<style>
  .xg-bell { transform-origin: 48px 18px; animation: xgBell 2.4s ease-in-out infinite; }
  @keyframes xgBell {
    0%, 55%, 100% { transform: rotate(0deg); }
    15% { transform: rotate(15deg); }
    30% { transform: rotate(-14deg); }
    42% { transform: rotate(9deg); }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function ChimeBellIcon() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24">
      <g className="origin-[48px_18px] animate-bounce">
        <circle cx="48" cy="70" r="8" fill="${mixHex(c.primary, '#09090B', 0.2)}" stroke="${c.stroke}" strokeWidth="3" />
        <path
          d="M48 16c-13 0-21 10-21 24v12l-6 10a3 3 0 0 0 2.6 4.5h48.8a3 3 0 0 0 2.6-4.5l-6-10V40c0-14-8-24-21-24Z"
          fill="${c.primary}"
          stroke="${c.stroke}"
          strokeWidth="3.2"
        />
      </g>
      <circle cx="68" cy="24" r="9" fill="${c.accent}" stroke="#FFFFFF" strokeWidth="2.8" />
    </svg>
  )
}`,
  },
  {
    id: 'icon-magic-wand',
    name: '星芒魔法魔棒',
    enName: 'Sparkle Magic Wand',
    category: 'icons',
    description: 'AI 生成、智能美化或一键调色功能的专属魔法棒图标，星芒交替闪烁。',
    tags: ['SVG', 'AI', '星芒'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '星芒主色', defaultHex: '#A78BFA' },
      { key: 'accent', label: '棒身点缀', defaultHex: '#F472B6' },
      { key: 'stroke', label: '轮廓深色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <svg viewBox="0 0 96 96" className="h-28 w-28">
        <g style={{ transformOrigin: '60px 60px', animation: 'xg-wand-wave 2.6s ease-in-out infinite' }}>
          <rect
            x="42"
            y="38"
            width="12"
            height="42"
            rx="6"
            transform="rotate(-45 48 59)"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth="3"
          />
          <rect
            x="42"
            y="36"
            width="12"
            height="12"
            rx="3"
            transform="rotate(-45 48 42)"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth="2.8"
          />
        </g>
        <path
          d="M28 16l3.2 8.8L40 28l-8.8 3.2L28 40l-3.2-8.8L16 28l8.8-3.2L28 16Z"
          fill={colors.accent}
          style={{ transformOrigin: '28px 28px', animation: 'xg-sparkle-pop 1.9s ease-in-out infinite' }}
        />
        <path
          d="M68 18l2.2 5.8L76 26l-5.8 2.2L68 34l-2.2-5.8L60 26l5.8-2.2L68 18Z"
          fill={colors.primary}
          style={{ transformOrigin: '68px 26px', animation: 'xg-sparkle-pop 1.9s ease-in-out 0.7s infinite' }}
        />
      </svg>
    ),
    getHtmlCode: (c) => `<!-- 星芒魔法魔棒 -->
<svg viewBox="0 0 96 96" width="96" height="96">
  <g class="xg-wand">
    <rect x="42" y="38" width="12" height="42" rx="6" transform="rotate(-45 48 59)" fill="${c.primary}" stroke="${c.stroke}" stroke-width="3" />
    <rect x="42" y="36" width="12" height="12" rx="3" transform="rotate(-45 48 42)" fill="${c.accent}" stroke="${c.stroke}" stroke-width="2.8" />
  </g>
  <path class="xg-star" d="M28 16l3.2 8.8L40 28l-8.8 3.2L28 40l-3.2-8.8L16 28l8.8-3.2L28 16Z" fill="${c.accent}" />
</svg>

<style>
  .xg-wand { transform-origin: 60px 60px; animation: xgWand 2.6s ease-in-out infinite; }
  .xg-star { transform-origin: 28px 28px; animation: xgSparkle 1.8s ease-in-out infinite; }
  @keyframes xgWand { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(8deg); } }
  @keyframes xgSparkle { 0%, 100% { transform: scale(0.5); opacity: 0.4; } 50% { transform: scale(1.15); opacity: 1; } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function MagicWandIcon() {
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24">
      <rect x="42" y="38" width="12" height="42" rx="6" transform="rotate(-45 48 59)" fill="${c.primary}" stroke="${c.stroke}" strokeWidth="3" />
      <rect x="42" y="36" width="12" height="12" rx="3" transform="rotate(-45 48 42)" fill="${c.accent}" stroke="${c.stroke}" strokeWidth="2.8" />
      <path className="animate-pulse" d="M28 16l3.2 8.8L40 28l-8.8 3.2L28 40l-3.2-8.8L16 28l8.8-3.2L28 16Z" fill="${c.accent}" />
    </svg>
  )
}`,
  },
]
