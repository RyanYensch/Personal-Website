# Personal Website

Ryan Yensch's portfolio website, built with React, TypeScript, Vite, and Cloudflare Workers.

## Development

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run lint
npm run build
npm run preview
npm run deploy
```

## Project Content

Project entries are stored in `src/content/projects/` and exported from `src/content/projects/index.ts`.

Each project supports a cover image and an optional media gallery. Gallery entries can contain images or videos, captions, and optional video posters:

```ts
media: [
    {
        type: "image",
        src: "/projects/example/screenshot.png",
        alt: "Description of the screenshot",
        caption: "Optional caption"
    },
    {
        type: "video",
        src: "/projects/example/demo.mp4",
        poster: "/projects/example/poster.jpg",
        alt: "Description of the demonstration video",
        caption: "Optional caption"
    }
]
```

Static project media belongs under `public/projects/` so it is copied into the production build without changing its URL.
