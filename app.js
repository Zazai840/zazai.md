(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var rmq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var RM = rmq.matches;
  var secs = [].slice.call(document.querySelectorAll('.ch')), cur = 0;
  var prog = document.getElementById('prog'), topbar = document.querySelector('.top');
  var tophire = document.getElementById('tophire'), countEl = document.getElementById('count');
  var rail = document.getElementById('rail');

  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function eo(q) { return 1 - Math.pow(1 - q, 3); }
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }

  // Headlines split into words that light up with the scroll.
  secs.forEach(function (sec) {
    var hl = sec.querySelector('.hl');
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) f.appendChild(document.createTextNode(t));
            else { var sp = document.createElement('span'); sp.className = 'w'; sp.textContent = t; f.appendChild(sp); }
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1 && !c.hasAttribute('data-count')) walk(c);
        else if (c.nodeType === 1) c.classList.add('w');
      });
    })(hl);
    sec._words = [].slice.call(hl.querySelectorAll('.w'));
    sec._counts = [].slice.call(sec.querySelectorAll('[data-count]'));
  });

  // Chapter rail (desktop).
  var tops = [];
  secs.forEach(function (sec, i) {
    var b = document.createElement('button');
    var tag = sec.querySelector('.tag');
    var name = tag ? tag.textContent.replace('##', '').trim().replace(/^(\d+)/, '$1 ') : 'End';
    b.setAttribute('aria-label', name); b.setAttribute('data-label', name);
    b.onclick = function () { window.scrollTo(0, tops[i] + (i ? 120 : 0)); };
    rail.appendChild(b);
  });
  var railBtns = [].slice.call(rail.querySelectorAll('button'));

  // Segmented progress strip (one segment per chapter) and the Back / Next dock.
  secs.forEach(function () { prog.appendChild(document.createElement('i')); });
  var segs = [].slice.call(prog.children), dock = document.getElementById('dock');
  var backBtn = document.getElementById('back'), nextBtn = document.getElementById('next');
  function go(i) {
    i = Math.max(0, Math.min(secs.length - 1, i));
    window.scrollTo({ top: tops[i] + (i ? 120 : 0), behavior: RM ? 'auto' : 'smooth' });
  }
  backBtn.onclick = function () { go(cur - 1); };
  nextBtn.onclick = function () { go(cur + 1); };

  // ---- chapter 03/07/08/09 scenery
  var teams = document.getElementById('teams'), tdots = [];
  for (var i = 0; i < 24; i++) {
    var c = el('circle', { r: 7, fill: i % 4 === 0 ? 'var(--acc)' : 'var(--fg)', opacity: .85 });
    var t = i % 4, g = (i / 4) | 0;
    tdots.push({ el: c, sx: 20 + ((i * 137) % 520), sy: 15 + ((i * 71) % 110), tx: 70 + t * 140 + (g % 3 - 1) * 20, ty: 50 + (g > 2 ? 24 : 0) });
    teams.appendChild(c);
  }
  var t130 = document.getElementById('t130'), cells = [];
  for (var j = 0; j < 130; j++) {
    cells.push(t130.appendChild(el('rect', { x: (j % 26) * 21 + 2, y: ((j / 26) | 0) * 22 + 4, width: 15, height: 15, rx: 3, fill: 'var(--dim)' })));
  }
  var win = cells[61];

  // ---- chapter 06 space scene
  var stars = [], stv = document.getElementById('stars');
  for (var si = 0; si < 70; si++) {
    var z = 1 + (si % 3);
    var s2 = el('circle', { cx: ((si * 97) % 400) + ((si * 13) % 7), cy: (si * 151) % 660, r: z === 3 ? 2.2 : z === 2 ? 1.4 : .8, fill: '#eef2f7', opacity: z === 3 ? .9 : .55 });
    stv.appendChild(s2); stars.push({ el: s2, z: z });
  }
  [[30, 90, 90, 40], [300, 200, 360, 230], [20, 610, 90, 640], [250, 560, 330, 600], [340, 40, 390, 30], [360, 470, 395, 500]].forEach(function (L) {
    var l = el('line', { x1: L[0], y1: L[1], x2: L[2], y2: L[3], stroke: '#eef2f7', 'stroke-width': .8, opacity: .45 });
    stv.appendChild(l); stars.push({ el: l, z: 1 });
  });
  var eqs = [].slice.call(document.querySelectorAll('#eqs span'));
  var jet = document.getElementById('jet'), sat = document.getElementById('sat');
  var fp = document.getElementById('fp'), FPL = fp.getTotalLength(), rocket = document.getElementById('rocket'), pg = document.getElementById('puffs'), puffs = [];
  [.12, .26, .4, .54, .68, .82].forEach(function (q) {
    var pt = fp.getPointAtLength(q * FPL), g = el('g', { transform: 'translate(' + pt.x + ' ' + (pt.y + 6) + ')', opacity: 0 });
    [[-8, 0, 8], [4, -4, 9], [13, 3, 7]].forEach(function (cc) { g.appendChild(el('circle', { cx: cc[0], cy: cc[1], r: cc[2] })); });
    pg.appendChild(g); puffs.push({ el: g, q: q });
  });
  function wave(id, ph, p) {
    var d = '', n = Math.max(2, Math.round(140 * p));
    for (var k = 0; k < n; k++) { var x = k * 4; d += (k ? 'L' : 'M') + x + ' ' + (55 + 40 * Math.sin(x / 38 + ph)).toFixed(1); }
    document.getElementById(id).setAttribute('d', d);
  }

  // ---- chapter 10 race track
  // Beat starts as fractions of the pinned scroll (about 520 px apart). A number counts for
  // COUNT of the range and is final before the next beat's crossfade begins.
  var B = [.06, .26, .46, .66], COUNT = .14, W = .02;
  var FL = B.map(function (b) { return (b + COUNT - .02) / .96; });
  var fde = document.querySelector('.fde');
  var beats = [].slice.call(fde.querySelectorAll('.t-beat'));
  var nums = [].slice.call(fde.querySelectorAll('[data-n]'));
  var plus = fde.querySelector('[data-plus]');
  function fmt(n, comma) { n = Math.round(n); return comma ? n.toLocaleString('en-GB') : String(n); }
  function bq(i, p) { var q = cl((p - B[i]) / COUNT); return RM ? (q > 0 ? 1 : 0) : q; }
  // Share of beat i that is on screen: linear in over 2W centred on its start, out over the
  // same window centred on the next beat's start, so two beats always sum to full opacity.
  function inq(i, p) { var q = cl((p - (B[i] - W)) / (2 * W)); return RM ? (p >= B[i] - 1e-6 ? 1 : 0) : q; }
  function beatOpacity(i, p) { return inq(i, p) * (i < 3 ? 1 - inq(i + 1, p) : 1); }

  var crowd = document.getElementById('crowd'), dots = [];
  for (var d = 0; d < 140; d++) dots.push(crowd.appendChild(document.createElement('i')));
  var days = document.getElementById('days'), dbars = [];
  for (var dj = 0; dj < 3; dj++) {
    days.appendChild(el('rect', { x: dj * 116, y: 0, width: 108, height: 14, rx: 7, fill: 'var(--line)' }));
    var fg = el('rect', { x: dj * 116, y: 0, width: 0, height: 14, rx: 7, fill: 'var(--acc)' });
    days.appendChild(fg); dbars.push(fg);
    var tx = el('text', { x: dj * 116, y: 36, 'font-size': 13, fill: 'var(--mute)' }); tx.textContent = 'DAY ' + (dj + 1) + ' · 4H'; days.appendChild(tx);
  }
  var tsvg = document.getElementById('tsvg'), FLAB = ['1,400', '40+', '79ms', '12h'], flags = [];
  tsvg.appendChild(el('line', { x1: 10, y1: 44, x2: 340, y2: 44, stroke: 'var(--line)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  var done = tsvg.appendChild(el('line', { x1: 10, y1: 44, x2: 10, y2: 44, stroke: 'var(--acc)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  [0, 1].forEach(function (r) { for (var c = 0; c < 2; c++) {
    tsvg.appendChild(el('rect', { x: 334 + c * 6, y: 32 + r * 6, width: 6, height: 6, fill: (r + c) % 2 ? 'var(--line)' : 'var(--fg)' }));
    tsvg.appendChild(el('rect', { x: 334 + c * 6, y: 44 + r * 6, width: 6, height: 6, fill: (r + c) % 2 ? 'var(--fg)' : 'var(--line)' })); } });
  FL.forEach(function (f, k) {
    var x = 10 + f * 330, g = el('g', {});
    g.appendChild(el('line', { x1: x, y1: 44, x2: x, y2: 16, stroke: 'var(--mute)', 'stroke-width': 1.5 }));
    var fl = el('path', { d: 'M' + x + ' 16 L' + (x + 14) + ' 21 L' + x + ' 26 Z', fill: 'var(--line)' }); g.appendChild(fl);
    var t = el('text', { x: x, y: 76, 'font-size': 14, 'text-anchor': 'middle', fill: 'var(--mute)' }); t.textContent = FLAB[k]; g.appendChild(t);
    tsvg.appendChild(g); flags.push({ fl: fl, t: t });
  });
  var runner = tsvg.appendChild(el('circle', { cx: 10, cy: 44, r: 9, fill: 'var(--acc)', stroke: 'var(--bg)', 'stroke-width': 3 }));
  var arc = document.getElementById('arc'), needle = document.getElementById('needle');
  function setNeedle(ms) {
    var f = cl(ms / 500), a = Math.PI * (1 - f);
    needle.setAttribute('x2', (150 + 102 * Math.cos(a)).toFixed(1)); needle.setAttribute('y2', (150 - 102 * Math.sin(a)).toFixed(1));
    arc.setAttribute('stroke-dashoffset', (1 - f).toFixed(3));
  }
  function fdeFrame(p) {
    nums.forEach(function (n) {
      var a = n.getAttribute('data-n').split(','), b = +n.closest('[data-b]').getAttribute('data-b');
      n.textContent = fmt(+a[0] + (+a[1] - +a[0]) * eo(bq(b, p)), a[2]);
    });
    plus.classList.toggle('on', bq(1, p) >= 1);
    beats.forEach(function (bt, i) {
      var o = beatOpacity(i, p);
      bt.style.opacity = o.toFixed(3);
      bt.style.visibility = o > 0 ? 'visible' : 'hidden';
      bt.style.transform = RM ? 'none' : 'scale(' + (.94 + .06 * inq(i, p)).toFixed(3) + ')';
    });
    var rp = cl((p - .02) / .96);
    if (RM) { rp = 0; FL.forEach(function (f, k) { if (bq(k, p) >= 1) rp = f; }); }
    var rx = 10 + rp * 330;
    runner.setAttribute('cx', rx.toFixed(1)); done.setAttribute('x2', rx.toFixed(1));
    flags.forEach(function (f, k) {
      var on = rp >= FL[k] - .005;
      f.fl.setAttribute('fill', on ? 'var(--acc)' : 'var(--line)'); f.t.setAttribute('fill', on ? 'var(--fg)' : 'var(--mute)');
    });
    var c0 = Math.round(1400 * eo(bq(0, p)) / 10); dots.forEach(function (d, k) { d.classList.toggle('on', k < c0); });
    setNeedle(487 + (79 - 487) * eo(bq(2, p)));
    var hh = 12 * eo(bq(3, p)); dbars.forEach(function (r, k) { r.setAttribute('width', (108 * cl((hh - k * 4) / 4)).toFixed(1)); });
  }

  // ---- chapter 11 OpenStream: a face speaks a stream into a laptop
  var osky = document.getElementById('osky'), ostars = [], oseed = 7;
  function rnd() { oseed = (oseed * 16807) % 2147483647; return oseed / 2147483647; }
  // Keep stars off the face, the stream and the laptop so nothing crosses the drawing.
  function busy(x, y) { return (x > 20 && x < 185 && y > 10 && y < 215) || (x > 105 && y > 165); }
  for (var oi = 0, made = 0; made < 30 && oi < 400; oi++) {
    var ox = rnd() * 300, oy = rnd() * 290;
    if (busy(ox, oy)) continue;
    var oz = 1 + made % 3; made++;
    var os1 = el('circle', { cx: ox.toFixed(1), cy: oy.toFixed(1), r: oz === 3 ? 1.5 : oz === 2 ? 1 : .6, fill: '#eef2f7', opacity: oz === 3 ? .85 : .45 });
    osky.appendChild(os1); ostars.push({ el: os1, z: oz });
  }
  var osp = document.getElementById('osp'), OSPL = osp.getTotalLength();
  var OLINES = ['move the launch', 'to friday, and', 'send the specs.'], OALL = OLINES.join(' ');
  var otxt = document.getElementById('otxt');
  var otl = OLINES.map(function (l, k) { return otxt.appendChild(el('text', { x: 144, y: 200 + k * 15 })); });
  var ocaret = otxt.appendChild(el('rect', { width: 5, height: 1.6, opacity: 0 }));
  var owave = document.getElementById('owave'), ochip = document.getElementById('ochip'), osat = document.getElementById('osat');
  var oface = [].slice.call(document.querySelectorAll('#oface path')), olap = [].slice.call(document.querySelectorAll('#olap path'));
  function opt(s) { return osp.getPointAtLength(cl(s) * OSPL); }
  function oang(s) { var a = opt(s - .01), b = opt(s + .01); return Math.atan2(b.y - a.y, b.x - a.x); }
  function setDraw(list, q) { list.forEach(function (e) { e.style.strokeDasharray = '1'; e.style.strokeDashoffset = (1 - q).toFixed(3); }); }
  // p is the chapter's pinned progress, 0 to 1. The face draws, the laptop draws, the wave runs
  // from the mouth to the screen and flattens as it lands, then the words type.
  function openFrame(p) {
    ostars.forEach(function (o) { o.el.setAttribute('transform', 'translate(0 ' + ((.5 - p) * o.z * 24).toFixed(1) + ')'); });
    osat.setAttribute('transform', 'translate(' + (250 - p * 70).toFixed(1) + ' ' + (40 + p * 18).toFixed(1) + ') rotate(' + (-18 + p * 30).toFixed(1) + ')');
    setDraw(oface, RM ? 1 : eo(cl(p / .16)));
    setDraw(olap, RM ? 1 : eo(cl((p - .06) / .16)));
    var h = RM ? 1 : cl((p - .18) / .26), f = p * 5.5;
    var typed = RM ? OALL.length : Math.round(OALL.length * cl((p - .4) / .4));
    var flow = RM ? 0 : 1 - cl((p - .82) / .1);
    var d = '', n = 70;
    for (var j = 0; j <= n; j++) {
      var s = h * j / n, P = opt(s), an = oang(s) + Math.PI / 2;
      var o = 7 * Math.pow(1 - s, 1.3) * flow * Math.sin(s * 44 - f * 6);
      d += (j ? 'L' : 'M') + (P.x + Math.cos(an) * o).toFixed(1) + ' ' + (P.y + Math.sin(an) * o).toFixed(1);
    }
    owave.setAttribute('d', h > 0 && flow > 0 ? d : '');
    owave.setAttribute('opacity', (.25 + .75 * flow).toFixed(2));
    var left = typed, last = null;
    otl.forEach(function (t, k) {
      var L = OLINES[k], c = Math.max(0, Math.min(L.length, left));
      t.textContent = L.slice(0, c); left -= L.length + 1;
      if (c > 0) last = { t: t, k: k, c: c };
    });
    if (last && typed < OALL.length) {
      ocaret.setAttribute('x', 144 + last.t.getComputedTextLength() + 1); ocaret.setAttribute('y', 200 + last.k * 15 + 2); ocaret.setAttribute('opacity', 1);
    } else ocaret.setAttribute('opacity', 0);
    var cq = RM ? 1 : cl((p - .84) / .06);
    ochip.setAttribute('opacity', cq); ochip.setAttribute('transform', 'translate(0 ' + ((1 - cq) * 4).toFixed(1) + ')');
  }

  // ---- chapter 12 NoSzn: the hoodie fills as the follower count climbs
  var hfill = document.getElementById('hfill'), nzn = document.getElementById('nzn');
  function noszFrame(p) {
    var q = RM ? 1 : eo(cl((p - .12) / .66));
    nzn.innerHTML = q >= 1 ? '20<span class="ser">k</span>' : Math.round(20000 * q).toLocaleString('en-GB');
    hfill.setAttribute('y', (150 - 138 * q).toFixed(1)); hfill.setAttribute('height', (138 * q + 12).toFixed(1));
  }

  // ---- theme switch: Paper by default, Ink on the moon
  var themeBtn = document.getElementById('theme'), themeMeta = document.querySelector('meta[name="theme-color"]');
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>';
  function paintTheme() {
    var ink = document.documentElement.getAttribute('data-theme') === 'ink';
    themeBtn.innerHTML = ink ? SUN : MOON;
    themeBtn.setAttribute('aria-label', ink ? 'Switch to paper' : 'Switch to ink');
    if (themeMeta) themeMeta.setAttribute('content', ink ? '#0e1a2b' : '#eef2f7');
  }
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'ink' ? 'paper' : 'ink';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('zazai-theme', next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  var PIN = { fde: fdeFrame, open: openFrame, noszn: noszFrame };

  // ---- scroll loop
  var ticking = false;
  function measure() {
    var y = window.scrollY;
    tops = secs.map(function (s) { return s.getBoundingClientRect().top + y; });
  }
  function frame() {
    ticking = false;
    var st = window.scrollY, vh = window.innerHeight;
    var heroOn = st > secs[0].offsetHeight - vh * .5;
    tophire.classList.toggle('on', heroOn); tophire.tabIndex = heroOn ? 0 : -1;
    var c = 0, u = 0;
    secs.forEach(function (sec, i) {
      var top = tops[i], h = sec.offsetHeight;
      if (st + vh * .5 >= top) c = i;
      if (st + 64 >= top) u = i; // the chapter under the 64 px top bar
      var p = cl((st - top + vh * .55) / (h - vh * .45));
      var near = st + vh > top - 40 && st < top + h + 40;
      if (!near) return;
      var k = sec.getAttribute('data-k');
      if (sec.hasAttribute('data-pin')) {
        // Pinned chapters (10, 11, 12) run their own progress from top to release; their
        // headline words light on the way in, before the chapter pins.
        PIN[k](cl((st - top) / (h - vh)));
        var wr = cl((st - top + vh * .6) / (vh * .6 + (h - vh) * .1));
        sec._words.forEach(function (w, n) { w.classList.toggle('on', RM || wr > n / sec._words.length + .02); });
        return;
      }
      var pv = RM ? 1 : p;
      sec.style.setProperty('--p', pv.toFixed(3));
      sec._words.forEach(function (w, n) { w.classList.toggle('on', RM || i === 0 || p > n / sec._words.length * .5 + .02); });
      sec._counts.forEach(function (e) {
        var a = e.getAttribute('data-count').split(',').map(Number), q = eo(cl((pv - a[2]) / (a[3] - a[2])));
        e.textContent = Math.round(a[0] + (a[1] - a[0]) * q);
      });
      if (k === 'alevels') {
        var q = cl((pv - .15) / .5);
        sec.querySelectorAll('.pc').forEach(function (pc) {
          var x = +pc.getAttribute('data-x') || 0, y = +pc.getAttribute('data-y') || 0;
          pc.style.transform = 'translate(' + (x * (1 - q)) + 'px,' + (y * (1 - q)) + 'px) rotate(' + ((1 - q) * x / 12) + 'deg)';
          pc.style.opacity = .3 + .7 * q;
        });
      }
      if (k === 'code') sec.querySelectorAll('.term div').forEach(function (e, m) { e.classList.toggle('on', pv > .12 + m * .12); });
      if (k === 'freelance') {
        var q2 = cl((pv - .15) / .45);
        sec.querySelectorAll('.draw path').forEach(function (pa) { pa.style.strokeDasharray = '1'; pa.style.strokeDashoffset = 1 - q2; });
        sec.querySelector('.land').setAttribute('opacity', q2 >= 1 ? 1 : 0);
      }
      if (k === 'cafe') {
        var lv = [.9, .75, .8];
        sec.querySelectorAll('.bar .f').forEach(function (f, m) {
          var v = pv < .55 ? lv[m] - cl(pv / .55) * (lv[m] - .12 - m * .03) : .92;
          f.style.transform = 'scaleY(' + v.toFixed(3) + ')'; f.classList.toggle('low', v < .3);
        });
        document.getElementById('reorder').classList.toggle('on', pv > .55);
      }
      if (k === 'edtech') sec.querySelectorAll('.stamp').forEach(function (e, m) { e.classList.toggle('on', pv > .3 + m * .2); });
      if (k === 'degree') {
        var q3 = cl((pv - .1) / .5), ps = RM ? .5 : p;
        stars.forEach(function (o) { o.el.setAttribute('transform', 'translate(0 ' + ((.5 - ps) * o.z * 60).toFixed(1) + ')'); });
        eqs.forEach(function (e) { e.style.transform = 'translateY(' + (ps * (+e.dataset.s)).toFixed(1) + 'px) rotate(' + e.dataset.r + 'deg)'; });
        var jw = sec.querySelector('.stk').clientWidth;
        jet.style.transform = 'translate(' + ((jw + 280) * (RM ? .45 : cl((p - .05) / .9))).toFixed(0) + 'px,' + (-60 * ps).toFixed(0) + 'px)';
        sat.style.transform = 'translateY(' + (-30 * ps).toFixed(0) + 'px) rotate(' + (ps * 25).toFixed(0) + 'deg)';
        document.getElementById('path').style.strokeDashoffset = 1 - q3;
        var pt = fp.getPointAtLength(q3 * FPL), pt2 = fp.getPointAtLength(Math.min(FPL, q3 * FPL + 2));
        rocket.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ') rotate(' + (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI + 90).toFixed(1) + ')');
        puffs.forEach(function (pf) { pf.el.setAttribute('opacity', RM ? 0 : q3 > pf.q ? Math.max(0, .9 - (q3 - pf.q) * 1.2).toFixed(2) : 0); });
        document.getElementById('first').classList.toggle('on', q3 >= 1);
      }
      if (k === 'founders') {
        var q4 = cl((pv - .15) / .5), e4 = q4 * q4 * (3 - 2 * q4);
        tdots.forEach(function (o) { o.el.setAttribute('cx', o.sx + (o.tx - o.sx) * e4); o.el.setAttribute('cy', o.sy + (o.ty - o.sy) * e4); });
      }
      if (k === 'imperial') {
        var n = Math.round(cl((pv - .1) / .4) * 130);
        cells.forEach(function (ce, m) { ce.setAttribute('fill', m < n ? 'var(--line)' : 'var(--dim)'); });
        var lit = pv > .55;
        win.setAttribute('fill', lit ? 'var(--acc)' : (n > 61 ? 'var(--line)' : 'var(--dim)'));
        win.setAttribute('transform', lit ? 'translate(-6 -6)' : '');
        win.setAttribute('width', lit ? 27 : 15); win.setAttribute('height', lit ? 27 : 15);
      }
      if (k === 'paper') { var q5 = cl((pv - .1) / .5); wave('w1', 0, q5); wave('w2', 2.094, q5); wave('w3', 4.189, q5); }
    });
    cur = c;
    var ck = secs[u].getAttribute('data-k');
    var night = ck === 'degree' || ck === 'open';
    topbar.classList.toggle('space', night); dock.classList.toggle('space', night);
    segs.forEach(function (sg, i) { sg.classList.toggle('on', i <= c); });
    backBtn.hidden = c === 0; nextBtn.hidden = c === secs.length - 1;
    railBtns.forEach(function (b, i) { b.classList.toggle('on', i === c); if (i === c) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    countEl.textContent = (c < 10 ? '0' : '') + c + ' of ' + (secs.length - 1);
  }
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', function () { measure(); schedule(); });
  window.addEventListener('load', function () { measure(); frame(); });
  if (rmq.addEventListener) rmq.addEventListener('change', function (e) { RM = e.matches; frame(); });
  measure(); frame();
})();
