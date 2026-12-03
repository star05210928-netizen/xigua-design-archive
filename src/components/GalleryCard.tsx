import { ArrowUpRight } from 'lucide-react'
import type { ArchiveItem, ColorMap } from '../types/archive'
import { CATEGORIES } from '../data'

interface GalleryCardProps {
  item: ArchiveItem
  colors: ColorMap
  paused: boolean
  onSelect: () => void
}

export function GalleryCard({ item, colors, paused, onSelect }: GalleryCardProps) {
  const categoryName = CATEGORIES.find((c) => c.id === item.category)?.name ?? item.category

  const stageBgClass =
    item.previewBg === 'dark'
      ? 'bg-zinc-950 text-white'
      : item.previewBg === 'grid'
        ? 'xg-dot-grid bg-zinc-50 dark:bg-zinc-900/70'
        : 'bg-zinc-50/90 dark:bg-zinc-900/60'

  return (
    <article
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800/90 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      {/* 实时动图舞台 */}
      <div
        className={`relative flex h-52 w-full items-center justify-center overflow-hidden border-b border-zinc-100 p-4 dark:border-zinc-800/80 ${stageBgClass}`}
      >
        <div className="pointer-events-none select-none transition-transform duration-300 group-hover:scale-[1.03]">
          {item.renderPreview(colors, { paused })}
        </div>

        {/* 左上角 LIVE 动图标签 */}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-white/80 px-2 py-0.5 text-[10px] font-medium text-zinc-600 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              paused ? 'bg-zinc-400' : 'animate-pulse bg-emerald-500'
            }`}
          />
          LIVE
        </span>

        {/* 悬停胶囊提示 */}
        <div className="absolute bottom-3 right-3 translate-y-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-2.5 py-1 text-[10px] font-medium text-white shadow-md dark:bg-white dark:text-zinc-900">
            调色 & 获取代码
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* 卡片元信息 */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {item.name}
              </h3>
              <p className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                {item.enName}
              </p>
            </div>
            <span className="shrink-0 rounded-lg bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {categoryName}
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {item.description}
          </p>
        </div>

        {/* 底部色点 + 标签 */}
        <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 dark:border-zinc-800/80">
          <div className="flex items-center gap-1">
            {item.colorSlots.map((slot) => (
              <span
                key={slot.key}
                title={`${slot.label}: ${colors[slot.key] ?? slot.defaultHex}`}
                className="h-3.5 w-3.5 rounded-full border border-black/10 dark:border-white/15"
                style={{ backgroundColor: colors[slot.key] ?? slot.defaultHex }}
              />
            ))}
          </div>
          <div className="flex gap-1">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:bg-zinc-800/80 dark:text-zinc-400"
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
