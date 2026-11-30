# TAMO project page

Static site for "Thinking Apart, Moving as One: Fully Decentralized, Communication-Free Collaborative Humanoid
Transport". Plain HTML, CSS and JavaScript: no build step and no external requests (fonts are bundled).

## Preview

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000      # then open http://localhost:8000
```

`index.html?static` shows the page with all animations off (used for screenshots).

## Publish with GitHub Pages

Push this folder to the repository, then: Settings -> Pages -> Deploy from a branch -> `main`, folder `/ (root)`.
All paths are relative, so the page works under `https://<org>.github.io/<repo>/`. `.nojekyll` makes Pages serve the
files as they are.

## What is where

```
index.html             all text and structure
assets/css/style.css   the design (colours and fonts are variables at the top)
assets/js/main.js      video tabs, the ablation chart (its numbers are at the top), scroll effects, lightbox
assets/img/            paper figures (teaser, method, plan agreement) and the favicon
assets/fonts/          Space Grotesk, Inter, JetBrains Mono (SIL Open Font License)
media/                 hero montage and the six task videos (1920 x 810, H.264), posters and thumbnails
```

## Before it goes public

- **Authors and links.** The page says "Anonymous authors, Under review", the Paper and Code buttons are disabled,
  and the BibTeX entry has `author = {Anonymous}`. Replace these in `index.html` (search for `Anonymous`, `soon`).
- **Numbers.** The text, the chart (`COUNT` in `assets/js/main.js`) and the tables use the paper's results on the
  180 test trials (142 succeed). Update them together if the paper's numbers change.
- **Videos.** Re-encode a new video with
  `ffmpeg -i IN.mp4 -vf scale=1920:-2 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart -an media/NAME.mp4`
  and keep `NAME_poster.jpg` and `NAME_thumb.jpg` next to it.
