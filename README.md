# ABC Care 2 — Next.js Site

Content for every page lives in `/data/*.json` — edit those files to update copy
without touching any code. Pages in `/pages` just import the matching JSON and
render it through `components/PageRenderer.js`.

## Replace the logo
Swap `public/logo-placeholder.svg` for the real ABC Care 2 logo (keep the same
filename, or update the `src` in `components/Header.js` and `components/Footer.js`).

## Run locally
```
npm install
npm run dev
```

## Deploy
1. Push this repo to GitHub.
2. Import it in Vercel (vercel.com/new) — it auto-detects Next.js, no config needed.
