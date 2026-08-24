import { useEffect, useState } from "react"
import GridLayout, { WidthProvider, type Layout } from "react-grid-layout"
import type { Folder } from "./types"
import { loadFolders, saveFolders } from "./storage"
import { seedFolders, makeSite } from "./seed"
import { FolderModal } from "./FolderModal"
import { SearchBar } from "./SearchBar"
import { InfoPanel } from "./InfoPanel"
import { AsciiArt } from "./AsciiArt"
import { FolderIconView } from "./FolderIcon"
import { colorVars } from "./icon"

const Grid = WidthProvider(GridLayout)

function uid(): string {
  return Math.random().toString(36).slice(2, 10)
}

export default function App() {
  const [folders, setFolders] = useState<Folder[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Load persisted folders on mount; seed if none exist.
  useEffect(() => {
    const loaded = loadFolders()
    if (loaded && loaded.length > 0) {
      setFolders(loaded)
    } else {
      const seeded = seedFolders()
      setFolders(seeded)
      saveFolders(seeded)
    }
  }, [])

  const persist = (next: Folder[]) => {
    setFolders(next)
    saveFolders(next)
  }

  // react-grid-layout reports the full layout on every drag/resize stop.
  // Merge positions/sizes back into the data model and persist.
  const onLayoutChange = (layout: Layout[]) => {
    const next = folders.map((f) => {
      const item = layout.find((l) => l.i === f.id)
      if (!item) return f
      return {
        ...f,
        gridPosition: { x: item.x, y: item.y },
        gridSize: { w: item.w, h: item.h },
      }
    })
    persist(next)
  }

  const updateFolder = (folderId: string, patch: Partial<Folder>) => {
    const next = folders.map((f) =>
      f.id === folderId ? { ...f, ...patch } : f
    )
    persist(next)
  }

  const addSite = (folderId: string, rawUrl: string) => {
    const next = folders.map((f) =>
      f.id === folderId
        ? { ...f, sites: [...f.sites, makeSite(uid(), rawUrl)] }
        : f
    )
    persist(next)
  }

  const removeSite = (folderId: string, siteId: string) => {
    const next = folders.map((f) =>
      f.id === folderId
        ? { ...f, sites: f.sites.filter((s) => s.id !== siteId) }
        : f
    )
    persist(next)
  }

  const addFolder = () => {
    const maxY = folders.reduce(
      (m, f) => Math.max(m, f.gridPosition.y + f.gridSize.h),
      0
    )
    const next: Folder[] = [
      ...folders,
      {
        id: uid(),
        name: "New Folder",
        gridPosition: { x: 0, y: maxY },
        gridSize: { w: 3, h: 2 },
        sites: [],
      },
    ]
    persist(next)
  }

  const selected = folders.find((f) => f.id === selectedId) ?? null

  const layout: Layout[] = folders.map((f) => ({
    i: f.id,
    x: f.gridPosition.x,
    y: f.gridPosition.y,
    w: f.gridSize.w,
    h: f.gridSize.h,
  }))

  return (
    <>
      <div className="bg-anim" />
      <div className="page">
      {/* Top spacer — consistent margin above the top row. */}
      <div className="top-spacer" />

      {/* Top row: ASCII art (left) + search (right), equal height. */}
      <div className="top-row">
        <AsciiArt />
        <div className="top-search">
          <SearchBar />
        </div>
      </div>

      <div className="columns">
        <aside className="left-col">
          <InfoPanel />
        </aside>

        <main className="right-col">
          <div className="add-folder-row">
            <button onClick={addFolder}>+ Add folder</button>
          </div>

          <Grid
            className="layout"
            layout={layout}
            cols={12}
            rowHeight={40}
            draggableCancel=".no-drag"
          >
            {folders.map((f) => (
              <div key={f.id} className="folder-card" style={colorVars(f.color)}>
                <div className="folder-head">
                  <div className="folder-name">
                    <FolderIconView folder={f} size={22} />
                    <span>
                      {f.name} ({f.sites.length})
                    </span>
                  </div>
                  <button
                    className="folder-gear no-drag"
                    title="Customize"
                    onClick={() => setSelectedId(f.id)}
                  >
                    ⚙
                  </button>
                </div>
                <button
                  className="no-drag folder-open"
                  onClick={() => setSelectedId(f.id)}
                >
                  Open
                </button>
              </div>
            ))}
          </Grid>
        </main>
      </div>

      {selected && (
        <FolderModal
          folder={selected}
          onClose={() => setSelectedId(null)}
          onAddSite={(url) => addSite(selected.id, url)}
          onRemoveSite={(siteId) => removeSite(selected.id, siteId)}
          onUpdateFolder={(patch) => updateFolder(selected.id, patch)}
        />
      )}
    </div>
    </>
  )
}
