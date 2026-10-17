# Tom Wang’s portfolio

A personal workspace for browser-native AI, reliable systems, thoughtful interfaces, and curiosity. Built with Next.js, React, TypeScript, and Three.js.

## Develop

```sh
bun install
# Configure .env.local using .env.example for Payload and PostgreSQL.
bun dev
```

Open the local URL printed by Next.js. To verify and build:

```sh
bun run lint
bunx tsc --noEmit
bun run build
```

## Payload CMS

The public portfolio lives in `app/(site)`. The existing Payload admin at `/admin`, REST API at `/api`, PostgreSQL database, and R2 media integration live alongside it in `app/(payload)` and `payload.config.ts`.

`lib/cms.ts` loads published projects and site settings on the server. Projects retain their CMS order, uploaded images and alt text, GitHub and GitLab links, and stable slug anchors. Custom projects such as Droptic and Spinema use a general card layout. The room only links to published projects. The homepage reads current CMS data on each request; a configured CMS error is surfaced rather than silently replacing it with local content.

Set `PAYLOAD_SECRET` and `DATABASE_URL` (or `POSTGRES_URL`) in your environment. For R2 uploads, retain the four `R2_*` variables from `.env.example`. Without R2 configuration, local development uses disk uploads in the ignored `media/` directory. The storage schema stays consistent in both modes. Without database/secret configuration, the public portfolio can be previewed using local defaults; the admin still requires a configured database.

Automatic schema synchronization is off by default so the deployed database can also be used for local previews. Set `PAYLOAD_DB_PUSH=true` only when initializing or changing a disposable local development database. Production mode always keeps schema synchronization off.

To add Ragbox and apply the updated descriptions and ordering to a configured CMS:

```sh
bun run seed:payload
```

The seed updates the known project slugs, preserves selected images and existing contact settings, and keeps other projects. Run it deliberately against the intended database; it is not part of page rendering or the build. Use `NODE_ENV=production bun run seed:payload` when applying content to the deployed database, so development schema synchronization does not run against it.

After changing Payload schemas, regenerate the checked-in types and import map:

```sh
bun run generate:types
bun run generate:importmap
```

## The little room

The hero contains a procedural Three.js workspace. Click a numbered object or use the buttons below the scene to find its project. Drag to look around on desktop; touch screens retain normal page scrolling. The moon, pause, and reset controls change the room’s lighting, motion, and camera.

- `components/studio/create-studio.ts` builds the geometry, canvas textures, lighting, picking, and controls. It requires no downloaded models or external textures.
- `components/studio/studio.tsx` loads the renderer near the viewport, presents accessible object controls, and connects objects to the project sections.
- `components/studio/studio-illustration.tsx` provides an illustration during loading and if WebGL is unavailable or its context is lost.

The animation is capped at 30 fps, pauses offscreen and in hidden tabs, and starts paused for reduced-motion preferences. Pixel density is capped, chessboard and keyboard details use instancing, static shadows are cached, and GPU resources are released on unmount.

## Content and styling

- `portfolio.ts`: local preview/seed content, experience, and project presentation details keyed by CMS slug.
- `collections/Projects.ts` and `globals/SiteSettings.ts`: CMS-managed project content and contact links.
- `app/portfolio.css`: responsive layout and the paper, forest green, and terracotta palette.
- `components/about.tsx`: personal introduction and education.

Résumé files are not published or linked, and Site Settings no longer has a résumé URL field. The featured Ragbox project connects to the room’s main monitor; its project card links to the Castorini GitHub repository.

Geist and Geist Mono load from local font files. CMS media is served through Payload; local static images use Next.js image optimization. Uploaded images take precedence over illustrated previews. Ragbox, PersonalNotes, and chess illustrations are labeled when used.
