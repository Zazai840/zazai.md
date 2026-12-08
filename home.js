(function () {
  var root = document.documentElement;
  // Starfield: fixed positions so every visit and screenshot matches.
  var g = document.getElementById('ostars'), s = 7, html = '';
  for (var i = 0; i < 26; i++) {
    s = (s * 9301 + 49297) % 233280; var x = s / 233280 * 1000;
    s = (s * 9301 + 49297) % 233280; var y = s / 233280 * 1000;
    if (Math.abs(x - 500) < 260 && Math.abs(y - 500) < 230) continue; // keep stars off the text
    html += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 4 ? 2 : 3) + '" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's"/>';
  }
  g.innerHTML = html;

  var btn = document.getElementById('theme'), meta = document.querySelector('meta[name="theme-color"]');
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>';
  function paint() {
    var ink = root.getAttribute('data-theme') === 'ink';
    btn.innerHTML = ink ? SUN : MOON;
    btn.setAttribute('aria-label', ink ? 'Switch to paper' : 'Switch to ink');
    if (meta) meta.setAttribute('content', ink ? '#0e1a2b' : '#eef2f7');
  }
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'ink' ? 'paper' : 'ink';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('zazai-theme', next); } catch (e) {}
    paint();
  });
  paint();

  // Projects: the stars stretch into a warp, then the page loads.
  var go = document.getElementById('projects-link'), warp = document.getElementById('warp'), lines = '', exit = [];
  for (var j = 0; j < 36; j++) {
    var a = j / 36 * Math.PI * 2, c = Math.cos(a), n = Math.sin(a);
    lines += '<line x1="' + (500 + c * 120).toFixed(0) + '" y1="' + (500 + n * 120).toFixed(0) + '" x2="' + (500 + c * 520).toFixed(0) + '" y2="' + (500 + n * 520).toFixed(0) + '"/>';
  }
  warp.innerHTML = lines;
  function play(el, frames, opts) { opts.fill = 'both'; var an = el.animate(frames, opts); exit.push(an); return an; }
  go.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !document.body.animate) return;
    e.preventDefault();
    if (exit.length) return;
    var orbit = document.getElementById('orbit'), last;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      play(orbit, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
      last = play(document.querySelector('.home'), [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    } else {
      [].forEach.call(document.querySelectorAll('.home .r'), function (el, i) {
        play(el, [{ opacity: 1, filter: 'none', transform: 'none' }, { opacity: 0, filter: 'blur(6px)', transform: 'translateY(-8px)' }], { duration: 220, delay: i * 20, easing: 'cubic-bezier(.4,0,1,1)' });
      });
      [].forEach.call(orbit.querySelectorAll('.ring'), function (el) { play(el, [{ opacity: 0.7 }, { opacity: 0 }], { duration: 200 }); });
      play(warp, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.6)' }], { duration: 420, easing: 'cubic-bezier(.5,0,.9,.5)' });
      last = play(orbit, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 60 });
    }
    last.onfinish = function () { location.href = go.href; };
  });
  // The back button can restore this page mid-exit (blank) and with the old theme.
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    exit.forEach(function (an) { an.cancel(); }); exit = [];
    try { root.setAttribute('data-theme', localStorage.getItem('zazai-theme') === 'ink' ? 'ink' : 'paper'); } catch (err) {}
    paint();
  });

  // Email copies the address; if the browser refuses, fall back to the mail app.
  var mail = document.getElementById('mail'), toast = document.getElementById('toast'), msg = document.getElementById('toastmsg'), t;
  function done(text) {
    msg.textContent = text; toast.classList.add('on'); mail.classList.add('copied');
    clearTimeout(t); t = setTimeout(function () { toast.classList.remove('on'); mail.classList.remove('copied'); }, 2400);
  }
  mail.addEventListener('click', function (e) {
    if (!navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText('contact@zazai.dev').then(function () { done('Copied contact@zazai.dev'); }, function () { location.href = 'mailto:contact@zazai.dev'; });
  });
})();
