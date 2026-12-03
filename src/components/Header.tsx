import { useEffect, useRef } from 'react'
import {
  Search,
  X,
  Sun,
  Moon,
  Pause,
  Play,
  Github,
  RotateCcw,
  PanelLeft,
  PanelRight,
  Menu,
  ChevronRight,
} from 'lucide-react'
import { GLOBAL_ACCENTS } from '../data'

interface HeaderProps {
  search: string
  onSearchChange: (val: string) => void
  isDark: boolean
  onToggleTheme: () => void
  isPaused: boolean
  onTogglePause: () => void
  globalAccent: string | null
  onSelectGlobalAccent: (hex: string | null) => void
  leftOpen: boolean
  onToggleLeft: () => void
  rightOpen: boolean
  onToggleRight: () => void
  onOpenMobileSidebar: () => void
  breadcrumbCategory: string
  breadcrumbItem?: string
}

export function Header({
  search,
  onSearchChange,
  isDark,
  onToggleTheme,
  isPaused,
  onTogglePause,
  globalAccent,
  onSelectGlobalAccent,
  leftOpen,
  onToggleLeft,
  rightOpen,
  onToggleRight,
  onOpenMobileSidebar,
  breadcrumbCategory,
  breadcrumbItem,
}: HeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="z-30 flex h-12 shrink-0 items-center justify-between gap-2 border-b border-zinc-200/90 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950">
      {/* 左侧品牌 + 面包屑 */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          aria-label="打开资源树"
        >
          <Menu className="h-3.5 w-3.5" />
        </button>

        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 shadow-xs dark:border dark:border-zinc-700">
          <svg viewBox="0 0 64 64" className="h-5 w-5">
            <path
              d="M12 23a6 6 0 0 1 6-6h11l4 5h17a4 4 0 0 1 4 4v21a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V23Z"
              fill="#10B981"
            />
            <path d="M20 31h24a12 12 0 0 1-24 0Z" fill="#FB7185" />
          </svg>
        </div>

        <span className="truncate text-xs font-bold tracking-tight text-zinc-900 sm:text-sm dark:text-zinc-100">
          西瓜的设计档案袋
        </span>

        {/* 路径面包屑 */}
        <div className="hidden items-center gap-1 text-[11px] text-zinc-400 md:flex">
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="truncate font-medium text-zinc-600 dark:text-zinc-300">
            {breadcrumbCategory}
          </span>
          {breadcrumbItem && (
            <>
              <ChevronRight className="h-3 w-3 shrink-0" />
              <span className="max-w-36 truncate rounded-md bg-zinc-100 px-1.5 py-0.5 font-medium text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                {breadcrumbItem}
              </span>
            </>
          )}
        </div>
      </div>

      {/* 中央紧凑搜索 */}
      <div className="relative max-w-xs flex-1 sm:max-w-sm">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
        <input
          ref={inputRef}
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="检索组件、动效、标签..."
          className="h-7 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-12 text-xs text-zinc-900 outline-none transition focus:border-emerald-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-emerald-500"
        />
        {search ? (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            aria-label="清空搜索"
          >
            <X className="h-3 w-3" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-1.5 top-1/2 hidden -translate-y-1/2 rounded border border-zinc-200 bg-white px-1 py-0.2 font-mono text-[9px] text-zinc-400 sm:inline-block dark:border-zinc-700 dark:bg-zinc-800">
            ⌘K
          </kbd>
        )}
      </div>

      {/* 右侧工作台控制组 */}
      <div className="flex items-center gap-1.5">
        {/* 联动调色 */}
        <div className="hidden items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2 py-1 xl:flex dark:border-zinc-800 dark:bg-zinc-900">
          <span className="mr-1 text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
            联动调色
          </span>
          {GLOBAL_ACCENTS.map((item) => {
            const active = globalAccent === item.hex
            return (
              <button
                key={item.hex}
                type="button"
                title={item.name}
                onClick={() => onSelectGlobalAccent(active ? null : item.hex)}
                className={`h-3.5 w-3.5 rounded-full transition-transform hover:scale-125 ${
                  active
                    ? 'ring-2 ring-zinc-900 ring-offset-1 dark:ring-white dark:ring-offset-zinc-900'
                    : ''
                }`}
                style={{ backgroundColor: item.hex }}
              />
            )
          })}
          {globalAccent && (
            <button
              type="button"
              onClick={() => onSelectGlobalAccent(null)}
              title="还原默认"
              className="ml-0.5 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          title={isPaused ? '播放全部动效 (Space)' : '暂停全部动效 (Space)'}
          className="flex h-7 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span className="hidden sm:inline">{isPaused ? '播放' : '暂停'}</span>
        </button>

        {/* 左栏 / 右栏折叠 */}
        <div className="hidden items-center rounded-lg border border-zinc-200 bg-white p-0.5 lg:flex dark:border-zinc-800 dark:bg-zinc-900">
          <button
            type="button"
            onClick={onToggleLeft}
            title="切换左侧资源树 ([)"
            className={`flex h-6 w-6 items-center justify-center rounded-md transition ${
              leftOpen
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
            }`}
          >
            <PanelLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleRight}
            title="切换右侧检查器 (])"
            className={`flex h-6 w-6 items-center justify-center rounded-md transition ${
              rightOpen
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
            }`}
          >
            <PanelRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? '切换浅色工作台' : '切换深色工作台'}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <a
          href="https://github.com/star05210928-netizen/xigua-design-archive"
          target="_blank"
          rel="noreferrer"
          title="GitHub 仓库"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <Github className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  )
}
