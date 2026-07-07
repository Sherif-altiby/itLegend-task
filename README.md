# Course Details — Next.js + TypeScript + Tailwind

A pixel-faithful, componentized conversion of the "Course Details" design into a
production-ready Next.js app.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** — all colors are CSS variables (see `src/app/globals.css`),
  never hard-coded in components
- **League Spartan** (self-hosted via `@fontsource/league-spartan` — no runtime
  dependency on Google Fonts' CDN)
- **lucide-react** for iconography (+ a few hand-rolled brand SVGs for
  Facebook/Twitter/LinkedIn/YouTube, since those were dropped from lucide-react)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.tsx        Root layout, font + metadata
    page.tsx           Composes the whole page from components + data
    globals.css        Design tokens (color variables) + base styles
  components/
    layout/            Breadcrumb, PageHeader
    course/             VideoPlayer, SocialShare, CourseMaterials, CourseMaterialCard, StatRow
    comments/           CommentsSection, CommentItem, CommentForm
    sidebar/            TopicsSidebar, WeekCard, TopicItem, ProgressRing
    ui/                 Badge, Avatar, BrandIcons (shared primitives)
  data/
    course-data.ts      Mock content (breadcrumbs, weeks/topics, comments, stats)
  types/
    course.ts           Shared TypeScript interfaces
```

## Design tokens

Every color used in the UI is defined once in `src/app/globals.css` under `:root`
and re-exposed as Tailwind utilities via `@theme inline`, e.g.:

- `--color-body-bg: #ffffff` -> `bg-body-bg`
- `--color-page-bg: #f5f9fa` -> `bg-page-bg`
- `--color-primary`, `--color-badge-green-*`, `--color-badge-pink-*`, etc.

To re-theme the app, edit the variables in one place, no component changes
required.

## Notes

- Server Components by default; only the comment form and video play button
  are Client Components (they hold local interactive state).
- Avatars use initials on a tinted background rather than external photo URLs,
  keeping the app free of third-party image dependencies and fast by default.
- Accessible by default: semantic landmarks, aria-labels on icon-only
  controls, visible focus rings, and prefers-reduced-motion handling.
