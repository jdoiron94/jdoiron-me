import type { ImageMetadata } from "astro"
import myliHome from "@/assets/projects/myli/home.png"
import myliHomeDark from "@/assets/projects/myli/home-dark.png"
import tidepoolHistory from "@/assets/projects/tidepool/history.png"
import tidepoolHistoryDark from "@/assets/projects/tidepool/history-dark.png"

export interface Project {
  /** The project's page is at `/<slug>`, from `src/pages/<slug>.astro`. */
  slug: string
  name: string
  /** One line: what it is. */
  tagline: string
  /** A few sentences for the card on the home page and the page's description. */
  summary: string
  year: number
  tags: string[]
  cover: ImageMetadata
  /** The same view in a dark theme, shown when the visitor's system is dark. */
  coverDark?: ImageMetadata
  coverAlt: string
  source?: string
}

/** Every project, in the order the home page lists them. */
export const projects: Project[] = [
  {
    slug: "myli",
    name: "myli",
    tagline: "A self-hosted recipe manager for your household.",
    summary:
      "Structured recipes that scale to any serving size, typo-tolerant search, grocery lists added up from a collection, a cook mode for the kitchen, and a full history of every change. It runs on a home server with Docker Compose.",
    year: 2026,
    tags: ["Vue 3", "TypeScript", "Hono", "SQLite", "Meilisearch", "Docker"],
    cover: myliHome,
    coverDark: myliHomeDark,
    coverAlt:
      "myli's home page: rows of recently added and top rated recipes, each card showing the recipe's photo, who wrote it, its total time, difficulty, rating, allergens and tags.",
    source: "https://github.com/jdoiron94/myli",
  },
  {
    slug: "tidepool",
    name: "Tidepool",
    tagline: "A screenshot tool for GNOME, from keypress to link.",
    summary:
      "Capture a region over a frozen frame, a window or a whole screen, then save it, upload it to your own hosts with automatic fallback, or both, with the image or its link on the clipboard. Hotkeys run workflows, and a history keeps every capture and its link.",
    year: 2026,
    tags: ["Rust", "GTK 4", "libadwaita", "Wayland", "PipeWire", "Flatpak"],
    cover: tidepoolHistory,
    coverDark: tidepoolHistoryDark,
    coverAlt:
      "Tidepool's History window, listing captures newest first, each with a thumbnail, when it was taken, its mode and size, and its link or file name. Tidepool's menu is open from its icon in the top bar, listing its workflows, then History, Preferences and Quit.",
    source: "https://github.com/jdoiron94/tidepool",
  },
]

export function projectBySlug(slug: string): Project {
  const project = projects.find((each) => each.slug === slug)
  if (!project) throw new Error(`No project with the slug "${slug}"`)
  return project
}
