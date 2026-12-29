# Zazai portfolio

The site has three pages over a 3D space scene. Home shows the name, one line, four symbol links, a Contact button and an astronaut. The story page is a short scroll at `/story`. The projects page is at `/projects`. The site uses plain HTML, CSS and a small amount of JavaScript. It has no build step or framework.

- `index.html`, `story/index.html` and `projects/index.html` contain the three pages. Their text is HTML, and one fixed canvas sits behind it. `space.js` draws stars and lit planets in WebGL without a library. It moves the camera for each page and as you scroll the story page. `space.css` lays out the pages and animates the astronaut. `home.js` handles taps on the astronaut. Contact opens an email to contact@zazai.dev. `tokens.css` defines the shared base. These pages always use the dark theme. Without WebGL, the site shows a still drawing of the sky.
- `fonts/` contains Unbounded, Bricolage Grotesque, Instrument Serif and Cutive Mono. All four fonts use the SIL Open Font License.
- `PRODUCT.md`, `DESIGN.md` and `design/` document the agreed design system. `DESIGN.md` contains its tokens and rules. Each rule cites an answer in `design/answers.md`. `design/preview/screen.html` is a playable preview. `design/rounds/` contains the question pages. The home, story and projects pages use this design system.
- `assets/Abdulaziz-Zazai-CV-readable.pdf` is the one-page CV downloaded from the home page's CV link. The link saves it as `Abdulaziz-Zazai-CV.pdf`.
- `assets/Abdulaziz-Zazai-CV.pdf` is the previous CV. It remains available at its existing address, although no page links to it.

To preview the site, run `python3 -m http.server` in this folder. To deploy it, serve this folder as the site root from a static host such as GitHub Pages or Vercel.
