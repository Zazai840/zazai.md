# Zazai portfolio

A one-screen home (name, four icon links, a slow orbit animation), a scroll story at `/story` and a projects screen at `/projects`. Plain HTML, CSS and a little JavaScript; no build step, no framework.

- `index.html`, `home.css`, `home.js`: the home page. Tapping Email copies contact@zazai.dev.
- `projects/index.html`, `projects.css`, `projects.js`: the projects screen (a constellation, one list entry per project). To add one, add a `<li>` to the list in `projects/index.html`.
- `story/index.html`, `style.css`, `app.js`: the story page. Paper is the default look; the moon button in the top bar switches to Ink and remembers the choice.
- `fonts/`: Bricolage Grotesque, Instrument Serif and Cutive Mono (SIL Open Font License).
- `assets/Abdulaziz-Zazai-CV.pdf`: the one-page CV that the home page's CV link downloads.

Preview: `python3 -m http.server` in this folder. Deploy: any free static host (GitHub Pages or Vercel), serving this folder as the site root.
