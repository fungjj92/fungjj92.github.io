# hellojfung

This is my personal site. Content is my own, otherwise the code is open-source.

Built using [Astro](https://astro.build) and TypeScript. The styles started from
Lume's simple blog theme and design system.

## Development

Requires [Node.js](https://nodejs.org) 26 (see `.nvmrc`).

```sh
npm ci             # install dependencies
npm run dev        # local server with live reload (search is not available here)
npm run check      # type check
npm run build      # build the site and search index into dist/
npm run preview    # serve the built site
```

## Layout

| Folder               | Contents                             |
| -------------------- | ------------------------------------ |
| `src/content/posts/` | Blog posts (files in `_drafts/` are not published) |
| `src/pages/`         | One file per page or feed            |
| `src/layouts/`, `src/components/` | Shared markup           |
| `src/styles/`        | CSS                                  |
| `public/`            | Images, fonts and other static files |

## Writing a post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL.

```yaml
---
title: My post
date: 2026-01-31
author: Jenny Fung
tags:
  - Technology
---
```

Text above `<!--more-->` is shown as the excerpt on the posts page. Put images in
`public/media/` and link to them as `/media/name.png`.

## Deployment

Pushes to `main` are built and published by GitHub Actions. In the repository's
**Settings → Pages**, the source must be **GitHub Actions** and the custom domain
`hellojfung.com`.
