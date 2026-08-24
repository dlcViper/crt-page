import { useEffect, useState } from "react"
import { ToDoList } from "./ToDoList"

// Left info column: stacked blocks.
// 1) Live clock (real JS clock, updates every second)
// 2) "Everyday things" to-do widget (persisted to localStorage)
export function InfoPanel() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString()
  const date = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="info-panel">
      <div className="info-block">
        <div className="info-label">Time / date</div>
        <div className="clock-time">{time}</div>
        <div className="clock-date">{date}</div>
      </div>

      <div className="info-block">
        <div className="info-label">Everyday things</div>
        <ToDoList />
      </div>
    </div>
  )
}
