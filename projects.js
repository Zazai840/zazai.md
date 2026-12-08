(function () {
  var root = document.documentElement;
  // Starfield: fixed positions so every visit and screenshot matches.
  var s = 23, html = '';
  function next(max) { s = (s * 9301 + 49297) % 233280; return s / 233280 * max; }
  for (var i = 0; i < 22; i++) {
    var x = next(600), y = next(600);
    if (y > 430 || (x < 160 && y < 60)) continue; // keep stars off the text and the back link
    html += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 4 ? 2 : 3) + '" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's"/>';
  }
  document.getElementById('cstars').innerHTML = html;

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
    var to = root.getAttribute('data-theme') === 'ink' ? 'paper' : 'ink';
    root.setAttribute('data-theme', to);
    try { localStorage.setItem('zazai-theme', to); } catch (e) {}
    paint();
  });
  paint();

  // Back home: a short fade, then navigate.
  var back = document.getElementById('back'), page = document.getElementById('projects'), leaving;
  back.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !page.animate) return;
    e.preventDefault();
    if (leaving) return;
    leaving = page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' });
    leaving.onfinish = function () { location.href = back.href; };
  });
  // A page restored by the back button keeps the faded state and the old theme.
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    if (leaving) { leaving.cancel(); leaving = null; }
    try { root.setAttribute('data-theme', localStorage.getItem('zazai-theme') === 'ink' ? 'ink' : 'paper'); } catch (err) {}
    paint();
  });
})();
