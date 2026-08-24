import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// base: "./" is MANDATORY for Chrome extensions (chrome-extension:// origin).
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { outDir: "dist" },
})
