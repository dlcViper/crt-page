import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
// react-grid-layout + react-resizable functional CSS is REQUIRED for
// drag/resize handles to render. This is library behavior, not theme styling.
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
