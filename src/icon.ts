import type { Folder, FolderIcon } from "./types"

// Preset palette — CRT-plausible phosphor colors. The first entry is the
// default theme green (matches --phosphor). Each entry also carries a dim
// and glow so a selected color can fully restyle a card's accent.
export const PRESET_COLORS: {
  name: string
  base: string
  dim: string
  glow: string
}[] = [
  { name: "Green", base: "#33ff66", dim: "#1f9c3f", glow: "rgba(51,255,102,0.6)" },
  { name: "Amber", base: "#ffb000", dim: "#a36f00", glow: "rgba(255,176,0,0.6)" },
  { name: "Cyan", base: "#33e0ff", dim: "#1f8ca3", glow: "rgba(51,224,255,0.6)" },
  { name: "Red", base: "#ff5a5a", dim: "#a33636", glow: "rgba(255,90,90,0.6)" },
  { name: "Magenta", base: "#ff5ad6", dim: "#a3368e", glow: "rgba(255,90,214,0.6)" },
  { name: "Purple", base: "#b07bff", dim: "#6f4ea3", glow: "rgba(176,123,255,0.6)" },
  { name: "Blue", base: "#5a8bff", dim: "#3659a3", glow: "rgba(90,139,255,0.6)" },
  { name: "White", base: "#e8ffe8", dim: "#9fb89f", glow: "rgba(232,255,232,0.55)" },
]

export const DEFAULT_COLOR = PRESET_COLORS[0].base

// A small set of quick-pick emoji for the picker (plus a free-text field).
export const QUICK_EMOJI = [
  "📁", "🔖", "⭐", "💡", "🎮", "🎵", "📚", "🛠️",
  "🌐", "🔧", "📷", "🎬", "📰", "💬", "🏠", "🚀",
]

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "")
  const r = parseInt(h.substring(0, 2), 16)
  const g = parseInt(h.substring(2, 4), 16)
  const b = parseInt(h.substring(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

// Build the CSS custom-property set for a folder's accent. When color is
// null we fall back to the theme defaults; otherwise derive dim + glow from
// the selected base so the whole card recolors consistently.
export function colorVars(color: string | null): React.CSSProperties {
  if (!color) return {}
  return {
    "--accent": color,
    "--accent-dim": hexToRgba(color, 0.6),
    "--accent-glow": hexToRgba(color, 0.6),
  } as React.CSSProperties
}

// Resolve which URL/emoji to render for a folder's icon.
export function resolveIcon(folder: Folder): { kind: "img" | "emoji" | "none"; src?: string; emoji?: string } {
  const icon: FolderIcon = folder.icon
  if (icon.type === "emoji" && icon.value) {
    return { kind: "emoji", emoji: icon.value }
  }
  if (icon.type === "custom" && icon.value) {
    return { kind: "img", src: icon.value }
  }
  // favicon: use the first site's favicon if present.
  const first = folder.sites[0]
  if (first && first.faviconUrl) {
    return { kind: "img", src: first.faviconUrl }
  }
  return { kind: "none" }
}

// Convert an uploaded image file to a downscaled base64 data URL (max 64px),
// so localStorage stays small. Returns null if the file isn't a readable image.
export function fileToIconDataUrl(file: File, maxSize = 64): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("read failed"))
    reader.onload = () => {
      const dataUrl = reader.result as string
      const img = new Image()
      img.onerror = () => reject(new Error("decode failed"))
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const w = Math.max(1, Math.round(img.width * scale))
        const h = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement("canvas")
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext("2d")
        if (!ctx) {
          // No canvas support — fall back to the original data URL.
          resolve(dataUrl)
          return
        }
        ctx.drawImage(img, 0, 0, w, h)
        try {
          resolve(canvas.toDataURL("image/png"))
        } catch {
          resolve(dataUrl)
        }
      }
      img.src = dataUrl
    }
    reader.readAsDataURL(file)
  })
}
