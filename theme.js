/* Light/dark switch. With no saved choice the device decides (tokens.css); a saved choice wins.
   The stored words stay 'ink' and 'paper' so pages not yet rebuilt read the same key. */
(function () {
  var root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
  var dark = matchMedia('(prefers-color-scheme: dark)');
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function isDark() { var t = root.getAttribute('data-theme'); return t ? t === 'dark' : dark.matches; }
  function paint() {
    var d = isDark();
    [].forEach.call(document.querySelectorAll('.tbtn'), function (b) {
      b.innerHTML = d ? SUN : MOON;
      b.setAttribute('aria-label', d ? 'Switch to light' : 'Switch to dark');
    });
    if (meta) meta.setAttribute('content', getComputedStyle(document.body).backgroundColor ? rgb2hex(getComputedStyle(document.body).backgroundColor) : '#F3F4FF');
  }
  function rgb2hex(c) { var m = c.match(/\d+/g); return '#' + m.slice(0, 3).map(function (n) { return ('0' + (+n).toString(16)).slice(-2); }).join(''); }
  [].forEach.call(document.querySelectorAll('.tbtn'), function (b) {
    b.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('zazai-theme', next === 'dark' ? 'ink' : 'paper'); } catch (e) {}
      paint();
    });
  });
  dark.addEventListener('change', paint);
  // Back/forward restores keep the old theme; read the saved choice again.
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    try { var s = localStorage.getItem('zazai-theme'); if (s) root.setAttribute('data-theme', s === 'ink' ? 'dark' : 'light'); } catch (err) {}
    paint();
  });
  paint();
})();
