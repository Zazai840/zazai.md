// The bottom tray: docked to the bottom of the screen (and to the top of the on-screen keyboard),
// collapsed to the current step, opened by tap or drag to show How it works and Questions.
(function () {
  "use strict";
  var stage = document.querySelector("[data-stage]"), tray = document.querySelector("[data-tray]");
  var grab = tray.querySelector("[data-grab]"), peek = tray.querySelector("[data-peek]"), inner = tray.querySelector("[data-tray-in]");
  var open = false, drag = null;

  function closedY() { return tray.offsetHeight - grab.offsetHeight - peek.offsetHeight; }
  function setY(y) { tray.style.setProperty("--ty", y + "px"); }
  function sync() {
    var p = grab.offsetHeight + peek.offsetHeight;
    stage.style.setProperty("--peek", p + "px");
    if (!drag) setY(open ? 0 : closedY());
  }
  function set(o) {
    if (o && document.activeElement && document.activeElement.matches("input")) document.activeElement.blur();
    open = o; stage.classList.toggle("open", o); tray.classList.toggle("open", o);
    grab.setAttribute("aria-expanded", String(o));
    if (!o) inner.scrollTop = 0;
    sync();
  }

  // Keyboard: keep the tray's bottom edge on the top of the keyboard. Chrome on Android resizes the page
  // itself (it keeps the default interactive-widget, so the page never re-lays out under the keyboard), so there this works out to 0; Safari on iPhone needs it.
  function kb() {
    var v = window.visualViewport; if (!v) return;
    var gap = Math.max(0, document.documentElement.clientHeight - v.height - v.offsetTop);
    stage.style.setProperty("--kb", Math.round(gap) + "px");
    if (gap > 80 && open) set(false);
  }
  if (window.visualViewport) { visualViewport.addEventListener("resize", kb); visualViewport.addEventListener("scroll", kb); }
  // Safari scrolls the page to show a focused field even when the page cannot scroll; put it back.
  window.addEventListener("scroll", function () { if (window.scrollY) window.scrollTo(0, 0); });

  // Speed comes from the last 100 ms of the press, not the whole press, so a hold before a flick does not dilute it.
  function speed(pts, now) {
    var f = pts.filter(function (s) { return now - s.t < 100; });
    if (f.length < 2) return 0;
    var a = f[0], b = f[f.length - 1];
    return (b.y - a.y) / Math.max(1, b.t - a.t);
  }

  // Drag: follows the finger 1:1, a quick flick (over 0.11 px/ms) decides by direction, else the nearer end.
  // A tap toggles on its click, not on pointerup: with reduced motion the tray moves at once, and the click
  // would otherwise land on Join under the finger. A drag's own click is ignored, since the drag already decided.
  var dragged = false;
  grab.addEventListener("pointerdown", function (e) {
    if (drag || e.button) return;
    dragged = false;
    drag = { id: e.pointerId, y0: e.clientY, base: open ? 0 : closedY(), moved: 0, pts: [{ y: e.clientY, t: e.timeStamp }] };
    grab.setPointerCapture(e.pointerId); tray.classList.add("drag");
  });
  grab.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = e.clientY - drag.y0, y = drag.base + d, max = closedY();
    drag.moved = Math.max(drag.moved, Math.abs(d));
    drag.pts.push({ y: e.clientY, t: e.timeStamp });
    drag.pts = drag.pts.filter(function (s) { return e.timeStamp - s.t < 100; });
    if (y < 0) y = -Math.sqrt(-y) * 2.5;          // friction above fully open
    if (y > max) y = max + Math.sqrt(y - max) * 2.5; // and below the docked step
    setY(y);
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = e.clientY - drag.y0, v = speed(drag.pts, e.timeStamp), tap = drag.moved < 6;
    tray.classList.remove("drag"); drag = null;
    if (tap) return;
    dragged = e.type === "pointerup"; // Chrome clicks the grab after a pointerup, so that click must be ignored
    if (Math.abs(v) > 0.11) return set(v < 0);
    var y = (open ? 0 : closedY()) + d; set(y < closedY() / 2);
  }
  grab.addEventListener("pointerup", end); grab.addEventListener("pointercancel", end);
  grab.addEventListener("click", function () { // taps, mouse, and keyboard Enter / Space
    if (dragged) { dragged = false; return; }
    set(!open);
  });

  document.querySelector("[data-how]").addEventListener("click", function () { set(true); });
  document.querySelector("[data-scrim]").addEventListener("click", function () { set(false); });
  document.querySelector("[data-join]").addEventListener("click", function () { set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) { set(false); grab.focus(); } });

  new ResizeObserver(sync).observe(peek);
  new ResizeObserver(sync).observe(tray);
  sync();
  requestAnimationFrame(function () { tray.classList.add("ready"); });
})();
