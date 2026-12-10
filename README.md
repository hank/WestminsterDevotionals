# Westminster Family Devotionals

Ten-minute family devotional lessons through the Westminster Confession of
Faith. Served at **westminster.mowden.top**.

A static single-page site (plain HTML/CSS/JS, no build step), hosted on
GitHub Pages. A Docker/nginx setup is included as an alternative.

## Features

- Lesson list with a "start next lesson" button.
- Each lesson laid out in the ten-step order: opening prayer, opening
  question, Confession text, word study, Scripture, object lesson, memory
  line, three questions, family application, closing prayer.
- Every Confession citation links to its chapter in the OPC text, and every
  Bible reference links to the KJV passage on BibleGateway.
- Answers are tucked behind "Answer" toggles so you can quiz the boys.
- 10-minute timer.
- "We taught this lesson" checkbox (saved in the browser's local storage, so
  per device).
- Memory review page with a random "quiz me" card.
- Print button: produces a clean handout with the answers shown.
- Light and dark mode.

## Hosting on GitHub Pages (primary)

Every push to `main` deploys `site/` via `.github/workflows/pages.yml`.

One-time setup:

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   (Pages on a *private* repo needs a paid GitHub plan; on the free plan the
   repo must be public.)
2. DNS: add a `CNAME` record `westminster` → `hank.github.io` on mowden.top.
3. Back in Settings → Pages, confirm the custom domain
   `westminster.mowden.top` (also set by `site/CNAME`) and tick
   **Enforce HTTPS** once the certificate is issued.

## Running with Docker (alternative)

```sh
docker compose up -d --build
```

The container listens on `127.0.0.1:8080`; put a reverse proxy in front of
it, e.g. Caddy:

```
westminster.mowden.top {
    reverse_proxy 127.0.0.1:8080
}
```

Health check: `GET /healthz` returns `ok`.

## Editing lessons

All content lives in `site/data/lessons.json`. Each lesson has the same keys;
copy an existing lesson to add a new one. The data file is served with
`Cache-Control: no-cache`, so edits show up after a rebuild without anyone
clearing their cache.

`citationCheck` and `warning` fields are notes for the teacher and are not
shown. To see them, open the site with `?debug` (e.g.
`https://westminster.mowden.top/?debug#/lesson/lesson-03`).

**Read [CONTENT_REVIEW.md](CONTENT_REVIEW.md) before teaching from lessons
3–10.** The imported lessons contain wrong chapter numbers and quotes that are
not in the Confession.
