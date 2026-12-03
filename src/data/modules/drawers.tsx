import type { ArchiveItem } from '../../types/archive'
import { hexToRgba } from '../../utils/color'

export const drawerItems: ArchiveItem[] = [
  {
    id: 'drawer-right-glass',
    name: '右侧磨砂滑出抽屉',
    enName: 'Right Glass Slide Drawer',
    category: 'drawers',
    description: '带半透明遮罩淡入与右侧磨砂面板弹性推入的详情抽屉效果。',
    tags: ['抽屉', '右侧', '磨砂'],
    previewBg: 'grid',
    colorSlots: [
      { key: 'primary', label: '动作按钮', defaultHex: '#6366F1' },
      { key: 'surface', label: '抽屉面板', defaultHex: '#FFFFFF' },
      { key: 'backdrop', label: '遮罩底色', defaultHex: '#09090B' },
    ],
    renderPreview: (colors) => (
      <div className="relative h-32 w-56 overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: hexToRgba(colors.backdrop, 0.4),
            animation: 'xg-drawer-fade 3.6s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-0 right-0 top-0 flex w-28 flex-col justify-between border-l border-zinc-200/70 p-2.5 shadow-xl"
          style={{
            backgroundColor: colors.surface,
            animation: 'xg-drawer-right 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <div>
            <div className="h-2 w-12 rounded-full bg-zinc-300" />
            <div className="mt-2 h-1.5 w-16 rounded-full bg-zinc-200" />
            <div className="mt-1 h-1.5 w-14 rounded-full bg-zinc-200" />
          </div>
          <div
            className="h-5 w-full rounded-md text-center text-[9px] font-semibold leading-5 text-white"
            style={{ backgroundColor: colors.primary }}
          >
            保存修改
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 右侧磨砂滑出抽屉 -->
<div class="xg-drawer-stage">
  <div class="xg-drawer-backdrop"></div>
  <aside class="xg-drawer-panel">
    <h4>编辑属性</h4>
    <p>自定义抽屉面板、背景遮罩与确认按钮。</p>
    <button>保存修改</button>
  </aside>
</div>

<style>
  .xg-drawer-stage {
    position: relative; width: 320px; height: 200px;
    border-radius: 16px; overflow: hidden; border: 1px solid #e4e4e7;
    font-family: system-ui, sans-serif;
  }
  .xg-drawer-backdrop {
    position: absolute; inset: 0;
    background: ${hexToRgba(c.backdrop, 0.45)};
    animation: xgFade 3.6s ease-in-out infinite;
  }
  .xg-drawer-panel {
    position: absolute; top: 0; right: 0; bottom: 0; width: 170px;
    background: ${c.surface}; padding: 16px; box-sizing: border-box;
    display: flex; flex-direction: column; justify-content: space-between;
    animation: xgSlideRight 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-drawer-panel h4 { margin: 0; font-size: 14px; }
  .xg-drawer-panel p { font-size: 12px; color: #71717a; }
  .xg-drawer-panel button {
    border: none; border-radius: 8px; padding: 8px;
    background: ${c.primary}; color: #fff; font-weight: 600;
  }
  @keyframes xgSlideRight { 0%, 15%, 100% { transform: translateX(100%); } 30%, 75% { transform: translateX(0); } }
  @keyframes xgFade { 0%, 15%, 100% { opacity: 0; } 30%, 75% { opacity: 1; } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function RightSlideDrawer({ open }: { open: boolean }) {
  return (
    <div className={\`fixed inset-0 z-50 transition-opacity \${open ? 'opacity-100' : 'pointer-events-none opacity-0'}\`}>
      <div className="absolute inset-0" style={{ backgroundColor: '${hexToRgba(c.backdrop, 0.45)}' }} />
      <aside
        className={\`absolute bottom-0 right-0 top-0 w-80 p-6 shadow-2xl transition-transform duration-300 \${open ? 'translate-x-0' : 'translate-x-full'}\`}
        style={{ backgroundColor: '${c.surface}' }}
      >
        <h4 className="text-base font-semibold">属性抽屉</h4>
        <button className="mt-6 w-full rounded-xl py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: '${c.primary}' }}>
          保存修改
        </button>
      </aside>
    </div>
  )
}`,
  },
  {
    id: 'drawer-bottom-sheet',
    name: '移动端底部抽屉',
    enName: 'iOS Bottom Sheet Drawer',
    category: 'drawers',
    description: '顶部带手势拖把的移动端 Bottom Sheet，从屏幕底部轻盈拉起。',
    tags: ['移动端', 'Bottom Sheet', '手势'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '高亮按钮', defaultHex: '#10B981' },
      { key: 'surface', label: '面板底色', defaultHex: '#FFFFFF' },
      { key: 'handle', label: '拖把条色', defaultHex: '#D4D4D8' },
    ],
    renderPreview: (colors) => (
      <div className="relative h-36 w-40 overflow-hidden rounded-2xl border-2 border-zinc-800 bg-zinc-100 shadow-md dark:bg-zinc-900">
        <div
          className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-zinc-200 p-3 shadow-lg"
          style={{
            backgroundColor: colors.surface,
            animation: 'xg-drawer-bottom 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <div className="mx-auto mb-2.5 h-1 w-8 rounded-full" style={{ backgroundColor: colors.handle }} />
          <div className="mb-1.5 text-[10px] font-semibold text-zinc-900">分享组件卡片</div>
          <div className="mb-2 h-1.5 w-24 rounded-full bg-zinc-200" />
          <div
            className="h-5 w-full rounded-lg text-center text-[9px] font-semibold leading-5 text-white"
            style={{ backgroundColor: colors.primary }}
          >
            复制分享链接
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 移动端底部抽屉 -->
<div class="xg-sheet-phone">
  <div class="xg-bottom-sheet">
    <span class="xg-sheet-bar"></span>
    <h4>分享组件卡片</h4>
    <button>复制分享链接</button>
  </div>
</div>

<style>
  .xg-sheet-phone {
    position: relative; width: 220px; height: 220px;
    border-radius: 22px; overflow: hidden;
    background: #f4f4f5; border: 2px solid #18181b;
    font-family: system-ui, sans-serif;
  }
  .xg-bottom-sheet {
    position: absolute; left: 0; right: 0; bottom: 0;
    padding: 12px 16px 18px;
    border-radius: 18px 18px 0 0;
    background: ${c.surface};
    animation: xgSheetUp 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-sheet-bar { display: block; width: 36px; height: 4px; border-radius: 999px; background: ${c.handle}; margin: 0 auto 12px; }
  .xg-bottom-sheet h4 { margin: 0 0 12px; font-size: 13px; }
  .xg-bottom-sheet button { width: 100%; border: none; border-radius: 10px; padding: 8px; background: ${c.primary}; color: #fff; font-weight: 600; }
  @keyframes xgSheetUp { 0%, 15%, 100% { transform: translateY(100%); } 30%, 75% { transform: translateY(0); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function BottomSheetDrawer({ open }: { open: boolean }) {
  return (
    <div
      className={\`fixed inset-x-0 bottom-0 rounded-t-3xl p-5 shadow-2xl transition-transform duration-300 \${open ? 'translate-y-0' : 'translate-y-full'}\`}
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div className="mx-auto mb-4 h-1 w-10 rounded-full" style={{ backgroundColor: '${c.handle}' }} />
      <h4 className="text-sm font-semibold">分享组件卡片</h4>
      <button className="mt-4 w-full rounded-xl py-2.5 text-xs font-semibold text-white" style={{ backgroundColor: '${c.primary}' }}>
        复制分享链接
      </button>
    </div>
  )
}`,
  },
  {
    id: 'drawer-floating-inset',
    name: '悬浮圆角侧抽屉',
    enName: 'Floating Inset Drawer',
    category: 'drawers',
    description: '与视口边缘留出 12px 呼吸间距的悬浮卡片式抽屉，兼顾现代桌面美感。',
    tags: ['悬浮', '圆角', '留白'],
    previewBg: 'dark',
    colorSlots: [
      { key: 'primary', label: '高亮标签', defaultHex: '#38BDF8' },
      { key: 'surface', label: '悬浮卡片', defaultHex: '#18181B' },
    ],
    renderPreview: (colors) => (
      <div className="relative h-32 w-56 overflow-hidden rounded-xl border border-white/10 bg-zinc-950 p-2">
        <div
          className="ml-auto flex h-full w-28 flex-col justify-between rounded-xl border border-white/15 p-2.5 text-white shadow-2xl"
          style={{
            backgroundColor: colors.surface,
            animation: 'xg-drawer-right 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold">Filters</span>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.primary }} />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-3/4 rounded bg-white/10" />
          </div>
          <div className="rounded-lg py-1 text-center text-[9px] font-semibold text-zinc-950" style={{ backgroundColor: colors.primary }}>
            应用筛选
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 悬浮圆角侧抽屉 -->
<aside class="xg-inset-drawer">
  <strong>Filters</strong>
  <button>应用筛选</button>
</aside>

<style>
  .xg-inset-drawer {
    width: 240px; height: 180px;
    margin: 12px; padding: 16px;
    border-radius: 18px;
    background: ${c.surface};
    color: #fff;
    border: 1px solid rgba(255,255,255,0.12);
    display: flex; flex-direction: column; justify-content: space-between;
    font-family: system-ui, sans-serif;
  }
  .xg-inset-drawer button {
    border: none; border-radius: 10px; padding: 8px;
    background: ${c.primary}; color: #09090b; font-weight: 700;
  }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function FloatingInsetDrawer() {
  return (
    <aside
      className="fixed bottom-3 right-3 top-3 flex w-72 flex-col justify-between rounded-2xl border border-white/15 p-5 text-white shadow-2xl"
      style={{ backgroundColor: '${c.surface}' }}
    >
      <div className="text-sm font-semibold">Filters</div>
      <button className="rounded-xl py-2 text-xs font-bold text-zinc-950" style={{ backgroundColor: '${c.primary}' }}>
        应用筛选
      </button>
    </aside>
  )
}`,
  },
  {
    id: 'drawer-layered-stack',
    name: '多层叠压详情抽屉',
    enName: 'Stacked Multi-Layer Drawer',
    category: 'drawers',
    description: '二级子抽屉打开时，一级抽屉自动微缩后退，清晰传达层级深度。',
    tags: ['多层', '级联', '深度'],
    previewBg: 'light',
    colorSlots: [
      { key: 'primary', label: '二级高亮', defaultHex: '#F43F5E' },
      { key: 'back', label: '一级底抽屉', defaultHex: '#E4E4E7' },
      { key: 'front', label: '二级前抽屉', defaultHex: '#FFFFFF' },
    ],
    renderPreview: (colors) => (
      <div className="relative h-32 w-56 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        <div
          className="absolute bottom-2 right-6 top-2 w-28 rounded-l-xl border border-zinc-300 p-2"
          style={{ backgroundColor: colors.back }}
        >
          <span className="text-[9px] text-zinc-500">Level 1</span>
        </div>
        <div
          className="absolute bottom-0 right-0 top-0 flex w-28 flex-col justify-between border-l border-zinc-200 p-2.5 shadow-xl"
          style={{
            backgroundColor: colors.front,
            animation: 'xg-drawer-layer 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.primary }} />
            <span className="text-[10px] font-semibold text-zinc-900">Level 2 详情</span>
          </div>
          <div className="h-1.5 w-full rounded bg-zinc-200" />
          <div className="rounded-md py-1 text-center text-[9px] font-semibold text-white" style={{ backgroundColor: colors.primary }}>
            返回上一级
          </div>
        </div>
      </div>
    ),
    getHtmlCode: (c) => `<!-- 多层叠压详情抽屉 -->
<div class="xg-layer-stage">
  <div class="xg-l1">Level 1</div>
  <div class="xg-l2">
    <strong>Level 2 详情</strong>
    <button>返回上一级</button>
  </div>
</div>

<style>
  .xg-layer-stage { position: relative; width: 280px; height: 180px; overflow: hidden; border-radius: 16px; border: 1px solid #e4e4e7; font-family: system-ui, sans-serif; }
  .xg-l1 { position: absolute; top: 10px; bottom: 10px; right: 28px; width: 150px; background: ${c.back}; border-radius: 12px 0 0 12px; padding: 12px; font-size: 11px; }
  .xg-l2 {
    position: absolute; top: 0; bottom: 0; right: 0; width: 150px;
    background: ${c.front}; padding: 14px; display: flex; flex-direction: column; justify-content: space-between;
    box-shadow: -12px 0 28px rgba(0,0,0,0.12);
    animation: xgLayerSlide 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .xg-l2 button { border: none; border-radius: 8px; padding: 7px; background: ${c.primary}; color: #fff; font-size: 11px; }
  @keyframes xgLayerSlide { 0%, 15%, 100% { transform: translateX(100%); } 35%, 72% { transform: translateX(0); } }
</style>`,
    getReactCode: (c) => `import React from 'react'

export function LayeredStackDrawer() {
  return (
    <div className="relative h-44 w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
      <div className="absolute bottom-3 right-8 top-3 w-40 rounded-l-xl p-3 text-xs" style={{ backgroundColor: '${c.back}' }}>
        Level 1
      </div>
      <div className="absolute bottom-0 right-0 top-0 flex w-40 flex-col justify-between p-4 shadow-xl" style={{ backgroundColor: '${c.front}' }}>
        <span className="text-xs font-semibold">Level 2 详情</span>
        <button className="rounded-lg py-1.5 text-xs text-white" style={{ backgroundColor: '${c.primary}' }}>
          返回上一级
        </button>
      </div>
    </div>
  )
}`,
  },
]
