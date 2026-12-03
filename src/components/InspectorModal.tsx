import { useEffect, useMemo, useState } from 'react'
import {
  X,
  Check,
  Copy,
  RotateCcw,
  Pause,
  Play,
  Download,
  RefreshCw,
  Code2,
  Palette,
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

interface InspectorModalProps {
  item: ArchiveItem | null
  initialColors: ColorMap
  onUpdateColors: (next: ColorMap) => void
  onResetColors: () => void
  onClose: () => void
}

const STAGE_PRESETS = [
  { id: 'light', label: '浅色画布', cls: 'bg-zinc-50 text-zinc-900' },
  { id: 'dark', label: '深色画布', cls: 'bg-zinc-950 text-white' },
  { id: 'grid', label: '点阵网格', cls: 'xg-dot-grid bg-white dark:bg-zinc-900' },
  { id: 'checker', label: '透明棋盘', cls: 'xg-checker' },
] as const

const QUICK_SWATCHES = [
  '#10B981',
  '#FB7185',
  '#6366F1',
  '#0EA5E9',
  '#F59E0B',
  '#A855F7',
  '#18181B',
  '#FFFFFF',
]

export function InspectorModal({
  item,
  initialColors,
  onUpdateColors,
  onResetColors,
  onClose,
}: InspectorModalProps) {
  const [codeMode, setCodeMode] = useState<'html' | 'react'>('html')
  const [stageBg, setStageBg] = useState<'light' | 'dark' | 'grid' | 'checker'>('grid')
  const [localPaused, setLocalPaused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [copiedType, setCopiedType] = useState<'code' | 'css' | null>(null)
  const [hexDrafts, setHexDrafts] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!item) return
    setStageBg(item.previewBg ?? 'grid')
    setLocalPaused(false)
    setReplayKey((k) => k + 1)
    setHexDrafts(initialColors)
  }, [item?.id])

  useEffect(() => {
    setHexDrafts(initialColors)
  }, [initialColors])

  useEffect(() => {
    if (!item) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [item, onClose])

  const activeCode = useMemo(() => {
    if (!item) return ''
    return codeMode === 'html'
      ? item.getHtmlCode(initialColors)
      : item.getReactCode(initialColors)
  }, [item, codeMode, initialColors])

  const highlighted = useMemo(() => highlightCode(activeCode), [activeCode])

  if (!item) return null

  const categoryName = CATEGORIES.find((c) => c.id === item.category)?.name ?? item.category
  const stageClass = STAGE_PRESETS.find((s) => s.id === stageBg)?.cls ?? STAGE_PRESETS[2].cls

  const handleCopy = async (text: string, type: 'code' | 'css') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 1800)
    } catch {
      // 忽略剪贴板权限受限
    }
  }

  const handleDownloadHtml = () => {
    const htmlDoc = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${item.name} - 西瓜的设计档案袋</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: ${stageBg === 'dark' ? '#09090B' : '#FAFAFA'};
    }
  </style>
</head>
<body>
${item.getHtmlCode(initialColors)}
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
        ...initialColors,
        [key]: normalizeHex(val),
      })
    }
  }

  const handleReset = () => {
    const defaults = getDefaultColorMap(item.colorSlots)
    setHexDrafts(defaults)
    onResetColors()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部栏 */}
        <div className="flex items-center justify-between border-b border-zinc-200/80 px-5 py-3.5 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {categoryName}
            </span>
            <div>
              <h2 className="text-sm font-bold text-zinc-900 sm:text-base dark:text-zinc-100">
                {item.name}
                <span className="ml-2 font-normal text-zinc-400">{item.enName}</span>
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="关闭弹窗"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 主体双栏 */}
        <div className="xg-scrollbar grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* 左栏：大舞台 + 颜色编辑器 */}
          <div className="flex flex-col border-b border-zinc-200/80 p-5 lg:col-span-5 lg:border-b-0 lg:border-r dark:border-zinc-800">
            {/* 舞台控制条 */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                {STAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setStageBg(preset.id)}
                    className={`rounded-md px-2 py-1 text-[10px] font-medium transition ${
                      stageBg === preset.id
                        ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setLocalPaused((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  {localPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  {localPaused ? '播放' : '暂停'}
                </button>
                <button
                  type="button"
                  onClick={() => setReplayKey((k) => k + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  title="重播动效"
                >
                  <RefreshCw className="h-3 w-3" />
                  重播
                </button>
              </div>
            </div>

            {/* 放大动态预览区 */}
            <div
              className={`relative flex min-h-56 items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 p-6 dark:border-zinc-800 ${
                localPaused ? 'xg-paused' : ''
              } ${stageClass}`}
            >
              <div className="scale-110">
                {item.renderPreview(initialColors, {
                  isLarge: true,
                  paused: localPaused,
                  replayKey,
                })}
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {item.description}
            </p>

            {/* 实时调色面板 */}
            <div className="mt-5 space-y-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  <Palette className="h-3.5 w-3.5 text-emerald-500" />
                  实时颜色编辑器
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(buildCssVarsSnippet(item.colorSlots, initialColors), 'css')
                    }
                    className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    {copiedType === 'css' ? '✓ 已复制变量' : '复制 CSS 变量'}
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

              <div className="space-y-2.5">
                {item.colorSlots.map((slot) => {
                  const currentHex = initialColors[slot.key] ?? slot.defaultHex
                  const draft = hexDrafts[slot.key] ?? currentHex
                  const presets = slot.presets ?? QUICK_SWATCHES.slice(0, 5)
                  return (
                    <div
                      key={slot.key}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/70 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="color"
                          value={normalizeHex(currentHex)}
                          onChange={(e) => handleColorInput(slot.key, e.target.value)}
                          className="h-7 w-7 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 bg-transparent p-0 dark:border-zinc-700"
                          aria-label={slot.label}
                        />
                        <div>
                          <div className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                            {slot.label}
                          </div>
                          <div className="font-mono text-[10px] text-zinc-400">--xg-{slot.key}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="hidden items-center gap-1 sm:flex">
                          {presets.map((hex) => (
                            <button
                              key={hex}
                              type="button"
                              onClick={() => handleColorInput(slot.key, hex)}
                              className="h-3.5 w-3.5 rounded-full border border-black/10 transition-transform hover:scale-125 dark:border-white/20"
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
                          className="w-20 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-xs text-zinc-800 uppercase outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* 右栏：双模式实时同步代码 */}
          <div className="flex flex-col p-5 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setCodeMode('html')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    codeMode === 'html'
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  HTML / CSS / JS
                </button>
                <button
                  type="button"
                  onClick={() => setCodeMode('react')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    codeMode === 'react'
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  React + Tailwind
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  下载 HTML
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(activeCode, 'code')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  {copiedType === 'code' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      已复制代码
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      一键复制代码
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="xg-scrollbar relative flex-1 overflow-auto rounded-2xl border border-zinc-200/90 bg-zinc-50 p-4 font-mono text-xs leading-6 text-zinc-800 dark:border-zinc-800 dark:bg-[#0D0D10] dark:text-zinc-200">
              <div className="table w-full">{highlighted}</div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
              <span>提示：左侧修改任意颜色，上方代码中的 HEX 与样式将实时同步刷新。</span>
              <span className="font-mono">{codeMode === 'html' ? 'index.html' : 'Component.tsx'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
