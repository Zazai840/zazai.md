# Bluebridge landing page

One static page: a doctor's waiting room where the visitor finds Maya, a patient who could fit a trial, joins the waitlist and sends her the trial letter. Plain HTML, CSS and JavaScript, with no framework, server or tracking.

## Run it

```sh
npm start        # serves the folder at http://localhost:8080
```

Any static file server works; open `index.html` through it, not from the file system. Install and offline use need the page served over HTTPS (or `localhost`), because the service worker and install prompt are not offered otherwise.

Every link to the page's own files is relative, so the folder can be served from a sub-path such as `/bluebridge/`. Serve it with the trailing slash: the host should redirect `/bluebridge` to `/bluebridge/`, or the browser looks for the files one level up. `npm test` with `BB_BASE=/bluebridge/` checks the page under that sub-path.

## Test it

```sh
npm install
npx playwright install chromium
npm test
```

`tests/journey.cjs` walks the whole page at phone and wide sizes, in dark mode and with reduced motion. It also checks that the page never scrolls, that the tray opens, closes and sits above a 300 px keyboard, and that the manifest and offline worker load. Set `BB_SHOTS` to a folder to keep a screenshot of each step, or `BB_CHROMIUM` to use a Chromium already on the machine.

## The waitlist is a stand-in

Join checks the email address and moves the page on. It saves and sends nothing. The page has one waitlist form, in the bottom tray: the lower form that used to sit at the foot of the page is gone. The place to connect a form service is marked in `main.js`, above `check()`. Connecting it needs, first:

- a decision on where the addresses are kept, and a short privacy notice;
- saving the email on Join, adding who they are when they pick a sender, keeping someone who skips that step, and an error with a retry if saving fails.

## Before publishing

The page asks search engines not to index it, with a `noindex` tag and a `robots.txt`. Search engines read `robots.txt` only at the top of a domain, so under a sub-path the tag is what hides the page. Remove both only once these claims are confirmed:

- A doctor sees a possible match before the appointment. Bluebridge is in development.
- Trial teams never see patient records.
- People on the waitlist get one email, when it is ready.
- Investors belong on the same list as doctors, trial teams and patients.
- The ending marks Maya as Invited. It does not say she was accepted, joined or got better.
- A clinician has read the lines patients will see.

Maya is a fictional patient. The page names no real customers, numbers or partners.

## The layout

The page never scrolls, on a phone or a desktop. The first screen holds the headline, the room and a white bottom tray. The tray docks to the current step (Show me who, then the steps and email, Send it as, You're on the list). Opened by the header's How it works link, a tap on the grab bar or a drag up, it holds How it works, Questions and Join the waitlist, and scrolls inside itself. Under 700 px tall the headline and room shrink. From 940 px wide the words sit on the left and the room on the right, with the tray under the words. The tray rides on the on-screen keyboard through `visualViewport`.

## Files

- `index.html`: the page and all its words.
- `styles.css`: colours, type and layout; the no-scroll layout and the tray's look and motion. The wide layout starts at 940 px.
- `main.js`: the room, the people, the letter, the Halo and the stand-in waitlist. It also registers the service worker.
- `tray.js`: the bottom tray's behaviour: opening, closing, dragging, Escape and the keyboard.
- `manifest.webmanifest`: makes the page installable as "Bluebridge", opening standalone.
- `sw.js`: the service worker. It caches the page and its files so the page works offline after one visit.
- `icons/`: the Bluebridge "B" app icons (192, 512, maskable 512 and the 180 Apple touch icon).
- `assets/art`: the room and each person's looking-up cut-out, transparent WebP, baked onto the page's floor colour.
- `assets/fonts`: STIX Two Text and Figtree, both under the SIL Open Font License.
