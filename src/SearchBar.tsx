import { useState } from "react"

// Top search box. Enter performs a real Google search via redirect.
export function SearchBar() {
  const [q, setQ] = useState("")

  const submit = () => {
    const query = q.trim()
    if (!query) return
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`
  }

  return (
    <div className="searchbar">
      <input
        className="search-input"
        value={q}
        placeholder="Search Google..."
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit()
        }}
      />
      <button className="search-button" onClick={submit}>
        Search
      </button>
    </div>
  )
}
