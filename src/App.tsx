import { useEffect, useMemo, useState } from 'react'
import { ARCHIVE_ITEMS, CATEGORIES } from './data'
import type { ArchiveItem, CategoryId, ColorMap } from './types/archive'
import { getDefaultColorMap } from './utils/color'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { GalleryCard } from './components/GalleryCard'
import { InspectorModal } from './components/InspectorModal'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all')
  const [search, setSearch] = useState('')
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('xg-theme') === 'dark'
  })
  const [isPaused, setIsPaused] = useState(false)
  const [globalAccent, setGlobalAccent] = useState<string | null>(null)
  const [customColorsById, setCustomColorsById] = useState<Record<string, ColorMap>>({})
  const [activeItem, setActiveItem] = useState<ArchiveItem | null>(null)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('xg-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('xg-theme', 'light')
    }
  }, [isDark])

  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const item of ARCHIVE_ITEMS) {
      map[item.category] = (map[item.category] ?? 0) + 1
    }
    return map
  }, [])

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return ARCHIVE_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.enName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, search])

  const resolveColors = (item: ArchiveItem): ColorMap => {
    const defaults = getDefaultColorMap(item.colorSlots)
    const custom = customColorsById[item.id] ?? {}
    const merged: ColorMap = { ...defaults, ...custom }
    if (globalAccent && !customColorsById[item.id]) {
      const firstKey = item.colorSlots[0]?.key
      if (firstKey) merged[firstKey] = globalAccent
    }
    return merged
  }

  const activeCategoryMeta =
    selectedCategory === 'all' ? null : CATEGORIES.find((c) => c.id === selectedCategory)

  return (
    <div className={`min-h-screen ${isPaused ? 'xg-paused' : ''}`}>
      <Header
        search={search}
        onSearchChange={setSearch}
        totalCount={ARCHIVE_ITEMS.length}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused((p) => !p)}
        globalAccent={globalAccent}
        onSelectGlobalAccent={setGlobalAccent}
      />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
        {/* 极简工作室导览横幅 */}
        <section className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center dark:border-zinc-800/80 dark:bg-zinc-900/70">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span>✦ 11 大 UI 资产模块</span>
              <span>·</span>
              <span>实时动效墙</span>
              <span>·</span>
              <span>HTML & React 双代码导出</span>
            </div>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-zinc-900 sm:text-xl dark:text-zinc-100">
              {activeCategoryMeta ? activeCategoryMeta.name : '全部动态组件与设计资产'}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : '点击任意动态组件卡片即可打开 Studio 检查器：实时编辑配色并复制完整可执行代码。'}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
              显示 {filteredItems.length} / {ARCHIVE_ITEMS.length}
            </span>
          </div>
        </section>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <Sidebar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            counts={counts}
            totalCount={ARCHIVE_ITEMS.length}
          />

          <div className="flex-1">
            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 py-20 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  没有找到匹配 “{search}” 的组件
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory('all')
                  }}
                  className="mt-3 rounded-xl bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                  查看全部组件
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    colors={resolveColors(item)}
                    paused={isPaused}
                    onSelect={() => setActiveItem(item)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <InspectorModal
        item={activeItem}
        initialColors={activeItem ? resolveColors(activeItem) : {}}
        onUpdateColors={(next) => {
          if (!activeItem) return
          setCustomColorsById((prev) => ({ ...prev, [activeItem.id]: next }))
        }}
        onResetColors={() => {
          if (!activeItem) return
          setCustomColorsById((prev) => {
            const copy = { ...prev }
            delete copy[activeItem.id]
            return copy
          })
        }}
        onClose={() => setActiveItem(null)}
      />
    </div>
  )
}
