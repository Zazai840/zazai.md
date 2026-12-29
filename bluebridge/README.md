# Bluebridge landing page

Bluebridge is a static page set in a doctor's waiting room. A visitor can find Maya, a patient who could fit a trial, join the waitlist and send her trial letter. The page uses plain HTML, CSS and JavaScript. It has no framework, server or tracking.

## Run it

```sh
npm start        # serves the folder at http://localhost:8080
```

You can use any static file server. Open `index.html` through the server, not from the file system. Serve the page over HTTPS or from `localhost` for installation and offline use. Otherwise, the service worker and install prompt are unavailable.

All links to the page's own files are relative. You can serve the folder from a sub-path such as `/bluebridge/`. Keep the trailing slash. Configure the host to redirect `/bluebridge` to `/bluebridge/`. Without it, the browser looks for files one level up. Run `npm test` with `BB_BASE=/bluebridge/` to check the page at that sub-path.

## Test it

```sh
npm install
npx playwright install chromium
npm test
```

`tests/journey.cjs` tests the full page at phone and wide sizes, in dark mode and with reduced motion. It checks that the page never scrolls, the tray opens and closes, and the tray sits above a 300 px keyboard. It also checks that the manifest and offline worker load. Set `BB_SHOTS` to a folder to save a screenshot of each step. Set `BB_CHROMIUM` to use an existing Chromium installation.

## The waitlist is a stand-in

Join checks the email address and advances the page. It does not save or send anything. The page has one waitlist form in the bottom tray. The lower form that used to sit at the foot of the page has been removed. In `main.js`, above `check()`, you can find where to connect a form service. Before you connect one, make these decisions:

- Choose where to keep email addresses and write a short privacy notice.
- Save the email when someone selects Join. Add their identity if they choose a sender. Keep people who skip that step. Show an error with a retry option if saving fails.

## Before publishing

A `noindex` tag and `robots.txt` ask search engines not to index the page. Search engines read `robots.txt` only at the top of a domain. On a sub-path, the `noindex` tag hides the page. Remove both only after you confirm these claims:

- A doctor sees a possible match before the appointment. Bluebridge is in development.
- Trial teams never see patient records.
- People on the waitlist get one email when it is ready.
- Investors belong on the same list as doctors, trial teams and patients.
- The ending marks Maya as Invited. It does not say that she was accepted, joined or got better.
- A clinician has read the lines patients will see.

Maya is fictional. The page does not name real customers, numbers or partners.

## The layout

The page never scrolls on a phone or desktop. The first screen shows the headline, the room and a white bottom tray. The tray docks to the current step: Show me who, the steps and email, Send it as, or You're on the list. The header's How it works link, a tap on the grab bar or an upward drag opens the tray. It contains How it works, Questions and Join the waitlist, and scrolls inside itself. Below 700 px tall, the headline and room shrink. At 940 px wide and above, the words sit on the left, the room on the right and the tray below the words. The tray follows the on-screen keyboard through `visualViewport`.

## Files

- `index.html` contains the page and all its words.
- `styles.css` defines colours, type and layout. It also defines the no-scroll layout, the tray's look and motion, and the wide layout that starts at 940 px.
- `main.js` defines the room, people, letter, Halo and stand-in waitlist. It also registers the service worker.
- `tray.js` handles opening, closing and dragging the bottom tray, as well as Escape and the keyboard.
- `manifest.webmanifest` makes the page installable as "Bluebridge" and opens it standalone.
- `sw.js` caches the page and its files so the page works offline after one visit.
- `icons/` contains the Bluebridge "B" app icons: 192, 512, maskable 512 and the 180 Apple touch icon.
- `assets/art` contains the room and each person's looking-up cut-out. The transparent WebP images are baked onto the page's floor colour.
- `assets/fonts` contains STIX Two Text and Figtree. Both use the SIL Open Font License.
