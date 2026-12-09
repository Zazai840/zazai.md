(function () {
  // Starfield: fixed positions so every visit and screenshot matches.
  var s = 7, html = '';
  for (var i = 0; i < 34; i++) {
    s = (s * 9301 + 49297) % 233280; var x = s / 233280 * 1000;
    s = (s * 9301 + 49297) % 233280; var y = s / 233280 * 1000;
    html += '<circle class="star" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 4 ? 2 : 3) + '" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's"/>';
  }
  document.getElementById('stars').innerHTML = html;

  // Nudge: every 4 s one visible link tilts and settles, one after another.
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), n = 0;
  setTimeout(function () {
    setInterval(function () {
      if (reduce.matches) return;
      var els = [].filter.call(document.querySelectorAll('.icons a,.rows a'), function (e) { return e.offsetParent !== null; });
      if (!els.length) return;
      var e = els[n++ % els.length];
      e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge');
    }, 4000);
  }, 2000);
})();
