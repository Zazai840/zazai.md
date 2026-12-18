// End-to-end journey through the landing page, as the approved plan describes it:
// first view, tapping people, finding Maya with no glow, the email check, the stand-in Join,
// the letter reaching Maya with the Halo only at the end and her note rewritten to Invited,
// no dark box behind any picture in dark mode, reduced motion, and 60 frames a second.
// Then the no-scroll page: the bottom tray (How it works, questions, scrim, Join), the tray
// docked to the keyboard, and the installable page (manifest, icons, service worker).
// Run: npm test. Set BB_CHROMIUM to a Chromium binary to use one already on the machine,
// BB_SHOTS to a folder to keep a screenshot of every step, and BB_BASE (such as /bluebridge/)
// to serve the page from a sub-path, where any root-absolute link would 404.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), EV = process.env.BB_SHOTS, BASE = process.env.BB_BASE || '/';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  if (!u.startsWith(BASE)) { r.writeHead(404); return r.end(); }
  const f = path.join(ROOT, decodeURIComponent(u.slice(BASE.length - 1)).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
let URL;
const fails = [];
function ok(c, m) { if (!c) fails.push(m); console.log((c ? 'PASS ' : 'FAIL ') + m); }
async function run(bt, name, vp, opts = {}) {
  const b = await bt.launch({ executablePath: process.env.BB_CHROMIUM || undefined });
  const ctx = await b.newContext({ viewport: vp, hasTouch: !!opts.touch, isMobile: bt === chromium && !!opts.touch, colorScheme: opts.dark ? 'dark' : 'light', reducedMotion: opts.calm ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage(); const errs = [], bad = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  p.on('response', r => r.status() >= 400 && bad.push(r.url()));
  await p.goto(URL); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const tag = `${name}-${vp.width}x${vp.height}`;
  const halos = () => p.locator('.halo').count();
  const shot = n => EV ? p.screenshot({ path: `${EV}/${tag}-${n}.png` }) : null;
  // Source: the captain's ask for a page that does not scroll on phone or desktop.
  // The body also has overflow hidden, so the root's scrollHeight alone cannot see content the body clips; the body's own scrollHeight reports it.
  const noScroll = async where => ok(await p.evaluate(() => document.documentElement.scrollHeight === innerHeight && document.body.scrollHeight <= innerHeight), `${tag}: no page scroll ${where}`);
  // Frame deltas for the next n animation frames; resolves early if frames stop, so a hang cannot stall the run.
  const frames = n => p.evaluate(n => new Promise(res => {
    const out = []; let l = performance.now();
    setTimeout(() => res(out), 4000);
    (function t(now) { out.push(now - l); l = now; if (out.length < n) requestAnimationFrame(t); else res(out); })(performance.now());
  }), n);
  await shot('0-first');
  ok(await halos() === 0, `${tag}: no Halo on first view`);
  await noScroll('on first view');
  const tap = async s => opts.touch ? p.tap(s) : p.click(s);
  // A tap on a point, for the scrim, which sits under the open tray everywhere except above it.
  const tapAt = (x, y) => opts.touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  await tap('[data-who="p2"]'); await p.waitForTimeout(250);
  ok((await p.textContent('[data-bub]')) === 'Bad knee.', `${tag}: tapping a person shows their reason`);
  await tap('[data-who="p11"]'); await p.waitForTimeout(250);
  ok((await p.textContent('[data-k]')) === 'You can’t tell by looking.', `${tag}: second tap says you can't tell by looking`);
  await shot('1-asked');
  await tap('[data-find]'); await p.waitForTimeout(700);
  ok((await p.textContent('[data-h]')) === 'Maya might. Now you know.', `${tag}: Show me who finds Maya`);
  ok(await halos() === 0, `${tag}: no Halo when found`);
  await noScroll('on the email step');
  await shot('2-found');
  await p.fill('[data-email]', 'sam@'); await tap('[data-form] .btn'); await p.waitForTimeout(200);
  ok(await p.isVisible('#bb-mail-err'), `${tag}: unfinished email shows the error`);
  await noScroll('with the email error');
  await shot('3-error');
  await p.fill('[data-email]', 'sam@example.com'); await tap('[data-form] .btn'); await p.waitForTimeout(500);
  ok((await p.textContent('[data-h]')) === 'You’re on the list.', `${tag}: Join moves on to You're on the list`);
  ok(await halos() === 0, `${tag}: no Halo after Join`);
  await noScroll('on Send it as');
  await shot('4-email');
  // frame timing over the ending
  await p.evaluate(() => { window.__f = []; let l = performance.now(); (function t(n) { window.__f.push(n - l); l = n; if (window.__f.length < 200) requestAnimationFrame(t); })(performance.now()); });
  await tap('[data-role="r1"]');
  if (!opts.calm) { await p.waitForTimeout(650); await shot('5-letter'); }
  await p.waitForTimeout(opts.calm ? 300 : 1600);
  await shot('6-ending');
  ok((await p.textContent('[data-h]')) === 'The trial reached Maya.', `${tag}: ending headline`);
  ok(await halos() === 1, `${tag}: one Halo at the end`);
  ok(await p.isVisible('.note .now'), `${tag}: note shows Invited`);
  await noScroll('at the ending');
  const fr = await p.evaluate(() => window.__f.slice(2, 90));
  if (!opts.calm) { const avg = fr.reduce((a, c) => a + c, 0) / fr.length, max = Math.max(...fr); console.log(`  ${tag}: ending frames avg ${avg.toFixed(1)} ms, max ${max.toFixed(1)} ms`); ok(avg < 18, `${tag}: ending averages about 60 fps`); }
  const bg = await p.evaluate(() => [...document.querySelectorAll('.stage img')].filter(i => getComputedStyle(i).backgroundColor !== 'rgba(0, 0, 0, 0)').length);
  ok(bg === 0, `${tag}: no picture has a background colour`);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${tag}: no sideways scroll`);
  // Source: the captain's ask to turn the next screen into a bottom tray with How it works and questions.
  // The frame window starts once the tap has returned, so it measures the opening move and not Playwright's own tap work.
  await tap('[data-how]');
  if (opts.calm) await p.waitForTimeout(600);
  else { const tf = (await frames(40)).slice(2), tavg = tf.reduce((a, c) => a + c, 0) / tf.length; console.log(`  ${tag}: tray open frames avg ${tavg.toFixed(1)} ms`); ok(tavg < 18, `${tag}: opening the tray averages about 60 fps`); }
  ok(await p.getAttribute('[data-grab]', 'aria-expanded') === 'true', `${tag}: How it works opens the tray`);
  ok(await p.evaluate(() => { const h = document.getElementById('how').getBoundingClientRect(), t = document.querySelector('[data-tray]').getBoundingClientRect(); return h.top >= t.top && h.bottom <= t.bottom; }), `${tag}: How it works is visible in the open tray`);
  await noScroll('with the tray open');
  await shot('7-tray');
  await p.locator('.more details').nth(1).locator('summary').click(); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.querySelectorAll('.more details')[1].open), `${tag}: a second question opens`);
  await tapAt(Math.round(vp.width / 2), 30); await p.waitForTimeout(600);
  ok(await p.getAttribute('[data-grab]', 'aria-expanded') === 'false', `${tag}: tapping the scrim closes the tray`);
  await tap('[data-how]'); await p.waitForTimeout(600);
  await tap('[data-join]'); await p.waitForTimeout(600);
  ok((await p.textContent('[data-h]')) === 'Maya might. Now you know.', `${tag}: Join the waitlist in the open tray goes back to Maya`);
  ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-email]')), `${tag}: Join the waitlist focuses the email`);
  // Source: the captain's ask that the tray stays docked to the keyboard, so the email field stays visible.
  await p.evaluate(() => document.querySelector('[data-stage]').style.setProperty('--kb', '300px')); await p.waitForTimeout(600);
  const formBottom = await p.evaluate(() => document.querySelector('[data-form]').getBoundingClientRect().bottom);
  ok(formBottom <= vp.height - 300, `${tag}: with a 300 px keyboard the email form is above it`);
  // Source: the captain's ask that How it works appears only once it is pressed, never under the email field.
  ok(await p.evaluate(() => { const r = document.getElementById('how').getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !e || !e.closest('.more'); }), `${tag}: with a 300 px keyboard How it works is not shown under the email`);
  await shot('8-keyboard');
  await p.evaluate(() => document.querySelector('[data-stage]').style.removeProperty('--kb'));
  // Source: the captain's ask for a PWA on phone and desktop: the page installs as its own app.
  const man = await p.evaluate(async () => {
    const link = document.querySelector('link[rel="manifest"]');
    if (!link) return null;
    const url = new URL(link.getAttribute('href'), document.baseURI), r = await fetch(url);
    if (!r.ok) return null;
    const j = await r.json();
    const icons = await Promise.all((j.icons || []).map(async i => (await fetch(new URL(i.src, url))).ok));
    return { display: j.display, icons };
  });
  ok(!!man && man.display === 'standalone', `${tag}: the manifest opens standalone`);
  ok(!!man && man.icons.length > 0 && man.icons.every(Boolean), `${tag}: every manifest icon loads`);
  const sw = await p.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(r => !!r.active), new Promise(res => setTimeout(() => res(false), 8000))]));
  ok(sw === true, `${tag}: the service worker is ready`);
  ok(errs.length === 0, `${tag}: no script errors ${errs.join(' | ')}`);
  ok(bad.length === 0, `${tag}: no missing files ${bad.join(' ')}`);
  await b.close();
}
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  URL = `http://127.0.0.1:${server.address().port}${BASE}`;
  await run(chromium, 'chromium', { width: 390, height: 844 }, { touch: true });
  await run(chromium, 'chromium-dark', { width: 390, height: 844 }, { touch: true, dark: true });
  await run(chromium, 'chromium', { width: 320, height: 568 }, { touch: true });
  await run(chromium, 'chromium', { width: 390, height: 664 }, { touch: true });
  await run(chromium, 'chromium', { width: 1280, height: 800 });
  await run(chromium, 'chromium', { width: 1920, height: 1080 });
  await run(chromium, 'chromium-calm', { width: 390, height: 844 }, { touch: true, calm: true });
  server.close();
  console.log(fails.length ? `${fails.length} FAILED` : 'ALL PASSED');
  process.exit(fails.length ? 1 : 0);
})();
