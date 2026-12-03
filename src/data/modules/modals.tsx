import type { ArchiveItem } from '../../types/archive'
import { hexToRgba } from '../../utils/color'

export const modalItems: ArchiveItem[] = [
  {
    id: 'modal-spring-confirm',
    name: '弹性缩放确认弹窗',
    enName: 'Spring Scale Dialog',
    category: 'modals',
    description: '带背景高斯模糊与微弹跳缩放进场的确认对话框，清晰区分主次操作。',
    tags: ['Dialog', '弹簧', '确认窗'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '确认主色', defaultHex: '#10B981' },
      { key: 'surface', label: '弹窗卡片', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div className="relative flex h-32 w-56 items-center justify-center overflow-hidden rounded-xl bg-zinc-950/15 p-3 backdrop-blur-xs">
        <div
          className="w-44 rounded-2xl border border-zinc-200 p-3 shadow-xl"
          style={{
            backgroundColor: colors.surface,
            animation: 'xg-modal-spring 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <div className="text-[11px] font-bold text-zinc-900">发布组件到仓库？</div>
          <div className="mt-1 text-[9px] text-zinc-500">当前自定义颜色将同步写入代码模板。</div>
          <div className="mt-2.5 flex justify-end gap-1.5">
            <span className="rounded-lg bg-zinc-100 px-2 py-1 text-[9px] text-zinc-600">取消</span>
            <span
              className="rounded-lg px-2.5 py-1 text-[9px] font-semibold text-white"
              style={{ backgroundColor: colors.primary }}
            >
              确认发布
            </span>
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 弹性缩放确认弹窗 -->
<div class="xg-dialog-overlay">
  <div class="xg-dialog-box">
    <h4>发布组件到仓库？</h4>
    <p>当前自定义颜色将同步写入代码模板。</p>
    <div class="xg-dialog-actions">
      <button class="cancel">取消</button>
      <button class="confirm">确认发布</button>
    </div>
  </div>
</div>

<style>
  .xg-dialog-overlay {
    display: grid; place-items: center; padding: 24px;
    background: rgba(9,9,11,0.32); backdrop-filter: blur(6px);
    border-radius: 16px; font-family: system-ui, sans-serif;
  }
  .xg-dialog-box {
    width: 260px; padding: 18px; border-radius: 18px;
    background: ${c.surface}; box-shadow: 0 24px 48px -12px rgba(0,0,0,0.22);
    animation: xgDialogSpring 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-dialog-box h4 { margin: 0 0 6px; font-size: 14px; }
  .xg-dialog-box p { margin: 0 0 14px; font-size: 12px; color: #71717a; }
  .xg-dialog-actions { display: flex; justify-content: flex-end; gap: 8px; }
  .xg-dialog-actions button { border: none; border-radius: 9px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
  .xg-dialog-actions .confirm { background: ${c.primary}; color: #fff; font-weight: 600; }
  @keyframes xgDialogSpring {
    0%, 12%, 100% { transform: scale(0.85); opacity: 0; }
    26%, 76% { transform: scale(1); opacity: 1; }
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function SpringConfirmModal() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/35 backdrop-blur-xs">
      <div className="w-80 rounded-2xl p-5 shadow-2xl" style={{ backgroundColor: '${c.surface}' }}>
        <h4 className="text-sm font-bold text-zinc-900">发布组件到仓库？</h4>
        <p className="mt-1.5 text-xs text-zinc-500">当前自定义颜色将同步写入代码模板。</p>
        <div className="mt-4 flex justify-end gap-2">
          <button className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs">取消</button>
          <button className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white" style={{ backgroundColor: '${c.primary}' }}>
            确认发布
          </button>
        </div>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'modal-command-palette',
    name: '⌘K 指令搜索弹窗',
    enName: 'Command Palette Modal',
    category: 'modals',
    description: '现代开发者工具标志性的全局快捷键指令面板，含光标闪烁与焦点行高亮。',
    tags: ['Command+K', '搜索', '快捷键'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '高亮指令', defaultHex: '#6366F1' },
      { key: 'surface', label: '面板底色', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div
        className="w-56 overflow-hidden rounded-2xl border border-white/15 text-white shadow-2xl"
        style={{ backgroundColor: colors.surface }}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[10px] text-zinc-300">
          <span className="flex items-center gap-1">
            <span>⌘</span>
            <span>搜索组件或颜色</span>
            <span
              className="inline-block h-3 w-0.5"
              style={{ backgroundColor: colors.primary, animation: 'xg-caret-blink 1s step-end infinite' }}
            />
          </span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[8px]">ESC</kbd>
        </div>
        <div className="space-y-1 p-2 text-[10px]">
          <div
            className="flex items-center justify-between rounded-lg px-2 py-1.5 font-medium"
            style={{ backgroundColor: hexToRgba(colors.primary, 0.24), color: '#FFFFFF' }}
          >
            <span>✦ 切换西瓜主题色</span>
            <span className="text-[9px] opacity-75">↵</span>
          </div>
          <div className="rounded-lg px-2 py-1 text-zinc-400">◈ 复制 React 组件代码</div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- ⌘K 指令搜索弹窗 -->
<div class="xg-cmd-modal">
  <div class="xg-cmd-input">搜索组件或颜色<i class="xg-caret"></i></div>
  <div class="xg-cmd-list">
    <div class="active">✦ 切换西瓜主题色</div>
    <div>◈ 复制 React 组件代码</div>
  </div>
</div>

<style>
  .xg-cmd-modal {
    width: 300px; border-radius: 16px; overflow: hidden;
    background: ${c.surface}; color: #fff;
    border: 1px solid rgba(255,255,255,0.14); font-family: system-ui, sans-serif;
  }
  .xg-cmd-input { padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 12px; display: flex; align-items: center; gap: 4px; }
  .xg-caret { width: 2px; height: 14px; background: ${c.primary}; animation: xgBlink 1s step-end infinite; }
  .xg-cmd-list { padding: 8px; font-size: 12px; display: flex; flex-direction: column; gap: 4px; }
  .xg-cmd-list div { padding: 8px 10px; border-radius: 9px; color: #a1a1aa; }
  .xg-cmd-list div.active { background: ${hexToRgba(c.primary, 0.25)}; color: #fff; }
  @keyframes xgBlink { 50% { opacity: 0; } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function CommandPaletteModal() {
  return (
    <div
      className="w-80 overflow-hidden rounded-2xl border border-white/15 text-white shadow-2xl"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div className="border-b border-white/10 px-4 py-3 text-xs text-zinc-400">
        ⌘K 搜索组件或颜色...
      </div>
      <div className="space-y-1 p-2 text-xs">
        <div className="rounded-lg px-3 py-2 font-medium text-white" style={{ backgroundColor: '${hexToRgba(c.primary, 0.25)}' }}>
          ✦ 切换西瓜主题色
        </div>
        <div className="rounded-lg px-3 py-2 text-zinc-400">◈ 复制 React 组件代码</div>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'modal-stacked-toast',
    name: '灵动堆叠通知弹窗',
    enName: 'Stacked Sonner Toast',
    category: 'modals',
    description: '底部多层通知气泡按层次叠压浮起，带有状态徽标与柔和阴影。',
    tags: ['Toast', '通知', '堆叠'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '成功绿标', defaultHex: '#10B981' },
      { key: 'surface', label: '气泡底色', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div className="relative mt-3 h-24 w-52">
        <div
          className="absolute inset-x-3 -top-2 h-14 rounded-xl border border-zinc-200/80 opacity-65 shadow-xs"
          style={{ backgroundColor: colors.surface }}
        />
        <div
          className="relative flex items-center gap-2.5 rounded-xl border border-zinc-200 p-3 shadow-lg"
          style={{
            backgroundColor: colors.surface,
            animation: 'xg-toast-stack 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: colors.primary }}
          >
            ✓
          </span>
          <div>
            <div className="text-[11px] font-semibold text-zinc-900">代码已复制到剪贴板</div>
            <div className="text-[9px] text-zinc-500">已同步当前自定义 HEX 配色</div>
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 灵动堆叠通知弹窗 -->
<div class="xg-toast-wrap">
  <div class="xg-toast-back"></div>
  <div class="xg-toast-front">
    <span>✓</span>
    <div>
      <strong>代码已复制到剪贴板</strong>
      <small>已同步当前自定义配色</small>
    </div>
  </div>
</div>

<style>
  .xg-toast-wrap { position: relative; width: 250px; margin-top: 12px; font-family: system-ui, sans-serif; }
  .xg-toast-back { position: absolute; inset: -8px 12px 8px; border-radius: 14px; background: ${c.surface}; border: 1px solid #e4e4e7; opacity: 0.7; }
  .xg-toast-front {
    position: relative; display: flex; align-items: center; gap: 10px;
    padding: 12px; border-radius: 14px; background: ${c.surface};
    border: 1px solid #e4e4e7; box-shadow: 0 12px 24px -8px rgba(0,0,0,0.12);
    animation: xgToastUp 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-toast-front span { width: 24px; height: 24px; border-radius: 50%; background: ${c.primary}; color: #fff; display: grid; place-items: center; font-size: 12px; }
  .xg-toast-front strong { display: block; font-size: 12px; }
  .xg-toast-front small { font-size: 10px; color: #71717a; }
  @keyframes xgToastUp { 0%, 10%, 100% { transform: translateY(14px); opacity: 0; } 24%, 78% { transform: translateY(0); opacity: 1; } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function StackedToastModal() {
  return (
    <div
      className="flex w-64 items-center gap-3 rounded-xl border border-zinc-200 p-3 shadow-lg"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs text-white" style={{ backgroundColor: '${c.primary}' }}>
        ✓
      </span>
      <div>
        <div className="text-xs font-semibold text-zinc-900">代码已复制到剪贴板</div>
        <div className="text-[10px] text-zinc-500">已同步当前自定义配色</div>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'modal-celebration-unlock',
    name: '成就解锁礼花弹窗',
    enName: 'Achievement Unlock Modal',
    category: 'modals',
    description: '带顶部奖杯光环与飘散星光的里程碑解锁弹窗，仪式感十足。',
    tags: ['成就', '弹窗', '礼花'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '徽章主色', defaultHex: '#F59E0B' },
      { key: 'accent', label: '礼花点缀', defaultHex: '#FB7185' },
      { key: 'surface', label: '弹窗暗底', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div
        className="relative flex w-48 flex-col items-center rounded-2xl border border-white/15 p-3.5 text-center text-white shadow-2xl"
        style={{
          backgroundColor: colors.surface,
          animation: 'xg-modal-spring 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        }}
      >
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full text-base shadow-lg"
          style={{
            backgroundColor: hexToRgba(colors.primary, 0.2),
            color: colors.primary,
            border: `1.5px solid ${colors.primary}`,
          }}
        >
          ★
        </div>
        <div className="mt-2 text-xs font-bold">解锁「设计档案官」</div>
        <div className="mt-0.5 text-[9px] text-zinc-400">已完成首套动态主题配色导出</div>
        <span
          className="mt-2.5 w-full rounded-lg py-1 text-[10px] font-semibold text-zinc-950"
          style={{ backgroundColor: colors.primary }}
        >
          收下徽章
        </span>
        <span
          className="absolute right-4 top-3 h-2 w-2 rounded-full"
          style={{ backgroundColor: colors.accent, animation: 'xg-sparkle-pop 1.8s ease-in-out infinite' }}
        />
      </div>
    ),
    getHtmlCode: (c) => `<!-- 成就解锁礼花弹窗 -->
<div class="xg-unlock-modal">
  <div class="xg-unlock-icon">★</div>
  <h4>解锁「设计档案官」</h4>
  <p>已完成首套动态主题配色导出</p>
  <button>收下徽章</button>
</div>

<style>
  .xg-unlock-modal {
    width: 230px; padding: 20px; border-radius: 20px;
    background: ${c.surface}; color: #fff; text-align: center;
    border: 1px solid rgba(255,255,255,0.14); font-family: system-ui, sans-serif;
  }
  .xg-unlock-icon {
    width: 44px; height: 44px; margin: 0 auto 10px; border-radius: 50%;
    border: 2px solid ${c.primary}; color: ${c.primary};
    background: ${hexToRgba(c.primary, 0.16)};
    display: grid; place-items: center; font-size: 18px;
  }
  .xg-unlock-modal h4 { margin: 0 0 4px; font-size: 14px; }
  .xg-unlock-modal p { margin: 0 0 14px; font-size: 11px; color: #a1a1aa; }
  .xg-unlock-modal button { width: 100%; border: none; border-radius: 10px; padding: 8px; background: ${c.primary}; color: #09090b; font-weight: 700; }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function AchievementModal() {
  return (
    <div
      className="w-60 rounded-2xl border border-white/15 p-5 text-center text-white shadow-2xl"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div
        className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 text-lg"
        style={{ borderColor: '${c.primary}', color: '${c.primary}' }}
      >
        ★
      </div>
      <h4 className="mt-3 text-sm font-bold">解锁「设计档案官」</h4>
      <button className="mt-4 w-full rounded-xl py-2 text-xs font-bold text-zinc-950" style={{ backgroundColor: '${c.primary}' }}>
        收下徽章
      </button>
    </div>
  )
}`,
  },
]
