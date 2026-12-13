/* The space behind every page: one hand-written WebGL canvas (point-sprite stars and lit planets), no library.
   The camera height follows the page (Home 0, Story 36 to 236 with scroll, Projects 300) and eases in from where the last page left it. */
(function () {
  var root = document.documentElement, cv = document.getElementById('sky'), page = document.body.dataset.page;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)'), rad = Math.PI / 180;

  // Page chrome that needs no canvas: top bar hides on scroll down (64 px), returns on scroll up.
  var bar = document.querySelector('.top'), lastY = 0;
  addEventListener('scroll', function () {
    var y = scrollY, d = y - lastY;
    if (Math.abs(d) < 4) return;
    bar.classList.toggle('away', y > 64 && d > 0);
    lastY = y;
  }, { passive: true });
  // Nudge: every 4 s one visible link tilts and settles, one after another.
  var n = 0;
  setTimeout(function () {
    setInterval(function () {
      if (reduce.matches || document.hidden) return;
      var els = [].filter.call(document.querySelectorAll('.sy a,.top nav a'), function (e) { return e.offsetParent !== null; });
      if (!els.length) return;
      var e = els[n++ % els.length];
      e.classList.remove('nudge'); void e.offsetWidth; e.classList.add('nudge');
    }, 4000);
  }, 2000);

  var gl = null;
  try { gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }); } catch (e) { }
  if (!gl) return root.classList.add('nogl');

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function nrm(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function persp(tv, a, n, f) { var o = new Float32Array(16); o[0] = 1 / (tv * a); o[5] = 1 / tv; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; }
  function look(e, c) { var z = nrm(sub(e, c)), x = nrm(crs([0, 1, 0], z)), y = crs(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }
  function mul(a, b) { var o = new Float32Array(16), r, c, k, s; for (c = 0; c < 4; c++) for (r = 0; r < 4; r++) { s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  function tp(m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14], m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]]; }
  function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  function rnd(s) { return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  var HP = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
  // Stars: a = position + size, c = tint. Twinkle by time t; the point size shrinks with distance.
  var VS_S = 'attribute vec4 a;attribute vec3 c;uniform mat4 vp;uniform float sc,t;varying vec3 vc;void main(){vec4 p=vp*vec4(a.xyz,1.);gl_Position=p;float s=a.w*sc/max(p.w,.001);gl_PointSize=clamp(s,1.5,96.);vc=c*min(1.,s*.55)*(.72+.28*sin(t*1.7+a.x*12.9+a.y*7.3+a.z*3.1));}';
  var FS_S = HP + 'varying vec3 vc;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;vec3 s=min(vc*(exp(-r*6.)+.35*exp(-r*1.6)*(1.-r)),1.);gl_FragColor=vec4(s,max(s.r,max(s.g,s.b)));}';
  // Planets: a lit sphere with banded noise, drawn on a camera-facing square so no mesh is needed.
  var VS_P = 'attribute vec2 q;uniform vec2 ctr,rad;varying vec2 v;void main(){v=q*1.7;gl_Position=vec4(ctr+v*rad,0.,1.);}';
  var FS_P = HP + 'varying vec2 v;uniform vec3 L,ca,cb,gl;uniform float rot,bd,em,al;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
    'void main(){float r2=dot(v,v),r=sqrt(r2);vec3 col=vec3(0.);float a=0.;' +
    'if(r2<1.){vec3 N=vec3(v,sqrt(1.-r2));float lo=atan(N.x,N.z)+rot;float b=n(vec2(lo*2.2,N.y*bd)+1.6*n(vec2(lo*3.1+4.,N.y*4.+2.)));' +
    'vec3 base=mix(ca,cb,smoothstep(.28,.72,b));float d=max(dot(N,L),0.);float rim=pow(1.-N.z,2.5);' +
    'col=base*(.09+.91*d)+gl*rim*(.16+.7*d);col=mix(col,base*(.75+.5*N.z)+gl*.25,em);a=smoothstep(1.,.965,r2);}' +
    'float ha=exp(-max(r-1.,0.)*(7.-em*3.5))*(.28+em*.75)*(1.-a)*smoothstep(1.7,1.15,r);vec3 rgb=min(col*a+gl*ha,1.);gl_FragColor=vec4(rgb,max(a,max(rgb.r,max(rgb.g,rgb.b))))*al;}';

  function shader(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  function program(v, f, names) {
    var p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, v)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p);
    var u = { p: p }; names.split(' ').forEach(function (k) { u[k] = gl.getUniformLocation(p, k); }); return u;
  }
  var PS, PP;
  try { PS = program(VS_S, FS_S, 'vp sc t'); PP = program(VS_P, FS_P, 'ctr rad L ca cb gl rot bd em al'); } catch (e) { return root.classList.add('nogl'); }
  var aA = gl.getAttribLocation(PS.p, 'a'), aC = gl.getAttribLocation(PS.p, 'c'), aQ = gl.getAttribLocation(PP.p, 'q');

  var quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  // Premultiplied blend: every fragment writes alpha >= its largest colour channel, the only values the spec defines for a premultiplied canvas.
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

  var r = rnd(11), N = 2600, arr = new Float32Array(N * 7), TINT = [[1, 1, 1], [.78, .85, 1], [.66, .9, 1], [1, .9, .74], [.85, .8, 1]], i, c;
  for (i = 0; i < N; i++) {
    c = TINT[(r() * 5) | 0];
    arr.set([(r() - .5) * 900, r() * 760 - 190, r() * 900 - 620, .5 + r() * r() * 2.6, c[0], c[1], c[2]], i * 7);
  }
  var starBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, starBuf); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);

  var W = 1, H = 1, asp = 1, dpr = 1;
  function size() {
    var w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    if (w === W && h === H && d === dpr) return;
    W = w; H = h; dpr = d; asp = w / Math.max(h, 1); cv.width = Math.round(w * d); cv.height = Math.round(h * d); gl.viewport(0, 0, cv.width, cv.height); dirty = 1;
  }
  function drawStars(VP, tv, t) {
    gl.useProgram(PS.p); gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
    gl.enableVertexAttribArray(aA); gl.enableVertexAttribArray(aC);
    gl.vertexAttribPointer(aA, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(aC, 3, gl.FLOAT, false, 28, 16);
    gl.uniformMatrix4fv(PS.vp, false, VP); gl.uniform1f(PS.sc, H * dpr * .5 / tv); gl.uniform1f(PS.t, t);
    gl.drawArrays(gl.POINTS, 0, N); gl.disableVertexAttribArray(aC);
  }
  function planet(VP, V, tv, pos, R, k) {
    var c = tp(VP, pos); if (c[3] < .2 || k.al <= 0) return;
    var nx = c[0] / c[3], ny = c[1] / c[3], ry = R / (tv * c[3]), rx = ry / asp;
    if (Math.abs(nx) - rx * 1.7 > 1 || Math.abs(ny) - ry * 1.7 > 1) return;
    var lw = nrm(k.L), L = [V[0] * lw[0] + V[4] * lw[1] + V[8] * lw[2], V[1] * lw[0] + V[5] * lw[1] + V[9] * lw[2], V[2] * lw[0] + V[6] * lw[1] + V[10] * lw[2]];
    gl.useProgram(PP.p); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(aQ); gl.vertexAttribPointer(aQ, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(PP.ctr, nx, ny); gl.uniform2f(PP.rad, rx, ry); gl.uniform3fv(PP.L, L);
    gl.uniform3fv(PP.ca, k.ca); gl.uniform3fv(PP.cb, k.cb); gl.uniform3fv(PP.gl, k.gl);
    gl.uniform1f(PP.rot, k.rot); gl.uniform1f(PP.bd, k.bd); gl.uniform1f(PP.em, k.em || 0); gl.uniform1f(PP.al, k.al == null ? 1 : k.al);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  var LD = [-.45, .62, .64];
  var home = { ca: hex('#0E2A5C'), cb: hex('#2C8FA6'), gl: hex('#6FD3E8'), bd: 5, L: LD }, moon = { ca: hex('#59608F'), cb: hex('#A7B0E0'), gl: hex('#A7B0E0'), bd: 7, L: LD };
  var gas = { ca: hex('#B4532A'), cb: hex('#F5C451'), gl: hex('#FF8A80'), bd: 9, L: LD }, ice = { ca: hex('#1F6B4A'), cb: hex('#5FD39A'), gl: hex('#5FD39A'), bd: 4, L: LD };
  var sol = { ca: hex('#FFB703'), cb: hex('#FFE29A'), gl: hex('#FFB703'), bd: 3, em: 1, L: [0, 0, 1] };
  var dawn = document.querySelector('.dawn');

  // Where the camera stood when the last page closed; null on a first visit.
  var y = null, dirty = 1;
  try { y = parseFloat(sessionStorage.getItem('zazai-sky')); } catch (e) { }
  if (isNaN(y)) y = null;
  function scrollP() { var m = document.documentElement.scrollHeight - innerHeight; return m > 0 ? Math.min(1, Math.max(0, scrollY / m)) : 0; }
  function want() { return page === 'home' ? 0 : page === 'story' ? 36 + scrollP() * 200 : 300; }
  if (y === null || reduce.matches) y = want();

  function draw(t, dt) {
    var w = want(), e = reduce.matches ? 1 : Math.min(1, dt * 2.4);
    y += (w - y) * e;
    var p = y / 300, port = asp < 1, tv = Math.tan((port ? 33 : 27) * rad);
    var eye = [Math.sin(p * 2.6) * 10, y, 14 + y * .95], tgt = [port ? 0 : -14 * p, y * .42 + (port ? 6 + p * 46 : 2), -34];
    var V = look(eye, tgt), VP = mul(persp(tv, asp, .5, 6000), V);
    gl.clear(gl.COLOR_BUFFER_BIT); drawStars(VP, tv, t);
    sol.rot = t * .02; sol.al = Math.min(1, Math.max(0, (p - .8) * 6)); planet(VP, V, tv, port ? [118, -250, -1055] : [450, -40, -1090], 110, sol);
    gas.rot = t * .05; planet(VP, V, tv, [port ? 16 : 46, 150, 96], 13, gas);
    ice.rot = t * .04; planet(VP, V, tv, [port ? -22 : 88, 196, 150], 8, ice);
    home.rot = t * .012; planet(VP, V, tv, [0, -64, -34], 60, home);
    moon.rot = t * .03; planet(VP, V, tv, [port ? -9 : -30, 44, 34], 5, moon);
    if (dawn) dawn.style.opacity = Math.max(0, 1 - p * 5);
    if (Math.abs(w - y) > .01) dirty = 1;
  }

  var raf = 0, t0 = 0, last = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!t0) { t0 = last = now; }
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (document.hidden) return;
    size();
    // Under reduced motion the scene holds still: one draw per change (resize or scroll), time fixed at 0.
    if (reduce.matches && !dirty) return;
    dirty = 0; draw(reduce.matches ? 0 : (now - t0) / 1000, dt);
  }
  addEventListener('scroll', function () { dirty = 1; }, { passive: true });
  reduce.addEventListener('change', function () { dirty = 1; });
  function save() { try { sessionStorage.setItem('zazai-sky', y); } catch (e) { } }
  addEventListener('pagehide', save);
  addEventListener('pageshow', function (e) { if (e.persisted) { t0 = 0; dirty = 1; } });
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); cancelAnimationFrame(raf); root.classList.add('nogl'); });
  raf = requestAnimationFrame(tick);
})();
