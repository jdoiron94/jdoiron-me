// @ts-check
import { defineConfig } from "astro/config"
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  // Keep a space where a line break meets a link or highlight, as in HTML. Astro 7's default,
  // "jsx", drops it, so text like `most recently at` + `<span>` would run together.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
})
