import { Folder } from "./types"

const KEY = "tabfolders.folders"

// Ensure older saved data (without color/icon) still loads cleanly.
function normalize(f: any): Folder {
  return {
    ...f,
    color: typeof f.color === "string" ? f.color : null,
    icon:
      f.icon && (f.icon.type === "favicon" || f.icon.type === "emoji" || f.icon.type === "custom")
        ? f.icon
        : { type: "favicon", value: "" },
  }
}

export function loadFolders(): Folder[] | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return null
    return parsed.map(normalize) as Folder[]
  } catch {
    return null
  }
}

export function saveFolders(folders: Folder[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(folders))
  } catch {
    // Ignore quota / serialization errors in this phase.
  }
}
