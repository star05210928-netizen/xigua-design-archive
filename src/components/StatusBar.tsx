import type { ArchiveItem, ColorMap } from '../types/archive'

interface StatusBarProps {
  visibleCount: number
  totalCount: number
  favoriteCount: number
  customizedCount: number
  selectedItem: ArchiveItem | null
  selectedColors: ColorMap
  isPaused: boolean
}

export function StatusBar({
  visibleCount,
  totalCount,
  favoriteCount,
  customizedCount,
  selectedItem,
  selectedColors,
  isPaused,
}: StatusBarProps) {
  const primarySlot = selectedItem?.colorSlots[0]
  const primaryHex = primarySlot
    ? (selectedColors[primarySlot.key] ?? primarySlot.defaultHex)
    : '#10B981'

  return (
    <footer className="flex h-7 shrink-0 items-center justify-between border-t border-zinc-200/90 bg-zinc-50 px-3 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="flex items-center gap-3 overflow-hidden">
        <span className="flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
          <span
            className={`h-2 w-2 rounded-full ${
              isPaused ? 'bg-amber-400' : 'bg-emerald-500'
            }`}
          />
          {isPaused ? '动效已暂停' : '工作台就绪'}
        </span>
        <span className="hidden sm:inline">
          资产 {visibleCount}/{totalCount}
        </span>
        <span className="hidden md:inline">收藏 {favoriteCount}</span>
        <span className="hidden md:inline">已调色 {customizedCount}</span>
      </div>

      <div className="flex items-center gap-3">
        {selectedItem && (
          <span className="hidden items-center gap-1.5 font-mono text-[10px] sm:flex">
            <span
              className="inline-block h-2.5 w-2.5 rounded-xs border border-black/15 dark:border-white/20"
              style={{ backgroundColor: primaryHex }}
            />
            <span>{selectedItem.id}</span>
            <span className="opacity-60">{primaryHex}</span>
          </span>
        )}
        <div className="hidden items-center gap-2 font-mono text-[10px] text-zinc-400 lg:flex">
          <span>[ 左栏</span>
          <span>] 检查器</span>
          <span>Space 暂停</span>
          <span>⌘K 搜索</span>
        </div>
      </div>
    </footer>
  )
}
