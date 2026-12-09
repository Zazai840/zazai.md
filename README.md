# Zazai portfolio

A one-screen home (name, a Get in touch button, GitHub, LinkedIn and CV links, a waving astronaut), a scroll story at `/story` and a projects screen at `/projects`. Plain HTML, CSS and a little JavaScript; no build step, no framework.

- `index.html`, `home.css`, `home.js`: the home page, in the new design system. `tokens.css` (colours, type, navigation, focus ring, motion) and `theme.js` (the light and dark switch) are the shared base. Get in touch opens a mail to contact@zazai.dev.
- `projects/index.html`, `projects.css`, `projects.js`: the projects screen (a constellation, one list entry per project). To add one, add a `<li>` to the list in `projects/index.html`.
- `story/index.html`, `style.css`, `app.js`: the story page. Paper is the default look; the moon button in the top bar switches to Ink and remembers the choice.
- `fonts/`: Unbounded, Bricolage Grotesque, Instrument Serif and Cutive Mono (SIL Open Font License).
- `PRODUCT.md`, `DESIGN.md`, `design/`: the agreed design system for the next look. `DESIGN.md` holds the tokens and rules; each rule cites an answer in `design/answers.md`. `design/preview/screen.html` is a playable preview and `design/rounds/` keeps the question pages. The home page uses it; the projects and story pages do not yet.
- `assets/Abdulaziz-Zazai-CV.pdf`: the one-page CV that the home page's CV link downloads.

Preview: `python3 -m http.server` in this folder. Deploy: any free static host (GitHub Pages or Vercel), serving this folder as the site root.
