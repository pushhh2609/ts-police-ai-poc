# TS POLIS AI POC (Adaptive Intake)

Single-page React app built with Vite + Tailwind.

## Local Dev
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy Options

### Vercel
1) Push this folder to a GitHub repo
2) Import the repo in Vercel
3) Framework: **Vite**
4) Build command: `npm run build`
5) Output directory: `dist/`

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`

### Cloudflare Pages
- Framework preset: Vite
- Build command: `npm run build`
- Build output: `dist`

### GitHub Pages
1) `npm run build`
2) Serve `dist/` with any static host or use an action (e.g. peaceiris/actions-gh-pages)
