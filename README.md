# SeisHub Docs

The documentation of [SeisHub](https://seishub.dev), served at **https://docs.seishub.dev**.

Built with [VitePress](https://vitepress.dev). Pages are Markdown files in `docs/`; the sidebar is in `docs/.vitepress/config.mts`.

## Working on it

```bash
npm install
npm run dev       # http://localhost:5173, reloads on save
npm run build     # the site in docs/.vitepress/dist
npm run preview   # serve the built site
```

## Publishing

Every push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/deploy.yml`).

One-time setup:

1. Repo → **Settings → Pages → Source: GitHub Actions**.
2. DNS (Cloudflare): `CNAME` record `docs` → `besariseini.github.io`, **DNS only** (grey cloud).
3. After the first deploy, Settings → Pages shows the custom domain `docs.seishub.dev` (from `docs/public/CNAME`); tick **Enforce HTTPS** once the certificate is ready.
