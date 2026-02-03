# Movie Explorer

A modern movie and TV discovery app built with React, TypeScript, and Vite.

The project uses the TMDB API to show trending content, new releases, recommendations, full detail pages, search results, and category pages (Movies, Series, Animation). The UI is styled with Tailwind CSS and includes responsive layouts for desktop and mobile.

## Features

- Home page with:
  - Trending banner slider (Swiper)
  - Recently updated TV section
  - New release movies
  - New release series
  - Recommended section with category tabs (Movies / Series / Animation)
- Search page:
  - Query-based search via URL params (`/search?q=...`)
  - Up to 12 result cards
  - Mixed media support (`movie` and `tv`) with correct detail links
- Category pages:
  - `Movies`, `Series`, and `Animation`
  - Progressive loading via **Load more** (not hard-limited)
- Details page:
  - Main metadata (title, release, rating, runtime, genres, production)
  - Cast list
  - Similar content
  - TV seasons and episodes tabs
  - Reviews from API + local user comment creation
- Reusable card section component (`Recommended`) used across multiple pages
- Strict TypeScript typing across API layer, hooks, and UI components

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Swiper
- TMDB API

## Project Structure

```txt
src/
  api/
    fetchFromTMDB.ts
  hooks/
    useDetail.tsx
    useDetailedList.tsx
    useHomeData.tsx
    useInfiniteMedia.tsx
    useRecommended.tsx
  Layout/
    Header.tsx
    Footer.tsx
    Layout.tsx
  Pages/
    Home/
      Home.tsx
      Banner.tsx
      Trending.tsx
      Recently.tsx
      NewReleaseMovies.tsx
      NewReleaseSeries.tsx
      Recommended.tsx
    Movie/
      DetailsPage.tsx
      InfoMovie.tsx
      Episodes.tsx
      Comments.tsx
    Movies.tsx
    Series.tsx
    Animation.tsx
    Search.tsx
  types/
    media.ts
```

## Routing

- `/` - Home
- `/movies` - Movies catalog
- `/series` - Series catalog
- `/animation` - Animation catalog
- `/search?q=your-query` - Search results
- `/detailsPage/:contentType/:id` - Content details (`movie` or `tv`)

## Data Flow and Architecture Notes

- The API helper (`fetchFromTMDB`) is generic and typed (`Promise<T>`), so each request can define its expected response shape.
- Reusable hooks separate fetching logic from presentation:
  - `useHomeData` for small home endpoint payloads
  - `useDetailedList` for list->detail enrichment flow
  - `useRecommended` for category-based recommendation switching
  - `useInfiniteMedia` for paginated "load more" pages
  - `useDetail` for single-item details
- Shared interfaces live in `src/types/media.ts` to keep component props and API responses consistent.

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - type-check + production build
- `npm run preview` - run preview server for the build output
- `npm run lint` - run ESLint

## TMDB API Configuration

This project currently reads TMDB credentials from `src/api/fetchFromTMDB.ts`.

If you plan to publish or share the project, move the API key to environment variables (`.env`) and read it via `import.meta.env` for safer configuration management.

## Responsive UI

- Mobile menu in header
- Responsive grids for card sections
- Shared card styles across home, search, and category pages

## Current Status

- TypeScript strict mode is enabled and clean.
- Main pages and core API flows are working.
- Recommended next improvement: move API key to environment variables and add request-level tests.
