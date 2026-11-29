import type { ImageMetadata } from "astro"
import myliHome from "@/assets/projects/myli/home.png"
import myliHomeDark from "@/assets/projects/myli/home-dark.png"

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
]

export function projectBySlug(slug: string): Project {
  const project = projects.find((each) => each.slug === slug)
  if (!project) throw new Error(`No project with the slug "${slug}"`)
  return project
}
