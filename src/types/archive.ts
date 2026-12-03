export type CategoryId =
  | 'palettes'
  | 'icons'
  | 'cards'
  | 'sidebars'
  | 'motion'
  | 'loaders'
  | 'ip-stickers'
  | 'drawers'
  | 'signatures'
  | 'buttons'
  | 'modals'

export interface CategoryMeta {
  id: CategoryId
  name: string
  enName: string
  description: string
  iconName: string
}

export interface ColorSlot {
  key: string
  label: string
  defaultHex: string
  presets?: string[]
}

export type ColorMap = Record<string, string>

export interface PreviewOptions {
  isLarge?: boolean
  paused?: boolean
  replayKey?: number
}

export interface ArchiveItem {
  id: string
  name: string
  enName: string
  category: CategoryId
  description: string
  tags: string[]
  colorSlots: ColorSlot[]
  previewBg?: 'light' | 'dark' | 'grid'
  renderPreview: (colors: ColorMap, options?: PreviewOptions) => React.ReactNode
  getHtmlCode: (colors: ColorMap) => string
  getReactCode: (colors: ColorMap) => string
}
