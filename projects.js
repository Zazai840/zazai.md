/* Nudge: every 4 s one visible link tilts and settles, one after another. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), n = 0;
  setTimeout(function () {
    setInterval(function () {
      if (reduce.matches) return;
      var els = [].filter.call(document.querySelectorAll('.prow .head,.tabs a,.bar nav a'), function (e) { return e.offsetParent !== null; });
      if (!els.length) return;
      var e = els[n++ % els.length];
      e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge');
    }, 4000);
  }, 2000);
})();
