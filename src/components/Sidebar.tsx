import React from 'react'
import {
  LayoutGrid,
  Palette,
  Sparkles,
  CreditCard,
  PanelLeft,
  Wand2,
  Loader2,
  Smile,
  PanelRight,
  PenTool,
  MousePointerClick,
  AppWindow,
} from 'lucide-react'
import type { CategoryId } from '../types/archive'
import { CATEGORIES } from '../data'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette,
  Sparkles,
  CreditCard,
  PanelLeft,
  Wand2,
  Loader2,
  Smile,
  PanelRight,
  PenTool,
  MousePointerClick,
  AppWindow,
}

interface SidebarProps {
  selectedCategory: CategoryId | 'all'
  onSelectCategory: (cat: CategoryId | 'all') => void
  counts: Record<string, number>
  totalCount: number
}

export function Sidebar({
  selectedCategory,
  onSelectCategory,
  counts,
  totalCount,
}: SidebarProps) {
  return (
    <>
      {/* 移动端横向胶囊导航 */}
      <div className="xg-scrollbar mb-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            selectedCategory === 'all'
              ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
              : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          全部 ({totalCount})
        </button>
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              {cat.name} ({counts[cat.id] ?? 0})
            </button>
          )
        })}
      </div>

      {/* 桌面端粘性左侧栏 */}
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-22 space-y-4">
          <nav className="space-y-1 rounded-2xl border border-zinc-200/80 bg-white/90 p-2.5 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/80">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutGrid className="h-4 w-4" />
                <span>全部模块</span>
              </span>
              <span className="font-mono text-[11px] opacity-75">{totalCount}</span>
            </button>

            <div className="my-1.5 border-t border-zinc-100 dark:border-zinc-800" />

            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.iconName] ?? Sparkles
              const active = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{cat.name}</span>
                  </span>
                  <span className="font-mono text-[11px] opacity-70">{counts[cat.id] ?? 0}</span>
                </button>
              )
            })}
          </nav>

          {/* 专属 IP 替换提示卡 */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-[11px] leading-relaxed text-zinc-600 dark:bg-emerald-500/10 dark:text-zinc-300">
            <div className="mb-1 font-semibold text-emerald-700 dark:text-emerald-400">
              🍉 专属 IP 表情槽位已就绪
            </div>
            当前内置原创可调色“小西瓜”动态表情；后续发来你的 IP 形象后，可直接替换
            <code className="mx-1 rounded bg-black/5 px-1 py-0.5 font-mono text-[10px] dark:bg-white/10">
              ipStickers.tsx
            </code>
            无缝继承调色与导出。
          </div>
        </div>
      </aside>
    </>
  )
}
