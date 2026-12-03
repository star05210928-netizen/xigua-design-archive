import type { ColorMap, ColorSlot } from '../types/archive'

export function isValidHex(hex: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex.trim())
}

export function normalizeHex(hex: string, fallback = '#10B981'): string {
  const cleaned = hex.trim()
  if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) {
    return cleaned.toUpperCase()
  }
  if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
    const r = cleaned[1]
    const g = cleaned[2]
    const b = cleaned[3]
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase()
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned}`.toUpperCase()
  }
  return fallback.toUpperCase()
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const full = normalizeHex(hex, '#10B981').slice(1)
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  }
}

export function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex)
  const clamped = Math.max(0, Math.min(1, alpha))
  return `rgba(${r}, ${g}, ${b}, ${clamped})`
}

export function mixHex(hexA: string, hexB: string, weight = 0.5): string {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  const w = Math.max(0, Math.min(1, weight))
  const r = Math.round(a.r * (1 - w) + b.r * w)
  const g = Math.round(a.g * (1 - w) + b.g * w)
  const bl = Math.round(a.b * (1 - w) + b.b * w)
  const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase()
  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`
}

export function getContrastText(hex: string): '#09090B' | '#FFFFFF' {
  const { r, g, b } = hexToRgb(hex)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62 ? '#09090B' : '#FFFFFF'
}

export function getDefaultColorMap(slots: ColorSlot[]): ColorMap {
  return slots.reduce<ColorMap>((acc, slot) => {
    acc[slot.key] = slot.defaultHex
    return acc
  }, {})
}

export function buildCssVarsSnippet(slots: ColorSlot[], colors: ColorMap): string {
  const lines = slots.map((slot) => {
    const val = colors[slot.key] ?? slot.defaultHex
    return `  --xg-${slot.key}: ${val}; /* ${slot.label} */`
  })
  return `:root {\n${lines.join('\n')}\n}`
}
