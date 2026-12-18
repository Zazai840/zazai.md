(function () {
  "use strict";

  var COPY = {
    h0: "Your next patient could fit a trial.", d0: "Bluebridge tells you before they sit down.",
    k0: "n = 13, waiting. Tap anyone.", kn: "You can’t tell by looking.",
    h1: "Maya might. Now you know.", d1: "Only you see this. Trial teams never see her records.",
    h2: "You’re on the list.", d2: "One last thing. Maya’s trial letter still needs delivering.", k2: "One letter, one person it could suit.",
    h3: "The trial reached Maya.",
    r1: "GP or practice", r2: "Trial team", r3: "Patient", r4: "Investor",
    e1: "You gave her a choice she didn’t know she had.",
    e2: "Your study is in her hands. The choice is hers.",
    e3: "One day, a letter like this could find you.",
    e4: "This is the moment you’d be backing.",
    f: "You’re on the list. We’ll email you when Bluebridge is ready for practices.",
    p1: "Repeat prescription.", p2: "Bad knee.", p3: "Blood pressure check.", p4: "Sore throat.",
    p5: "Flu jab.", p6: "Ear’s blocked.", p8: "Test results.", p9: "Asthma review.", p10: "Back pain.",
    p11: "Waiting for Dad.", p12: "Blood test.", p13: "I’m building a tower."
  };
  var WHO = {
    p1: "the woman with a grey bun", p2: "the man in a yellow jumper", p3: "the bald man with a white beard",
    p4: "the red-haired woman", p5: "the man in a flat cap", p6: "the woman in a navy headscarf",
    maya: "the woman with silver curls", p8: "the girl in a pink jumper", p9: "the woman with curly hair",
    p10: "the man in a red jumper", p11: "the boy in a striped jumper", p12: "the woman in a lilac jumper",
    p13: "the child with building blocks"
  };

  // Every position below is in the room picture's own pixels (1218 x 1292).
  var W = 1218, H = 1292;
  // Each person's looking-up cut-out: left, top, width, height.
  var BOX = {
    p1: [27, 178, 248, 281], p2: [15, 412, 249, 236], p3: [8, 625, 254, 228], p4: [7, 826, 254, 228],
    p5: [4, 1032, 255, 247], p6: [887, 186, 302, 287], maya: [958, 424, 246, 226], p8: [966, 622, 246, 228],
    p9: [963, 827, 249, 224], p10: [958, 1031, 257, 247], p11: [361, 567, 167, 290], p12: [683, 569, 178, 285],
    p13: [315, 979, 248, 222], doc: [518, 0, 164, 220], doc2: [517, 2, 171, 222]
  };
  // Where each speech bubble points from, and where the letter passes them.
  var AT = {
    p1: [140, 300], p2: [120, 505], p3: [120, 690], p4: [120, 900], p5: [110, 1100], p6: [1085, 270],
    maya: [1100, 500], p8: [1110, 690], p9: [1110, 900], p10: [1110, 1100], p11: [440, 650],
    p12: [775, 650], p13: [375, 1050], doc: [600, 90]
  };
  var PEOPLE = ["p1", "p2", "p3", "p4", "p5", "p6", "maya", "p8", "p9", "p10", "p11", "p12", "p13"];
  var LETTER_MS = 1300, EIO = "cubic-bezier(.65,0,.35,1)", EO = "cubic-bezier(.23,1,.32,1)";

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var stage = $("[data-stage]"), pic = $("[data-pic]"), note = $("[data-note]"), fx = $("[data-fx]"), sky = $("[data-sky]");
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var S = { beat: 0, role: "", open: "", taps: 0 }, run = 0, anims = [], IMG = {};

  function art(name) { return "assets/art/" + name + ".webp"; }
  function say(t) { $("[data-live]").textContent = t; }
  // Timers from an earlier beat must not fire into a later one, so each carries the run it belongs to.
  function after(ms, fn) { var r = run; if (calm.matches) fn(); else setTimeout(function () { if (r === run) fn(); }, ms); }
  function pct(v, of) { return v / of * 100 + "%"; }

  PEOPLE.concat("doc", "doc2").forEach(function (k) {
    var b = BOX[k], n = document.createElement("img");
    n.src = art(k); n.alt = ""; n.decoding = "async";
    n.style.cssText = "left:" + pct(b[0], W) + ";top:" + pct(b[1], H) + ";width:" + pct(b[2], W) + ";height:" + pct(b[3], H);
    $("[data-sprites]").appendChild(n); IMG[k] = n;
    if (k === "doc" || k === "doc2") return;
    var h = document.createElement("button");
    h.type = "button"; h.dataset.who = k;
    h.setAttribute("aria-label", k === "maya" ? "Ask " + WHO[k] : "Ask " + WHO[k] + " why they are here");
    h.style.cssText = "left:" + pct(b[0], W) + ";top:" + pct(b[1] + b[3] * .08, H) + ";width:" + pct(b[2], W) + ";height:" + pct(b[3] * .84, H);
    h.onclick = function () { ask(k); };
    $("[data-hits]").appendChild(h);
  });
  new Image().src = art("env"); new Image().src = art("mayac");

  function pos(x, y) { var u = pic.offsetWidth / W; return [pic.offsetLeft + x * u, pic.offsetTop + y * u]; }
  function off() { Object.keys(IMG).forEach(function (k) { IMG[k].classList.remove("on"); }); }
  function on(k) { IMG[k].classList.add("on"); }

  function bubble() {
    var b = $("[data-bub]"); b.hidden = !S.open; if (!S.open) return;
    var a = AT[S.open], q = pos(a[0], a[1]), u = pic.offsetWidth, l = a[0] < 700, side = a[0] < 300 || a[0] > 1000;
    var gx = u * (side ? .12 : .07), gy = u * (side ? -.01 : .1);
    b.textContent = COPY[S.open]; b.className = "bub " + (l ? "l" : "r");
    b.style.left = l ? q[0] + gx + "px" : "auto";
    b.style.right = l ? "auto" : stage.clientWidth - q[0] + gx + "px";
    b.style.bottom = stage.clientHeight - q[1] + gy + "px";
  }
  function ask(k) {
    if (S.beat) return;
    if (k === "maya") return go(1);
    off();
    if (S.open === k) { S.open = ""; return bubble(); }
    S.open = k; S.taps++; on(k); bubble(); say(COPY[k]);
    if (S.taps > 1) $("[data-k]").textContent = COPY.kn;
  }
  function place() {
    var q = pos(644, 322);
    note.style.right = stage.clientWidth - q[0] + "px"; note.style.top = q[1] + "px";
    bubble();
  }

  function head(b) {
    $("[data-h]").textContent = COPY["h" + b];
    $("[data-d]").textContent = b === 3 ? COPY["e" + S.role.slice(1)] : COPY["d" + b];
    if (b === 0 || b === 2) $("[data-k]").textContent = COPY["k" + b];
    var t = $(".top"); t.classList.remove("sw");
    if (b) { void t.offsetWidth; t.classList.add("sw"); }
  }
  function panel(b) { $$(".low").forEach(function (p) { p.classList.toggle("on", +p.dataset.p === b); }); }
  function lock(x) { $$(".roles button").forEach(function (b) { b.disabled = x; b.setAttribute("aria-pressed", String(b.dataset.role === S.role)); }); }

  function quiet() { anims.forEach(function (a) { a.cancel(); }); anims = []; fx.textContent = ""; sky.textContent = ""; }
  function mo(n, f, o) { o.fill = o.fill || "backwards"; var a = n.animate(f, o); anims.push(a); return a; }
  // Maya in her chair, looking up: shown from the moment she is found.
  function maya() {
    var b = BOX.maya, i = document.createElement("img");
    i.src = art("mayac"); i.alt = "";
    i.style.cssText = "left:" + pct(b[0], W) + ";bottom:" + pct(H - b[1] - b[3], H) + ";width:" + pct(b[2], W);
    fx.appendChild(i);
  }
  // The Halo is drawn only once the letter has reached her.
  function halo(play) {
    var b = BOX.maya, x = b[0] + b[2] / 2, y = b[1] + b[3] / 2 + 6, R = 210, g = document.createElement("i");
    g.className = "gl halo";
    g.style.cssText = "left:" + pct(x - R, W) + ";top:" + pct(y - R, H) + ";width:" + pct(2 * R, W);
    fx.appendChild(g);
    if (play) mo(g, [{ opacity: 0, transform: "scale(.75)" }, { opacity: 1, transform: "scale(1)" }], { duration: 520, easing: EO });
  }

  function go(b) {
    run++; quiet();
    S.beat = b; S.role = ""; S.open = ""; S.taps = 0;
    stage.dataset.beat = b; off();
    note.classList.remove("done"); note.classList.toggle("on", b === 1);
    $("[data-hits]").hidden = b !== 0;
    lock(false); head(b); panel(b); place();
    if (b > 0) maya();
    if (b === 1) { on("doc2"); say(COPY.h1 + " " + COPY.d1); }
    if (b === 2) say(COPY.h2 + " " + COPY.d2 + " " + $("#bb-role-q").textContent);
  }

  // Catmull-Rom points to one smooth cubic path, so the letter glides instead of turning corners.
  function bez(p) {
    var d = "M" + p[0].join(" ");
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
      d += "C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].join(" ");
    }
    return d;
  }
  function send(k) {
    if (S.beat !== 2) go(2);
    S.role = k; lock(true);
    if (calm.matches) return finale(false);
    var st = stage.getBoundingClientRect(), c = $('.roles [data-role="' + k + '"]').getBoundingClientRect();
    var from = [c.left - st.left + c.width / 2, c.top - st.top + c.height / 2], u = pic.offsetWidth / W;
    var path = [from].concat([[880, 1180], [900, 900], [880, 690], [972, 632]].map(function (p) { return pos(p[0], p[1]); }));
    var n = document.createElement("img");
    n.src = art("env"); n.alt = ""; n.className = "go"; n.style.width = 112 * u + "px";
    n.style.offsetPath = 'path("' + bez(path) + '")'; n.style.offsetRotate = "0deg"; n.style.offsetDistance = "100%";
    sky.appendChild(n);
    mo(n, [{ offsetDistance: "0%" }, { offsetDistance: "100%" }], { duration: LETTER_MS, easing: EIO });
    // People look up as the letter passes their row, bottom row first.
    PEOPLE.filter(function (x) { return x !== "maya"; }).concat("doc").forEach(function (x) {
      var t = Math.max(0, Math.min(1, (1250 - AT[x][1]) / 1250)) * LETTER_MS * .9;
      after(t, function () { if (x === "doc") IMG.doc2.classList.remove("on"); on(x); });
    });
    after(LETTER_MS, function () { finale(true); });
  }
  function finale(play) {
    S.beat = 3; stage.dataset.beat = 3;
    var letter = sky.querySelector(".go");
    if (letter && play) mo(letter, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: EO, fill: "forwards" });
    if (!play) { sky.textContent = ""; IMG.doc2.classList.remove("on"); PEOPLE.forEach(on); on("doc"); }
    on("maya"); halo(play && !calm.matches);
    note.classList.remove("done"); note.classList.add("on");
    head(3); panel(3); place();
    after(play ? 260 : 0, function () { note.classList.add("done"); });
    say(COPY.h3 + " " + COPY["e" + S.role.slice(1)] + " Maya, 58. Invited. " + COPY.f);
  }

  ["r1", "r2", "r3", "r4"].forEach(function (k) {
    var b = document.createElement("button");
    b.type = "button"; b.dataset.role = k; b.textContent = COPY[k]; b.setAttribute("aria-pressed", "false");
    b.onclick = function () { if (!S.role) send(k); };
    $(".roles").appendChild(b);
  });

  $("[data-find]").onclick = function () { go(1); };
  // "Join the waitlist" at the foot of the open tray: tray.js closes the tray, this moves to the email step.
  $("[data-join]").addEventListener("click", function () { if (S.beat !== 1) go(1); $("[data-email]").focus({ preventScroll: true }); });

  // Stand-in waitlist: it checks the email and saves and sends nothing.
  // Connect a form service here when real sign-ups are approved: save the email on Join,
  // add who they are when they pick a sender, and show an error with a retry if saving fails.
  function check(form, input, onOk) {
    var err = form.querySelector(".err");
    function submit(e) {
      e.preventDefault();
      var ok = /^\S+@\S+\.\S{2,}$/.test(input.value.trim());
      err.hidden = ok; input.setAttribute("aria-invalid", String(!ok));
      if (ok) input.removeAttribute("aria-describedby"); else input.setAttribute("aria-describedby", err.id);
      if (!ok) return input.focus({ preventScroll: true });
      input.blur(); onOk();
    }
    form.addEventListener("submit", submit);
    input.addEventListener("input", function () { err.hidden = true; });
  }
  check($("[data-form]"), $("[data-email]"), function () { go(2); });
  function size() { stage.classList.toggle("wide", stage.clientWidth >= 940); place(); }
  new ResizeObserver(size).observe(stage);
  if (document.fonts) document.fonts.ready.then(place);
  go(0);
  // The page works without its service worker (it only adds offline use), so a failed registration is not shown.
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
})();
