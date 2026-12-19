# The Nitya Times

Interactive, illustrated, vintage-meets-modern newspaper portfolio for **Nitya Gosain** (Computer Science Engineering student and developer).

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (`base: './'` for static hosting on GitHub Pages or Vercel)
- **Tailwind CSS**
- **Framer Motion**
- **React Router** (`HashRouter` for zero-config static hosting)

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Show dev confirmation markers on Skills ("confirm" entries)
VITE_SHOW_TODO=true npm run dev
```

## Build & Quality Checks

```bash
# Run TypeScript type-checking
npm run typecheck

# Typecheck and build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Editing Portfolio Content (`src/data/content.ts`)

All copy, links, projects, skills, achievements, journey stations, and Sunday Column notes live in [`src/data/content.ts`](src/data/content.ts) (with Front Page edition ordering in [`src/data/editions.ts`](src/data/editions.ts)):

1. **Replace placeholders**: Search `src/data/content.ts` for `todo(...)` and `confirm(...)` calls. Any `todo(...)` entry renders a visible `"To be added"` badge in the UI until replaced with `verified('...')`.
2. **Confirm tentative entries**: Change `confirm('...', '...')` to `verified('...')` once confirmed.
3. **Customize Front Page editions**: Edit `frontPageOrder`, `emphasizedBlocks`, `featuredProjectOrder`, and `newsroomOrder` in [`src/data/editions.ts`](src/data/editions.ts).

## Adding Images & Resume

All static files placed under `public/` are copied directly into the production build:

- **Project Screenshots**: Drop optimized `.webp`/`.png` images into `public/projects/<project-id>/` (for example `public/projects/taskpilot/screen-1.webp`) and set `imagePath: 'projects/taskpilot/screen-1.webp'` on that project's `screenshots` entry in `src/data/content.ts`.
- **Sunday Column Photos**: Drop photos into `public/photos/` and set `imagePath: 'photos/my-photo.webp'` on `SUNDAY_COLUMN.photos` in `src/data/content.ts`.
- **Resume PDF**: Place your resume at `public/resume.pdf`. The **Download Resume (PDF)** button on `/classifieds` automatically appears when `public/resume.pdf` exists and stays hidden otherwise.

## Deployment

### GitHub Pages (Included Workflow)

1. Push this repository to GitHub with `main` as the default branch.
2. In your repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (`npm ci && npm run build`) and publishes `dist/`.

### Vercel

1. Import the repository in Vercel (framework preset: **Vite**).
2. Build command: `npm run build` · Output directory: `dist`.
3. [`vercel.json`](vercel.json) configures immutable caching for hashed `/assets/` and cache headers for static metadata files.
