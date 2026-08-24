import { build } from "vite"

// Explicit build entry so the Hermes terminal tool doesn't treat `vite` as a
// long-lived dev server. vite.config.ts is picked up automatically.
await build({
  base: "./",
  build: { outDir: "dist" },
})
