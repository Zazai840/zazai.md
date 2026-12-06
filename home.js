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
