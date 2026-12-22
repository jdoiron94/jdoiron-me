# jdoiron.me

My personal site: a small showcase of projects I've built, each with a page of its own. It's a static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Commands

Run these from the root of the project:

| Command         | Action                                                 |
| :-------------- | :----------------------------------------------------- |
| `pnpm install`  | Installs dependencies                                  |
| `pnpm dev`      | Starts the dev server at `localhost:4321`              |
| `pnpm build`    | Builds the site into `./dist/`                         |
| `pnpm preview`  | Serves the build locally, to check it before deploying |
| `pnpm prettier` | Checks formatting (`pnpm prettier:fix` fixes it)       |

Dependencies are managed with [pnpm](https://pnpm.io). `pnpm-workspace.yaml` sets `minimumReleaseAge`, so pnpm only installs package versions that have been published for at least 7 days. [Renovate](renovate.json) opens dependency PRs on Mondays, only for releases at least a week old, with versions pinned exactly, and each waits for review. It doesn't refresh the lock file on its own, so packages that aren't in `package.json` change only when an update to one that is needs them to.

## How it's laid out

```text
src/
├── assets/projects/<slug>/   screenshots, optimized at build time
├── components/               Nav, Footer, ProjectCard, Screenshot, Feature, CodeBlock, Tags
│   └── <slug>/               a project's own, such as its architecture diagram
├── data/projects.ts          every project, in the order the home page lists them
├── layouts/
│   ├── Layout.astro          the page shell: nav, footer, title and description
│   └── ProjectLayout.astro   a project's page: header, cover screenshot, links back
├── pages/
│   ├── index.astro           the intro and the list of projects
│   ├── myli.astro            myli's page, at /myli
│   └── tidepool.astro        Tidepool's page, at /tidepool
└── styles/colors.css         the colors, named by what they're for, in light and dark
```

### Adding a project

1. Put its screenshots in `src/assets/projects/<slug>/`.
2. Add it to `projects` in `src/data/projects.ts`, with a cover screenshot and its alt text. The home page lists it from there.
3. Write `src/pages/<slug>.astro`, wrapped in `<ProjectLayout slug="<slug>">`, which adds the header and cover. `Feature` lays out a section of text beside its screenshots, and `Screenshot` serves an image at the sizes it's shown at and links to the full-size original. `CodeBlock` shows a few lines of code or a terminal session.

Screenshots are PNGs in the repository. Astro turns them into WebP at the widths each page needs when it builds, so they can be captured at full size. `Screenshot` takes a `dark` image too, shown when the visitor's system is in dark mode.
