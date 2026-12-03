import { useEffect, useMemo, useState } from 'react'
import { LayoutGrid, Rows3, Columns3, X } from 'lucide-react'
import { ARCHIVE_ITEMS, CATEGORIES } from './data'
import type { ArchiveItem, CategoryId, ColorMap } from './types/archive'
import { getDefaultColorMap } from './utils/color'
import { Header } from './components/Header'
import { Sidebar, type RailView } from './components/Sidebar'
import { GalleryCard } from './components/GalleryCard'
import { FocusCanvas } from './components/FocusCanvas'
import { InspectorDock } from './components/InspectorDock'
import { StatusBar } from './components/StatusBar'

function loadStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all')
  const [railView, setRailView] = useState<RailView>('all')
  const [search, setSearch] = useState('')
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('xg-theme') === 'dark'
  })
  const [isPaused, setIsPaused] = useState(false)
  const [globalAccent, setGlobalAccent] = useState<string | null>(null)
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(true)
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false)
  const [mobileRightOpen, setMobileRightOpen] = useState(false)
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable')

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadStorage<string[]>('xg-favorites', []),
  )
  const [customColorsById, setCustomColorsById] = useState<Record<string, ColorMap>>(() =>
    loadStorage<Record<string, ColorMap>>('xg-custom-colors', {}),
  )

  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    ARCHIVE_ITEMS[0]?.id ?? null,
  )
  const [openTabIds, setOpenTabIds] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<'gallery' | string>('gallery')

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

  useEffect(() => {
    try {
      localStorage.setItem('xg-favorites', JSON.stringify(favoriteIds))
    } catch {
      // ignore storage error
    }
  }, [favoriteIds])

  useEffect(() => {
    try {
      localStorage.setItem('xg-custom-colors', JSON.stringify(customColorsById))
    } catch {
      // ignore storage error
    }
  }, [customColorsById])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable
      if (isTyping) return

      if (e.key === '[') {
        e.preventDefault()
        setLeftOpen((v) => !v)
      } else if (e.key === ']') {
        e.preventDefault()
        setRightOpen((v) => !v)
      } else if (e.code === 'Space') {
        e.preventDefault()
        setIsPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const item of ARCHIVE_ITEMS) {
      map[item.category] = (map[item.category] ?? 0) + 1
    }
    return map
  }, [])

  const customizedIds = useMemo(() => Object.keys(customColorsById), [customColorsById])

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return ARCHIVE_ITEMS.filter((item) => {
      if (railView === 'favorites' && !favoriteIds.includes(item.id)) return false
      if (railView === 'customized' && !customizedIds.includes(item.id)) return false
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.enName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [railView, favoriteIds, customizedIds, selectedCategory, search])

  const selectedItem = useMemo(
    () => ARCHIVE_ITEMS.find((i) => i.id === selectedItemId) ?? null,
    [selectedItemId],
  )

  const focusTabItem = useMemo(
    () =>
      activeTab === 'gallery'
        ? null
        : (ARCHIVE_ITEMS.find((i) => i.id === activeTab) ?? null),
    [activeTab],
  )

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

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const openFocusTab = (item: ArchiveItem) => {
    setSelectedItemId(item.id)
    setOpenTabIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]))
    setActiveTab(item.id)
  }

  const closeFocusTab = (id: string) => {
    setOpenTabIds((prev) => {
      const next = prev.filter((t) => t !== id)
      if (activeTab === id) {
        setActiveTab(next.length > 0 ? next[next.length - 1] : 'gallery')
      }
      return next
    })
  }

  const handleSelectItem = (item: ArchiveItem, openTab = false) => {
    setSelectedItemId(item.id)
    if (openTab) {
      openFocusTab(item)
    } else if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileRightOpen(true)
    }
  }

  const breadcrumbCategory =
    railView === 'favorites'
      ? '我的收藏'
      : railView === 'customized'
        ? '已调色组件'
        : selectedCategory === 'all'
          ? '全部模块'
          : (CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? '全部模块')

  return (
    <div
      className={`flex h-screen w-screen flex-col overflow-hidden bg-[#F4F4F5] dark:bg-[#09090B] ${
        isPaused ? 'xg-paused' : ''
      }`}
    >
      <Header
        search={search}
        onSearchChange={setSearch}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused((p) => !p)}
        globalAccent={globalAccent}
        onSelectGlobalAccent={setGlobalAccent}
        leftOpen={leftOpen}
        onToggleLeft={() => setLeftOpen((v) => !v)}
        rightOpen={rightOpen}
        onToggleRight={() => setRightOpen((v) => !v)}
        onOpenMobileSidebar={() => setMobileLeftOpen(true)}
        breadcrumbCategory={breadcrumbCategory}
        breadcrumbItem={selectedItem?.name}
      />

      {/* 三栏主体 */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar
          leftOpen={leftOpen}
          mobileOpen={mobileLeftOpen}
          onCloseMobile={() => setMobileLeftOpen(false)}
          railView={railView}
          onChangeRailView={(view) => {
            setRailView(view)
            setActiveTab('gallery')
          }}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat)
            setActiveTab('gallery')
          }}
          selectedItemId={selectedItemId}
          onSelectItem={handleSelectItem}
          counts={counts}
          totalCount={ARCHIVE_ITEMS.length}
          favoriteCount={favoriteIds.length}
          customizedCount={customizedIds.length}
          favoriteIds={favoriteIds}
          customizedIds={customizedIds}
        />

        {/* 中央多标签工作区 */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#F4F4F5] dark:bg-[#09090B]">
          {/* 多标签栏 */}
          <div className="flex h-9 shrink-0 items-center justify-between border-b border-zinc-200/90 bg-zinc-50 px-2 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="xg-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('gallery')}
                className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition ${
                  activeTab === 'gallery'
                    ? 'bg-white text-zinc-900 shadow-xs ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-800'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5 text-emerald-500" />
                <span>动图画廊</span>
                <span className="font-mono text-[10px] opacity-60">{filteredItems.length}</span>
              </button>

              {openTabIds.map((tabId) => {
                const tabItem = ARCHIVE_ITEMS.find((i) => i.id === tabId)
                if (!tabItem) return null
                const isTabActive = activeTab === tabId
                return (
                  <div
                    key={tabId}
                    onClick={() => {
                      setActiveTab(tabId)
                      setSelectedItemId(tabId)
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setActiveTab(tabId)
                        setSelectedItemId(tabId)
                      }
                    }}
                    className={`group inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition ${
                      isTabActive
                        ? 'bg-white text-zinc-900 shadow-xs ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-800'
                        : 'text-zinc-500 hover:bg-zinc-200/50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    <span className="max-w-28 truncate">{tabItem.name}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        closeFocusTab(tabId)
                      }}
                      className="rounded p-0.5 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                      aria-label={`关闭 ${tabItem.name}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )
              })}
            </div>

            {/* 画廊密度切换 */}
            {activeTab === 'gallery' && (
              <div className="ml-2 flex shrink-0 items-center rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setDensity('comfortable')}
                  title="舒适卡片视图"
                  className={`flex h-5 w-6 items-center justify-center rounded ${
                    density === 'comfortable'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <Columns3 className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setDensity('compact')}
                  title="紧凑网格视图"
                  className={`flex h-5 w-6 items-center justify-center rounded ${
                    density === 'compact'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <Rows3 className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          {/* 画布内容区 */}
          {activeTab === 'gallery' ? (
            <div className="xg-scrollbar min-h-0 flex-1 overflow-y-auto p-4">
              {filteredItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    当前筛选条件下暂无组件
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('')
                      setSelectedCategory('all')
                      setRailView('all')
                    }}
                    className="mt-3 rounded-xl bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                  >
                    重置筛选条件
                  </button>
                </div>
              ) : (
                <div
                  className={`grid gap-3.5 ${
                    density === 'compact'
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  }`}
                >
                  {filteredItems.map((item) => (
                    <GalleryCard
                      key={item.id}
                      item={item}
                      colors={resolveColors(item)}
                      paused={isPaused}
                      isSelected={selectedItemId === item.id}
                      isFavorite={favoriteIds.includes(item.id)}
                      isCustomized={customizedIds.includes(item.id)}
                      density={density}
                      onSelect={() => handleSelectItem(item, false)}
                      onOpenTab={() => openFocusTab(item)}
                      onToggleFavorite={() => toggleFavorite(item.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : focusTabItem ? (
            <div className="min-h-0 flex-1 overflow-hidden">
              <FocusCanvas
                item={focusTabItem}
                colors={resolveColors(focusTabItem)}
                globalPaused={isPaused}
                isFavorite={favoriteIds.includes(focusTabItem.id)}
                onToggleFavorite={() => toggleFavorite(focusTabItem.id)}
                onBackToGallery={() => setActiveTab('gallery')}
              />
            </div>
          ) : null}
        </main>

        {/* 右侧常驻检查器 */}
        <InspectorDock
          item={selectedItem}
          colors={selectedItem ? resolveColors(selectedItem) : {}}
          rightOpen={rightOpen}
          mobileOpen={mobileRightOpen}
          isFavorite={selectedItem ? favoriteIds.includes(selectedItem.id) : false}
          globalPaused={isPaused}
          onCloseMobile={() => setMobileRightOpen(false)}
          onUpdateColors={(next) => {
            if (!selectedItem) return
            setCustomColorsById((prev) => ({ ...prev, [selectedItem.id]: next }))
          }}
          onResetColors={() => {
            if (!selectedItem) return
            setCustomColorsById((prev) => {
              const copy = { ...prev }
              delete copy[selectedItem.id]
              return copy
            })
          }}
          onToggleFavorite={() => {
            if (selectedItem) toggleFavorite(selectedItem.id)
          }}
          onOpenFocusTab={() => {
            if (selectedItem) {
              openFocusTab(selectedItem)
              setMobileRightOpen(false)
            }
          }}
        />
      </div>

      <StatusBar
        visibleCount={filteredItems.length}
        totalCount={ARCHIVE_ITEMS.length}
        favoriteCount={favoriteIds.length}
        customizedCount={customizedIds.length}
        selectedItem={selectedItem}
        selectedColors={selectedItem ? resolveColors(selectedItem) : {}}
        isPaused={isPaused}
      />
    </div>
  )
}
