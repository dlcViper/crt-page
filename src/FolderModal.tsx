import { useState } from "react"
import type { Folder, Site, FolderIcon } from "./types"
import { FolderSettings } from "./FolderSettings"
import { FolderIconView } from "./FolderIcon"
import { colorVars } from "./icon"

// SiteRow: renders favicon + name + url. If the favicon fails to load
// (domain has no favicon), we show a plain gray placeholder square so the
// row layout never breaks.
function SiteRow({ site, onRemove }: { site: Site; onRemove: () => void }) {
  const [errored, setErrored] = useState(false)
  return (
    <div className="site-row">
      {site.faviconUrl && !errored ? (
        <img
          className="site-favicon"
          src={site.faviconUrl}
          width={24}
          height={24}
          alt=""
          onError={() => setErrored(true)}
        />
      ) : (
        <span className="site-placeholder" aria-hidden />
      )}
      <a
        className="site-link"
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {site.name}
      </a>
      <span className="site-url">{site.url}</span>
      <button onClick={onRemove}>Remove</button>
    </div>
  )
}

export function FolderModal({
  folder,
  onClose,
  onAddSite,
  onRemoveSite,
  onUpdateFolder,
}: {
  folder: Folder
  onClose: () => void
  onAddSite: (url: string) => void
  onRemoveSite: (siteId: string) => void
  onUpdateFolder: (patch: { color: string | null; icon: FolderIcon }) => void
}) {
  const [url, setUrl] = useState("")

  const submit = () => {
    const trimmed = url.trim()
    if (!trimmed) return
    onAddSite(trimmed)
    setUrl("")
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={colorVars(folder.color)}>
        <div className="modal-header">
          <h2 className="modal-title">
            <FolderIconView folder={folder} size={26} />
            <span>{folder.name}</span>
          </h2>
          <button onClick={onClose}>Close</button>
        </div>

        <FolderSettings
          folder={folder}
          onChange={(next) => onUpdateFolder(next)}
        />

        <div style={{ marginTop: 12 }}>
          {folder.sites.length === 0 && (
            <p style={{ color: "var(--phosphor-dim)" }}>
              No sites yet. Add one below.
            </p>
          )}
          {folder.sites.map((s) => (
            <SiteRow
              key={s.id}
              site={s}
              onRemove={() => onRemoveSite(s.id)}
            />
          ))}
        </div>

        <div className="add-row">
          <input
            className="add-input"
            value={url}
            placeholder="Paste a URL (e.g. https://example.com)"
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") submit()
            }}
          />
          <button onClick={submit}>+ Add site</button>
        </div>
      </div>
    </div>
  )
}
