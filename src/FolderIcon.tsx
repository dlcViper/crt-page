import type { Folder } from "./types"
import { resolveIcon } from "./icon"

// Renders the resolved folder icon (custom img / emoji / favicon img / none).
export function FolderIconView({
  folder,
  size = 24,
}: {
  folder: Folder
  size?: number
}) {
  const r = resolveIcon(folder)
  if (r.kind === "emoji") {
    return (
      <span className="folder-icon emoji" style={{ fontSize: size }}>
        {r.emoji}
      </span>
    )
  }
  if (r.kind === "img") {
    return (
      <img
        className="folder-icon img"
        src={r.src}
        width={size}
        height={size}
        alt=""
      />
    )
  }
  return <span className="folder-icon none" aria-hidden />
}
