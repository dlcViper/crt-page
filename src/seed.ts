import { Folder, Site } from "./types"

// Google's favicon service: simplest reliable favicon lookup by domain.
export function getFaviconUrl(domain: string): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`
}

function domainFromUrl(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "")
  } catch {
    return rawUrl.replace(/^https?:\/\//i, "").split("/")[0]
  }
}

export function makeSite(id: string, rawUrl: string): Site {
  const url = rawUrl.trim()
  const domain = domainFromUrl(url)
  return {
    id,
    url,
    name: domain,
    faviconUrl: getFaviconUrl(domain),
  }
}

// Default icon: auto-favicon, no explicit value (resolved from first site).
const defaultIcon = { type: "favicon" as const, value: "" }

export function seedFolders(): Folder[] {
  return [
    {
      id: "f1",
      name: "Social",
      gridPosition: { x: 0, y: 0 },
      gridSize: { w: 3, h: 2 },
      sites: [
        makeSite("s1", "https://twitter.com"),
        makeSite("s2", "https://reddit.com"),
        makeSite("s3", "https://discord.com"),
      ],
      color: null,
      icon: defaultIcon,
    },
    {
      id: "f2",
      name: "Dev",
      gridPosition: { x: 3, y: 0 },
      gridSize: { w: 3, h: 2 },
      sites: [
        makeSite("s4", "https://github.com"),
        makeSite("s5", "https://stackoverflow.com"),
      ],
      color: null,
      icon: defaultIcon,
    },
    {
      id: "f3",
      name: "Media",
      gridPosition: { x: 6, y: 0 },
      gridSize: { w: 3, h: 2 },
      sites: [
        makeSite("s6", "https://youtube.com"),
        makeSite("s7", "https://spotify.com"),
      ],
      color: null,
      icon: defaultIcon,
    },
    {
      id: "f4",
      name: "News",
      gridPosition: { x: 0, y: 2 },
      gridSize: { w: 3, h: 2 },
      sites: [
        makeSite("s8", "https://bbc.com"),
        makeSite("s9", "https://nytimes.com"),
      ],
      color: null,
      icon: defaultIcon,
    },
  ]
}
