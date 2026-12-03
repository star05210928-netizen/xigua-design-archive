import { useState } from 'react'
import {
  ArrowLeft,
  Download,
  Pause,
  Play,
  RefreshCw,
  Star,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import type { ArchiveItem, ColorMap } from '../types/archive'
import { CATEGORIES } from '../data'

interface FocusCanvasProps {
  item: ArchiveItem
  colors: ColorMap
  globalPaused: boolean
  isFavorite: boolean
  onToggleFavorite: () => void
  onBackToGallery: () => void
}

const STAGE_PRESETS = [
  { id: 'light', label: '浅色', cls: 'bg-zinc-50 text-zinc-900' },
  { id: 'dark', label: '深色', cls: 'bg-zinc-950 text-white' },
  { id: 'grid', label: '点阵', cls: 'xg-dot-grid bg-white dark:bg-zinc-900' },
  { id: 'checker', label: '棋盘', cls: 'xg-checker' },
] as const

const ZOOM_LEVELS = [0.75, 1, 1.25, 1.5]

export function FocusCanvas({
  item,
  colors,
  globalPaused,
  isFavorite,
  onToggleFavorite,
  onBackToGallery,
}: FocusCanvasProps) {
  const [stageBg, setStageBg] = useState<'light' | 'dark' | 'grid' | 'checker'>(
    item.previewBg ?? 'grid',
  )
  const [zoom, setZoom] = useState(1.25)
  const [localPaused, setLocalPaused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)

  const effectivePaused = globalPaused || localPaused
  const categoryName = CATEGORIES.find((c) => c.id === item.category)?.name ?? item.category
  const stageClass = STAGE_PRESETS.find((s) => s.id === stageBg)?.cls ?? STAGE_PRESETS[2].cls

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

  return (
    <div className="flex h-full flex-col overflow-hidden p-4 sm:p-6">
      {/* 画板控制工具条 */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 bg-white px-3.5 py-2 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToGallery}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回画廊
          </button>
          <span className="hidden rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 sm:inline-block dark:text-emerald-400">
            {categoryName}
          </span>
          <span className="text-xs font-bold text-zinc-900 sm:text-sm dark:text-zinc-100">
            {item.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 背景切换 */}
          <div className="flex items-center gap-0.5 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-950">
            {STAGE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setStageBg(preset.id)}
                className={`rounded-md px-2 py-1 text-[10px] font-medium transition ${
                  stageBg === preset.id
                    ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* 缩放 */}
          <div className="flex items-center gap-1 rounded-lg border border-zinc-200 px-1.5 py-0.5 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => {
                const idx = ZOOM_LEVELS.indexOf(zoom)
                if (idx > 0) setZoom(ZOOM_LEVELS[idx - 1])
              }}
              className="p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              title="缩小"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="w-10 text-center font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => {
                const idx = ZOOM_LEVELS.indexOf(zoom)
                if (idx < ZOOM_LEVELS.length - 1) setZoom(ZOOM_LEVELS[idx + 1])
              }}
              className="p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              title="放大"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLocalPaused((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {localPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {localPaused ? '播放' : '暂停'}
          </button>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            重播
          </button>

          <button
            type="button"
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              isFavorite
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-600 dark:text-amber-400'
                : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-400' : ''}`} />
            {isFavorite ? '已收藏' : '收藏'}
          </button>

          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            <Download className="h-3.5 w-3.5" />
            导出 HTML
          </button>
        </div>
      </div>

      {/* 中央大画板 */}
      <div
        className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-3xl border border-zinc-200/90 shadow-inner dark:border-zinc-800 ${
          localPaused ? 'xg-paused' : ''
        } ${stageClass}`}
      >
        <span className="absolute left-4 top-4 rounded-full border border-black/10 bg-white/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-600 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300">
          ARTBOARD · {item.enName} · {Math.round(zoom * 100)}%
        </span>

        <div
          className="transition-transform duration-200"
          style={{ transform: `scale(${zoom})` }}
        >
          {item.renderPreview(colors, {
            isLarge: true,
            paused: effectivePaused,
            replayKey,
          })}
        </div>
      </div>

      {/* 底部画板说明条 */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-zinc-600 dark:text-zinc-300">{item.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {item.colorSlots.map((slot) => {
            const hex = colors[slot.key] ?? slot.defaultHex
            return (
              <span
                key={slot.key}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: hex }} />
                {slot.label}: {hex}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
