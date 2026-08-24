import { useEffect, useState } from "react"

interface Todo {
  id: string
  text: string
  done: boolean
}

const KEY = "tabfolders.todos"

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Todo[]) : []
  } catch {
    return []
  }
}

function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(todos))
  } catch {
    /* ignore */
  }
}

function uid(): string {
  return Math.random().toString(36).slice(2, 10)
}

// Everyday Things — small to-do widget. Add (Enter), toggle (checkbox),
// remove. Persists to localStorage.
export function ToDoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState("")

  useEffect(() => {
    setTodos(loadTodos())
  }, [])

  const persist = (next: Todo[]) => {
    setTodos(next)
    saveTodos(next)
  }

  const add = () => {
    const t = text.trim()
    if (!t) return
    persist([...todos, { id: uid(), text: t, done: false }])
    setText("")
  }

  const toggle = (id: string) => {
    persist(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const remove = (id: string) => {
    persist(todos.filter((t) => t.id !== id))
  }

  return (
    <div className="todo">
      <div className="todo-list">
        {todos.length === 0 && (
          <div className="todo-empty">No tasks yet.</div>
        )}
        {todos.map((t) => (
          <div className="todo-row" key={t.id}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggle(t.id)}
            />
            <span className={t.done ? "todo-text done" : "todo-text"}>
              {t.text}
            </span>
            <button className="todo-remove" onClick={() => remove(t.id)}>
              x
            </button>
          </div>
        ))}
      </div>
      <div className="add-row">
        <input
          className="add-input"
          value={text}
          placeholder="Add a task..."
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") add()
          }}
        />
        <button onClick={add}>+ Add</button>
      </div>
    </div>
  )
}
