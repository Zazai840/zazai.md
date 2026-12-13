// Tap: one spin about the body centre and three hearts; a tap mid-spin is ignored.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), a = document.querySelector('.astro'), busy = false;
  a.addEventListener('click', function () {
    if (busy || reduce.matches) return;
    busy = true;
    a.querySelector('.spin').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 900, easing: 'cubic-bezier(.34,1.56,.64,1)' }).onfinish = function () { busy = false; };
    [].forEach.call(a.querySelectorAll('.tap'), function (h, i) {
      h.animate([{ opacity: 0, transform: 'translateY(0)' }, { opacity: .9, offset: .2 }, { opacity: 0, transform: 'translateY(-40px)' }], { duration: 1400, delay: i * 90, easing: 'ease-out' });
    });
  });
})();
