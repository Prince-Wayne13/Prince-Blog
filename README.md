# Prince Blog

Vite + React + TypeScript. The look and behaviour are the original `prince-blog.html`:
the CSS is copied verbatim into `src/styles/global.css`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Where things live

| To change | Edit |
| --- | --- |
| Posts (title, excerpt, full text) | `src/data/posts.ts` |
| Sidebar menu | `src/data/menu.ts` |
| Notebook cards | `src/data/notes.ts` |
| Colours, fonts, layout | `src/styles/global.css` |
| Images in posts | `public/img/` |

A post with a `body` opens as a readable page at `#/post/<slug>`. The six original sample posts have no body, so they stay as they were.

## Publish on GitHub Pages

1. Push to a repo, branch `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site.

`base: "./"` in `vite.config.ts` means it works under `username.github.io/repo-name/` with no changes.
