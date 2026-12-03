import { useEffect, useRef } from 'react'
import { Search, X, Sun, Moon, Pause, Play, Github, RotateCcw } from 'lucide-react'
import { GLOBAL_ACCENTS } from '../data'

interface HeaderProps {
  search: string
  onSearchChange: (val: string) => void
  totalCount: number
  isDark: boolean
  onToggleTheme: () => void
  isPaused: boolean
  onTogglePause: () => void
  globalAccent: string | null
  onSelectGlobalAccent: (hex: string | null) => void
}

export function Header({
  search,
  onSearchChange,
  totalCount,
  isDark,
  onToggleTheme,
  isPaused,
  onTogglePause,
  globalAccent,
  onSelectGlobalAccent,
}: HeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* 品牌 Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-900 shadow-xs dark:border-zinc-700">
            <svg viewBox="0 0 64 64" className="h-7 w-7">
              <path
                d="M12 23a6 6 0 0 1 6-6h11l4 5h17a4 4 0 0 1 4 4v21a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V23Z"
                fill="#10B981"
              />
              <path d="M20 31h24a12 12 0 0 1-24 0Z" fill="#FB7185" />
              <circle cx="27" cy="35" r="1.5" fill="#18181B" />
              <circle cx="32" cy="37" r="1.5" fill="#18181B" />
              <circle cx="37" cy="35" r="1.5" fill="#18181B" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold tracking-tight text-zinc-900 sm:text-base dark:text-zinc-100">
                西瓜的设计档案袋
              </h1>
              <span className="hidden rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 sm:inline-block dark:text-emerald-400">
                {totalCount} ASSETS
              </span>
            </div>
            <p className="hidden text-[11px] text-zinc-500 md:block dark:text-zinc-400">
              Xigua Design Archive · 实时动图墙 · 调色即导出代码
            </p>
          </div>
        </div>

        {/* 搜索框 */}
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索组件、动效、标签..."
            className="h-9 w-full rounded-xl border border-zinc-200/90 bg-zinc-50/80 pl-9 pr-14 text-xs text-zinc-900 outline-none transition focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              aria-label="清空搜索"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block dark:border-zinc-700 dark:bg-zinc-800">
              ⌘K
            </kbd>
          )}
        </div>

        {/* 右侧工具组 */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* 全局主色联动点 */}
          <div className="hidden items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1.5 lg:flex dark:border-zinc-800 dark:bg-zinc-900/70">
            <span className="mr-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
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
                  className={`h-4 w-4 rounded-full transition-transform hover:scale-125 ${
                    active ? 'ring-2 ring-zinc-900 ring-offset-1 dark:ring-white dark:ring-offset-zinc-900' : ''
                  }`}
                  style={{ backgroundColor: item.hex }}
                />
              )
            })}
            {globalAccent && (
              <button
                type="button"
                onClick={() => onSelectGlobalAccent(null)}
                title="还原各组件默认颜色"
                className="ml-0.5 rounded p-0.5 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onTogglePause}
            title={isPaused ? '恢复全部动效播放' : '暂停全部动效'}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-2.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isPaused ? '播放' : '暂停'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? '切换浅色模式' : '切换深色模式'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="https://github.com/star05210928-netizen/xigua-design-archive"
            target="_blank"
            rel="noreferrer"
            title="GitHub 仓库"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}
