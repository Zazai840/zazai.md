# Zazai portfolio

Three pages over one 3D space scene: a home (name, one line, four symbol links, a Contact button, an astronaut), a short scroll story at `/story` and a projects page at `/projects`. Plain HTML, CSS and a little JavaScript; no build step, no framework.

- `index.html`, `story/index.html`, `projects/index.html`: the three pages, real HTML text over one fixed canvas. `space.js` draws the canvas by hand in WebGL (stars and lit planets, no library) and moves the camera per page and with Story scroll; `space.css` lays out the pages and holds the astronaut's motion; `home.js` is the astronaut's tap. Contact opens a mail to contact@zazai.dev. `tokens.css` is the shared base; these pages are always night. Without WebGL a drawn still sky stands in.
- `fonts/`: Unbounded, Bricolage Grotesque, Instrument Serif and Cutive Mono (SIL Open Font License).
- `PRODUCT.md`, `DESIGN.md`, `design/`: the agreed design system for the next look. `DESIGN.md` holds the tokens and rules; each rule cites an answer in `design/answers.md`. `design/preview/screen.html` is a playable preview and `design/rounds/` keeps the question pages. The home, story and projects pages use it.
- `assets/Abdulaziz-Zazai-CV.pdf`: the one-page CV that the home page's CV link downloads.
- `assets/Abdulaziz-Zazai-CV-readable.pdf`: a reworked one-page CV with more space between points, kept beside the current one; no page links it yet.

Preview: `python3 -m http.server` in this folder. Deploy: any free static host (GitHub Pages or Vercel), serving this folder as the site root.
