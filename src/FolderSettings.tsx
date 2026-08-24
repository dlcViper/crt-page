import { useRef, useState } from "react"
import type { Folder, FolderIcon } from "./types"
import { PRESET_COLORS, QUICK_EMOJI, fileToIconDataUrl } from "./icon"

const MAX_UPLOAD_BYTES = 256 * 1024 // 256 KB cap before downscaling

// Per-folder customization panel: accent color (preset palette + reset) and
// icon (auto-favicon / emoji / custom upload). Calls onChange with the new
// color + icon; the parent persists.
export function FolderSettings({
  folder,
  onChange,
}: {
  folder: Folder
  onChange: (next: { color: string | null; icon: FolderIcon }) => void
}) {
  const [emoji, setEmoji] = useState(folder.icon.type === "emoji" ? folder.icon.value : "")
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const setColor = (color: string | null) => onChange({ color, icon: folder.icon })
  const setIcon = (icon: FolderIcon) => onChange({ color: folder.color, icon })

  const pickEmoji = (e: string) => {
    setEmoji(e)
    setIcon({ type: "emoji", value: e })
  }

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > MAX_UPLOAD_BYTES) {
      alert("Image too large (max ~256 KB).")
      return
    }
    setBusy(true)
    try {
      const dataUrl = await fileToIconDataUrl(file, 64)
      setIcon({ type: "custom", value: dataUrl })
    } catch {
      alert("Could not read that image.")
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ""
    }
  }

  return (
    <div className="settings-panel">
      <div className="settings-section">
        <div className="settings-label">Accent color</div>
        <div className="swatches">
          {PRESET_COLORS.map((c) => (
            <button
              key={c.name}
              className={
                "swatch" +
                (folder.color === c.base ? " selected" : "")
              }
              style={{ background: c.base }}
              title={c.name}
              aria-label={c.name}
              onClick={() => setColor(c.base)}
            />
          ))}
          <button
            className={"swatch reset" + (folder.color === null ? " selected" : "")}
            title="Reset to default"
            onClick={() => setColor(null)}
          >
            ↺
          </button>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-label">Icon</div>
        <div className="icon-tabs">
          <button
            className={folder.icon.type === "favicon" ? "tab selected" : "tab"}
            onClick={() => setIcon({ type: "favicon", value: "" })}
          >
            Auto (favicon)
          </button>
          <button
            className={folder.icon.type === "emoji" ? "tab selected" : "tab"}
            onClick={() => setIcon({ type: "emoji", value: emoji })}
          >
            Emoji
          </button>
          <button
            className={folder.icon.type === "custom" ? "tab selected" : "tab"}
            onClick={() => fileRef.current?.click()}
          >
            Custom
          </button>
        </div>

        {folder.icon.type === "emoji" && (
          <div className="emoji-picker">
            <div className="emoji-grid">
              {QUICK_EMOJI.map((e) => (
                <button key={e} className="emoji-btn" onClick={() => pickEmoji(e)}>
                  {e}
                </button>
              ))}
            </div>
            <input
              className="emoji-input"
              value={emoji}
              maxLength={4}
              placeholder="or paste emoji"
              onChange={(ev) => pickEmoji(ev.target.value)}
            />
          </div>
        )}

        {folder.icon.type === "custom" && folder.icon.value && (
          <div className="custom-preview">
            <img src={folder.icon.value} width={32} height={32} alt="" />
            <button onClick={() => setIcon({ type: "favicon", value: "" })}>
              Remove
            </button>
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={onFile}
        />
        {busy && <div className="settings-note">Processing image…</div>}
      </div>
    </div>
  )
}
