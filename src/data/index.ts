import type { ArchiveItem, CategoryMeta } from '../types/archive'
import { paletteItems } from './modules/palettes'
import { iconItems } from './modules/icons'
import { cardItems } from './modules/cards'
import { sidebarItems } from './modules/sidebars'
import { motionItems } from './modules/motion'
import { loaderItems } from './modules/loaders'
import { ipStickerItems } from './modules/ipStickers'
import { drawerItems } from './modules/drawers'
import { signatureItems } from './modules/signatures'
import { buttonItems } from './modules/buttons'
import { modalItems } from './modules/modals'

export const CATEGORIES: CategoryMeta[] = [
  { id: 'palettes', name: '配色方案', enName: 'Palettes', description: '极光流体、语义色阶与动态色盘', iconName: 'Palette' },
  { id: 'icons', name: '动态图标', enName: 'Icons', description: '分层构型与悬停呼吸矢量图标', iconName: 'Sparkles' },
  { id: 'cards', name: '精致卡片', enName: 'Cards', description: '流光描边、Bento 叠层与数据卡', iconName: 'CreditCard' },
  { id: 'sidebars', name: '边栏导航', enName: 'Sidebars', description: '弹性滑块、折叠导轨与工具栏', iconName: 'PanelLeft' },
  { id: 'motion', name: '动效组件', enName: 'Motion', description: '跑马灯、分段滑块与行星轨道', iconName: 'Wand2' },
  { id: 'loaders', name: '加载效果', enName: 'Loaders', description: '果冻弹跳、双星环与液态波浪', iconName: 'Loader2' },
  { id: 'ip-stickers', name: 'IP 表情', enName: 'IP Stickers', description: '可调色小西瓜动态贴纸（支持替换专属 IP）', iconName: 'Smile' },
  { id: 'drawers', name: '抽屉样式', enName: 'Drawers', description: '侧滑磨砂、底部面板与多层叠压', iconName: 'PanelRight' },
  { id: 'signatures', name: '签名样式', enName: 'Signatures', description: '手写笔迹、东方印章与创作者落款', iconName: 'PenTool' },
  { id: 'buttons', name: '按钮交互', enName: 'Buttons', description: '扫光 CTA、3D 按压与形变按钮', iconName: 'MousePointerClick' },
  { id: 'modals', name: '弹窗效果', enName: 'Modals', description: '弹性确认框、⌘K 面板与堆叠通知', iconName: 'AppWindow' },
]

export const GLOBAL_ACCENTS = [
  { name: '西瓜翠绿', hex: '#10B981' },
  { name: '西瓜甜粉', hex: '#FB7185' },
  { name: '极光靛蓝', hex: '#6366F1' },
  { name: '电光冰青', hex: '#0EA5E9' },
  { name: '日落琥珀', hex: '#F59E0B' },
]

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  ...paletteItems,
  ...iconItems,
  ...cardItems,
  ...sidebarItems,
  ...motionItems,
  ...loaderItems,
  ...ipStickerItems,
  ...drawerItems,
  ...signatureItems,
  ...buttonItems,
  ...modalItems,
]
