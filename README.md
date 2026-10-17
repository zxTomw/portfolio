# Tom Wang’s portfolio

A personal workspace for browser-native AI, reliable systems, thoughtful interfaces, and curiosity. Built with Next.js, React, TypeScript, and Three.js.

## Develop

```sh
bun install
bun dev
```

Open the local URL printed by Next.js. To verify and build:

```sh
bunx tsc --noEmit
bun run build
```

## The little room

The hero contains a procedural Three.js workspace. Click a numbered object or use the buttons below the scene to find its project. Drag to look around on desktop; touch screens retain normal page scrolling. The moon, pause, and reset controls change the room’s lighting, motion, and camera.

- `components/studio/create-studio.ts` builds the geometry, canvas textures, lighting, picking, and controls. It requires no downloaded models or external textures.
- `components/studio/studio.tsx` loads the renderer near the viewport, presents accessible object controls, and connects objects to the project sections.
- `components/studio/studio-illustration.tsx` provides an illustration during loading and if WebGL is unavailable or its context is lost.

The animation is capped at 30 fps, pauses offscreen and in hidden tabs, and starts paused for reduced-motion preferences. Pixel density is capped, chessboard and keyboard details use instancing, static shadows are cached, and GPU resources are released on unmount.

## Content and styling

- `portfolio.ts`: project descriptions, experience, and social links, updated from current professional experience and project repositories.
- `app/portfolio.css`: responsive layout and the paper, forest green, and terracotta palette.
- `components/about.tsx`: personal introduction and education.

Résumé files are not published or linked. The featured Ragbox project connects to the room’s main monitor; its project card links to the Castorini GitHub repository.

Geist and Geist Mono load from local font files. Project images use Next.js image optimization. Ragbox, PersonalNotes, and chess visuals are labeled illustrations; the robotics and NaviGoose images show the actual projects.
