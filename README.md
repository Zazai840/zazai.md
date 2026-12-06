# Zazai portfolio

A one-screen home (name, four icon links, a slow orbit animation) and a scroll story at `/story`. Plain HTML, CSS and a little JavaScript; no build step, no framework.

- `index.html`, `home.css`, `home.js`: the home page. Tapping Email copies contact@zazai.dev.
- `story/index.html`, `style.css`, `app.js`: the story page. Paper is the default look; the moon button in the top bar switches to Ink and remembers the choice.
- `fonts/`: Bricolage Grotesque, Instrument Serif and Cutive Mono (SIL Open Font License).
- `assets/Abdulaziz-Zazai-CV.pdf`: the CV with the phone number removed.

Preview: `python3 -m http.server` in this folder. Deploy: any free static host (GitHub Pages or Vercel), serving this folder as the site root.
