import { Maximize2, Star } from 'lucide-react'
import type { ArchiveItem, ColorMap } from '../types/archive'
import { CATEGORIES } from '../data'

interface GalleryCardProps {
  item: ArchiveItem
  colors: ColorMap
  paused: boolean
  isSelected: boolean
  isFavorite: boolean
  isCustomized: boolean
  density: 'comfortable' | 'compact'
  onSelect: () => void
  onOpenTab: () => void
  onToggleFavorite: () => void
}

export function GalleryCard({
  item,
  colors,
  paused,
  isSelected,
  isFavorite,
  isCustomized,
  density,
  onSelect,
  onOpenTab,
  onToggleFavorite,
}: GalleryCardProps) {
  const categoryName = CATEGORIES.find((c) => c.id === item.category)?.name ?? item.category

  const stageBgClass =
    item.previewBg === 'dark'
      ? 'bg-zinc-950 text-white'
      : item.previewBg === 'grid'
        ? 'xg-dot-grid bg-zinc-50 dark:bg-zinc-900/70'
        : 'bg-zinc-50/90 dark:bg-zinc-900/60'

  const stageHeight = density === 'compact' ? 'h-40' : 'h-48'

  return (
    <article
      onClick={onSelect}
      onDoubleClick={onOpenTab}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-150 dark:bg-zinc-900 ${
        isSelected
          ? 'border-emerald-500 ring-2 ring-emerald-500/35 shadow-md'
          : 'border-zinc-200/85 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-700'
      }`}
    >
      {/* 实时动图舞台 */}
      <div
        className={`relative flex ${stageHeight} w-full items-center justify-center overflow-hidden border-b border-zinc-100 p-4 dark:border-zinc-800/80 ${stageBgClass}`}
      >
        <div
          className={`pointer-events-none select-none transition-transform duration-300 group-hover:scale-[1.03] ${
            density === 'compact' ? 'scale-90' : ''
          }`}
        >
          {item.renderPreview(colors, { paused })}
        </div>

        {/* 左上角 LIVE / 选中状态 */}
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-white/85 px-2 py-0.5 text-[10px] font-medium text-zinc-600 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/85 dark:text-zinc-300">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              paused ? 'bg-zinc-400' : 'animate-pulse bg-emerald-500'
            }`}
          />
          {isSelected ? '检查中' : 'LIVE'}
        </span>

        {/* 右上角快捷工具 */}
        <div className="absolute right-2.5 top-2.5 flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite()
            }}
            title={isFavorite ? '取消收藏' : '收藏组件'}
            className={`flex h-6 w-6 items-center justify-center rounded-lg border backdrop-blur-md transition ${
              isFavorite
                ? 'border-amber-400/50 bg-amber-400/20 text-amber-500'
                : 'border-black/5 bg-white/80 text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-amber-500 dark:border-white/10 dark:bg-zinc-900/80'
            }`}
          >
            <Star className={`h-3 w-3 ${isFavorite ? 'fill-amber-400' : ''}`} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onOpenTab()
            }}
            title="在中央专注画布打开"
            className="flex h-6 w-6 items-center justify-center rounded-lg border border-black/5 bg-white/80 text-zinc-500 opacity-0 backdrop-blur-md transition group-hover:opacity-100 hover:text-zinc-900 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:text-white"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* 卡片元信息 */}
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-xs font-semibold text-zinc-900 sm:text-sm dark:text-zinc-100">
                {item.name}
              </h3>
              <p className="truncate text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                {item.enName}
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {categoryName}
            </span>
          </div>
          {density === 'comfortable' && (
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {item.description}
            </p>
          )}
        </div>

        {/* 底部色点 + 状态 */}
        <div className="mt-2.5 flex items-center justify-between border-t border-zinc-100 pt-2 dark:border-zinc-800/80">
          <div className="flex items-center gap-1">
            {item.colorSlots.map((slot) => (
              <span
                key={slot.key}
                title={`${slot.label}: ${colors[slot.key] ?? slot.defaultHex}`}
                className="h-3 w-3 rounded-full border border-black/10 dark:border-white/15"
                style={{ backgroundColor: colors[slot.key] ?? slot.defaultHex }}
              />
            ))}
            {isCustomized && (
              <span className="ml-1 rounded bg-emerald-500/10 px-1 py-0.2 text-[9px] font-medium text-emerald-600 dark:text-emerald-400">
                已调色
              </span>
            )}
          </div>
          <div className="flex gap-1">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:bg-zinc-800/80 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
