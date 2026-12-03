import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  Download,
  Maximize2,
  Palette,
  RotateCcw,
  Star,
  X,
} from 'lucide-react'
import type { ArchiveItem, ColorMap } from '../types/archive'
import { CATEGORIES } from '../data'
import {
  buildCssVarsSnippet,
  getDefaultColorMap,
  isValidHex,
  normalizeHex,
} from '../utils/color'
import { highlightCode } from '../utils/highlight'

interface InspectorDockProps {
  item: ArchiveItem | null
  colors: ColorMap
  rightOpen: boolean
  mobileOpen: boolean
  isFavorite: boolean
  globalPaused: boolean
  onCloseMobile: () => void
  onUpdateColors: (next: ColorMap) => void
  onResetColors: () => void
  onToggleFavorite: () => void
  onOpenFocusTab: () => void
}

const QUICK_SWATCHES = ['#10B981', '#FB7185', '#6366F1', '#0EA5E9', '#F59E0B', '#A855F7']

export function InspectorDock({
  item,
  colors,
  rightOpen,
  mobileOpen,
  isFavorite,
  globalPaused,
  onCloseMobile,
  onUpdateColors,
  onResetColors,
  onToggleFavorite,
  onOpenFocusTab,
}: InspectorDockProps) {
  const [dockMode, setDockMode] = useState<'split' | 'colors' | 'code'>('split')
  const [codeTab, setCodeTab] = useState<'html' | 'react'>('html')
  const [copiedType, setCopiedType] = useState<'code' | 'css' | null>(null)
  const [hexDrafts, setHexDrafts] = useState<Record<string, string>>({})

  useEffect(() => {
    setHexDrafts(colors)
  }, [item?.id, colors])

  const activeCode = useMemo(() => {
    if (!item) return ''
    return codeTab === 'html' ? item.getHtmlCode(colors) : item.getReactCode(colors)
  }, [item, codeTab, colors])

  const highlighted = useMemo(() => highlightCode(activeCode), [activeCode])

  const handleCopy = async (text: string, type: 'code' | 'css') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 1600)
    } catch {
      // 忽略剪贴板受限
    }
  }

  const handleDownloadHtml = () => {
    if (!item) return
    const htmlDoc = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${item.name} - 西瓜的设计档案袋</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #FAFAFA; }
  </style>
</head>
<body>
${item.getHtmlCode(colors)}
</body>
</html>`
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${item.id}.html`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleColorInput = (key: string, val: string) => {
    setHexDrafts((prev) => ({ ...prev, [key]: val }))
    if (isValidHex(val)) {
      onUpdateColors({
        ...colors,
        [key]: normalizeHex(val),
      })
    }
  }

  const handleReset = () => {
    if (!item) return
    setHexDrafts(getDefaultColorMap(item.colorSlots))
    onResetColors()
  }

  const dockContent = !item ? (
    <div className="flex h-full flex-col items-center justify-center p-6 text-center text-xs text-zinc-400">
      点击画廊中任意组件即可检查属性并实时编辑配色
    </div>
  ) : (
    <div className="flex h-full min-h-0 flex-col bg-white dark:bg-[#111113]">
      {/* 检查器头部 */}
      <div className="shrink-0 border-b border-zinc-200/80 px-4 py-3 dark:border-zinc-800">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                {CATEGORIES.find((c) => c.id === item.category)?.name ?? item.category}
              </span>
              <span className="truncate font-mono text-[10px] text-zinc-400">{item.id}</span>
            </div>
            <h2 className="mt-1 truncate text-sm font-bold text-zinc-900 dark:text-zinc-100">
              {item.name}
            </h2>
            <p className="truncate text-[11px] text-zinc-400">{item.enName}</p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={onToggleFavorite}
              title={isFavorite ? '取消收藏' : '收藏'}
              className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                isFavorite
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-500'
                  : 'border-zinc-200 text-zinc-500 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800'
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onOpenFocusTab}
              title="在中央专注画布打开"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 lg:hidden dark:border-zinc-800"
              aria-label="关闭检查器"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 视图模式切换胶囊 */}
        <div className="mt-2.5 grid grid-cols-3 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {[
            { id: 'split', label: '双栏同屏' },
            { id: 'colors', label: '预览与调色' },
            { id: 'code', label: '纯代码视图' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDockMode(tab.id as 'split' | 'colors' | 'code')}
              className={`rounded-md py-1 text-[11px] font-medium transition ${
                dockMode === tab.id
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 检查器内容区 */}
      <div className="flex min-h-0 flex-1 flex-col">
        {/* 预览小舞台（仅在 预览与调色 模式显示） */}
        {dockMode === 'colors' && (
          <div className="shrink-0 border-b border-zinc-200/80 p-3.5 dark:border-zinc-800">
            <div
              className={`flex h-40 items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800 ${
                item.previewBg === 'dark'
                  ? 'bg-zinc-950 text-white'
                  : 'xg-dot-grid bg-zinc-50 dark:bg-zinc-900'
              }`}
            >
              {item.renderPreview(colors, { paused: globalPaused })}
            </div>
          </div>
        )}

        {/* 调色区 */}
        {dockMode !== 'code' && (
          <div
            className={`shrink-0 border-b border-zinc-200/80 p-3.5 dark:border-zinc-800 ${
              dockMode === 'colors' ? 'xg-scrollbar min-h-0 flex-1 overflow-y-auto' : ''
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
                <Palette className="h-3.5 w-3.5 text-emerald-500" />
                色槽变量 ({item.colorSlots.length})
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(buildCssVarsSnippet(item.colorSlots, colors), 'css')
                  }
                  className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  {copiedType === 'css' ? '✓ 已复制 CSS 变量' : '复制 CSS 变量'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  <RotateCcw className="h-3 w-3" />
                  还原
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {item.colorSlots.map((slot) => {
                const currentHex = colors[slot.key] ?? slot.defaultHex
                const draft = hexDrafts[slot.key] ?? currentHex
                const presets = slot.presets ?? QUICK_SWATCHES.slice(0, 4)
                return (
                  <div
                    key={slot.key}
                    className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <input
                        type="color"
                        value={normalizeHex(currentHex)}
                        onChange={(e) => handleColorInput(slot.key, e.target.value)}
                        className="h-6 w-6 shrink-0 cursor-pointer overflow-hidden rounded-md border border-zinc-200 bg-transparent p-0 dark:border-zinc-700"
                        aria-label={slot.label}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                          {slot.label}
                        </div>
                        <div className="truncate font-mono text-[9px] text-zinc-400">
                          --xg-{slot.key}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <div className="hidden items-center gap-1 sm:flex">
                        {presets.slice(0, 3).map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() => handleColorInput(slot.key, hex)}
                            className="h-3 w-3 rounded-full border border-black/10 transition-transform hover:scale-125 dark:border-white/20"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>
                      <input
                        type="text"
                        value={draft}
                        onChange={(e) => handleColorInput(slot.key, e.target.value)}
                        maxLength={7}
                        className="w-[70px] rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-zinc-800 uppercase outline-none focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* 纯代码视图顶部的快捷色点条 */}
        {dockMode === 'code' && (
          <div className="flex shrink-0 items-center justify-between border-b border-zinc-200/80 px-3.5 py-2 dark:border-zinc-800">
            <span className="text-[11px] font-medium text-zinc-500">当前配色</span>
            <div className="flex items-center gap-1.5">
              {item.colorSlots.map((slot) => (
                <label
                  key={slot.key}
                  className="flex cursor-pointer items-center gap-1 rounded-md border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] dark:border-zinc-800"
                  title={slot.label}
                >
                  <input
                    type="color"
                    value={normalizeHex(colors[slot.key] ?? slot.defaultHex)}
                    onChange={(e) => handleColorInput(slot.key, e.target.value)}
                    className="h-3 w-3 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span>{colors[slot.key] ?? slot.defaultHex}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* 代码导出区 */}
        {dockMode !== 'colors' && (
          <div className="flex min-h-0 flex-1 flex-col p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setCodeTab('html')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    codeTab === 'html'
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Code2 className="h-3 w-3" />
                  HTML/CSS
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('react')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    codeTab === 'react'
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Code2 className="h-3 w-3" />
                  React
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  title="下载独立 HTML 文件"
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <Download className="h-3 w-3" />
                  .html
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(activeCode, 'code')}
                  className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  {copiedType === 'code' ? (
                    <>
                      <Check className="h-3 w-3" />
                      已复制
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      复制代码
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="xg-scrollbar min-h-0 flex-1 overflow-auto rounded-xl border border-zinc-200/90 bg-zinc-50 p-3 font-mono text-[11px] leading-5 text-zinc-800 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-200">
              <div className="table w-full">{highlighted}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* 桌面端常驻右侧面板 */}
      {rightOpen && (
        <aside className="hidden h-full w-[380px] shrink-0 border-l border-zinc-200/90 xl:w-[420px] lg:block dark:border-zinc-800">
          {dockContent}
        </aside>
      )}

      {/* 移动端/平板滑出检查器 */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        >
          <div
            className="h-full w-full max-w-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {dockContent}
          </div>
        </div>
      )}
    </>
  )
}
