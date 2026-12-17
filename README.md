# thefantasticfj.com

Website for The Fantastic FJ magic shows. Plain HTML and CSS, no build step. GitHub Pages publishes the `docs/` folder from `main`.

## Pages
- `docs/index.html`: home page (intro video, next show, favorite tricks, a mind-reading card trick)
- `docs/videos.html`: all the videos
- `docs/contact.html`: book a show (email link, plus an optional Formspree form you can turn on)
- `docs/404.html`: the "Poof! This page disappeared" page

Shared look lives in `docs/css/style.css`; sparkles and the card trick live in `docs/js/magic.js`.

## Easy changes
- **New show date:** edit the "Next Show" box in `docs/index.html`.
- **New favorite trick:** copy a `<li>` line in the "FJ's Favorite Tricks" list.
- **New video:** upload to YouTube (Unlisted is fine) or Vimeo, then copy a block from the instructions at the top of `docs/videos.html`. Don't commit big video files to the repo.
- **New colors:** change the values at the top of `docs/css/style.css`.

## Media
- `docs/media/intro.mp4` is the intro video, re-encoded to H.264 so it plays in every browser (the original is HEVC).
- `docs/media/logo.png` is the full logo; `logo-web.jpg` is a smaller copy for the pages.
- `docs/CNAME` points Pages at thefantasticfj.com. Keep it.
