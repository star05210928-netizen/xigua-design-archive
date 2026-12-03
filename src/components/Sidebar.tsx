import React, { useState } from 'react'
import {
  Layers,
  Star,
  Palette,
  LayoutGrid,
  ChevronRight,
  ChevronDown,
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
  X,
} from 'lucide-react'
import type { ArchiveItem, CategoryId } from '../types/archive'
import { ARCHIVE_ITEMS, CATEGORIES } from '../data'

export type RailView = 'all' | 'favorites' | 'customized'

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
  leftOpen: boolean
  mobileOpen: boolean
  onCloseMobile: () => void
  railView: RailView
  onChangeRailView: (view: RailView) => void
  selectedCategory: CategoryId | 'all'
  onSelectCategory: (cat: CategoryId | 'all') => void
  selectedItemId: string | null
  onSelectItem: (item: ArchiveItem, openFocusTab?: boolean) => void
  counts: Record<string, number>
  totalCount: number
  favoriteCount: number
  customizedCount: number
  favoriteIds: string[]
  customizedIds: string[]
}

export function Sidebar({
  leftOpen,
  mobileOpen,
  onCloseMobile,
  railView,
  onChangeRailView,
  selectedCategory,
  onSelectCategory,
  selectedItemId,
  onSelectItem,
  counts,
  totalCount,
  favoriteCount,
  customizedCount,
  favoriteIds,
  customizedIds,
}: SidebarProps) {
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    'ip-stickers': true,
  })

  const toggleExpand = (catId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setExpandedCats((prev) => ({ ...prev, [catId]: !prev[catId] }))
  }

  const railButtons = (
    <div className="flex w-12 shrink-0 flex-col items-center gap-2 border-r border-zinc-200/90 bg-zinc-50 py-3 dark:border-zinc-800 dark:bg-zinc-950">
      <button
        type="button"
        onClick={() => onChangeRailView('all')}
        title="全部资产库"
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition ${
          railView === 'all'
            ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
            : 'text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
        }`}
      >
        <Layers className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => onChangeRailView('favorites')}
        title="我的收藏"
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition ${
          railView === 'favorites'
            ? 'bg-amber-500 text-white shadow-xs'
            : 'text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
        }`}
      >
        <Star className="h-4 w-4" />
        {favoriteCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 font-mono text-[9px] font-bold text-white ring-2 ring-zinc-50 dark:ring-zinc-950">
            {favoriteCount}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => onChangeRailView('customized')}
        title="已自定义配色"
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition ${
          railView === 'customized'
            ? 'bg-emerald-500 text-white shadow-xs'
            : 'text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
        }`}
      >
        <Palette className="h-4 w-4" />
        {customizedCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 font-mono text-[9px] font-bold text-white ring-2 ring-zinc-50 dark:ring-zinc-950">
            {customizedCount}
          </span>
        )}
      </button>
    </div>
  )

  const explorerBody = (
    <div className="flex min-h-0 w-56 flex-1 flex-col bg-white dark:bg-[#111113]">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-zinc-200/80 px-3 dark:border-zinc-800">
        <span className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          {railView === 'all'
            ? '资源浏览器'
            : railView === 'favorites'
              ? '收藏夹'
              : '已调色组件'}
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded p-0.5 text-zinc-400 hover:text-zinc-800 lg:hidden dark:hover:text-zinc-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="xg-scrollbar min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2">
        <button
          type="button"
          onClick={() => {
            onSelectCategory('all')
            onCloseMobile()
          }}
          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
            selectedCategory === 'all'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70'
          }`}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>全部模块</span>
          </span>
          <span className="font-mono text-[10px] opacity-75">{totalCount}</span>
        </button>

        <div className="my-1.5 border-t border-zinc-100 dark:border-zinc-800/80" />

        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.iconName] ?? Sparkles
          const active = selectedCategory === cat.id
          const isExpanded = !!expandedCats[cat.id]
          const children = ARCHIVE_ITEMS.filter((item) => item.category === cat.id)

          return (
            <div key={cat.id} className="space-y-0.5">
              <div
                onClick={() => {
                  onSelectCategory(cat.id)
                  onCloseMobile()
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectCategory(cat.id)
                  }
                }}
                className={`group flex w-full cursor-pointer items-center justify-between rounded-lg px-1.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70'
                }`}
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => toggleExpand(cat.id, e)}
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded hover:bg-black/10 dark:hover:bg-white/10"
                    aria-label="展开模块组件"
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-3 w-3" />
                    ) : (
                      <ChevronRight className="h-3 w-3" />
                    )}
                  </button>
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{cat.name}</span>
                </div>
                <span className="px-1 font-mono text-[10px] opacity-70">
                  {counts[cat.id] ?? 0}
                </span>
              </div>

              {isExpanded && (
                <div className="ml-3.5 space-y-0.5 border-l border-zinc-200 pl-2 dark:border-zinc-800">
                  {children.map((child) => {
                    const isItemSelected = selectedItemId === child.id
                    const isFav = favoriteIds.includes(child.id)
                    const isCust = customizedIds.includes(child.id)
                    return (
                      <button
                        key={child.id}
                        type="button"
                        onClick={() => {
                          onSelectItem(child, false)
                          onCloseMobile()
                        }}
                        onDoubleClick={() => onSelectItem(child, true)}
                        className={`flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-[11px] transition ${
                          isItemSelected
                            ? 'bg-emerald-500/12 font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                        }`}
                      >
                        <span className="truncate">{child.name}</span>
                        <span className="ml-1 flex shrink-0 items-center gap-1">
                          {isCust && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                          {isFav && <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 底部 IP 替换提示 */}
      <div className="shrink-0 border-t border-zinc-200/80 p-2.5 dark:border-zinc-800">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-2.5 py-2 text-[10px] leading-relaxed text-zinc-600 dark:bg-emerald-500/10 dark:text-zinc-300">
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            🍉 IP 表情槽位已就绪
          </span>
          <p className="mt-0.5 opacity-85">支持随时替换为你的专属 IP 动态形象。</p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* 桌面端左侧栏 */}
      <aside className="hidden h-full shrink-0 border-r border-zinc-200/90 lg:flex dark:border-zinc-800">
        {railButtons}
        {leftOpen && explorerBody}
      </aside>

      {/* 移动端滑出抽屉 */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-zinc-950/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        >
          <div
            className="flex h-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {railButtons}
            {explorerBody}
          </div>
        </div>
      )}
    </>
  )
}
