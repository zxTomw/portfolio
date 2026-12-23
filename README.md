# Tom Wang’s portfolio

A static Astro site for [zxtomw.com](https://zxtomw.com). The homepage presents professional experience first. It includes a small interactive gallery of mathematical surfaces, a project index, education and contact details.

## Development

Use Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm run lint` for Astro and TypeScript diagnostics, `npm run build` to generate the static files, and `npm start` to preview the build.

## Content

- Edit work history, projects and contact links in `portfolio.ts`. The first role is expanded on page load. The first three projects are visible by default. Keep project IDs stable for incoming links.
- Update the introduction, education, AllSet note and metadata in `src/pages/index.astro` when the profile changes.
- The theme, layout and CSS motion live in `src/styles/site.css`. Geist and Geist Mono are served locally. Their licenses are in `public/`.
- `src/scripts/sculpture.ts` draws 72 projected curves using Canvas 2D. Visitors can change forms with the arrow buttons, a horizontal swipe, or the arrow keys while a figure control is focused. Motion pauses offscreen and in hidden tabs. Reduced motion starts with a static form.

Profile text, links and native disclosure panels work without JavaScript. To check changes, test both themes, keyboard focus, reduced motion, a narrow phone layout, and a direct link such as `/#cli-chess`.

## Deployment

Publish the contents of `dist/` at the site root on a static host. The Vercel configuration selects Astro and the static output directory. Use Node.js 24 for the build and clear any dashboard overrides that run Next.js or Bun.

The previous Payload admin, database integration, analytics and API endpoints are no longer part of this build. Publishing edits now means rebuilding the site. No database, object storage, API key or other environment variable is required. The build never changes existing remote data.
