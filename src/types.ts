export interface Site {
  id: string
  url: string
  name: string
  faviconUrl: string | null
}

// Icon choice for a folder.
//  - 'favicon' = auto from the first site's favicon (default behavior)
//  - 'emoji'   = value is the emoji character to show
//  - 'custom'  = value is a base64 data URL of an uploaded image
export type FolderIconType = "favicon" | "emoji" | "custom"

export interface FolderIcon {
  type: FolderIconType
  value: string
}

export interface Folder {
  id: string
  name: string
  gridPosition: { x: number; y: number }
  gridSize: { w: number; h: number }
  sites: Site[]
  // null = use the default theme phosphor color.
  color: string | null
  icon: FolderIcon
}
