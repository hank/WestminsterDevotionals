# Westminster Family Devotionals

Ten-minute family devotional lessons through the Westminster Confession of
Faith. Served at **westminster.mowden.top**.

A static single-page site (plain HTML/CSS/JS, no build step) served by nginx
in Docker.

## Features

- Lesson list with a "start next lesson" button.
- Each lesson laid out in the ten-step order: opening prayer, opening
  question, Confession text, word study, Scripture, object lesson, memory
  line, three questions, family application, closing prayer.
- Answers are tucked behind "Answer" toggles so you can quiz the boys.
- 10-minute timer.
- "We taught this lesson" checkbox (saved in the browser's local storage, so
  per device).
- Memory review page with a random "quiz me" card.
- Print button: produces a clean handout with the answers shown.
- Light and dark mode.

## Run it

```sh
docker compose up -d --build
```

The container listens on `127.0.0.1:8080`. Point your reverse proxy at it,
for example with Caddy:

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
