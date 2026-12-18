/* Auroblade "Age of AI" effects: fine gold glitter that responds to touch,
   plus floating Auroblade script wordmarks with a gold flash. */
(function () {
  if (window.__auroFx) return; window.__auroFx = true;
  var d = document;

  if (!d.querySelector('link[data-auro-font]')) {
    var f = d.createElement('link');
    f.rel = 'stylesheet'; f.setAttribute('data-auro-font', '');
    f.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap';
    d.head.appendChild(f);
  }

  var css = d.createElement('style');
  css.textContent =
    '#auro-glitter{position:fixed;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}' +
    '.auro-mark{position:fixed;z-index:1;pointer-events:none;white-space:nowrap;line-height:1.2;padding:.1em .25em;' +
    "font-family:'Great Vibes','Pinyon Script','Snell Roundhand','Apple Chancery',cursive;font-size:var(--sz,64px);opacity:var(--op,.42);" +
    'background:linear-gradient(100deg,#ff3c5a 0%,#c0102e 38%,#ffd36b 46%,#fff6d0 50%,#ffd36b 54%,#c0102e 62%,#ff3c5a 100%);background-size:300% 100%;' +
    '-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;' +
    'filter:drop-shadow(0 4px 12px rgba(255,31,61,.45));animation:auroFlash 7s ease-in-out infinite,auroBob 11s ease-in-out infinite,auroDrift 14s ease-in-out infinite}' +
    '.auro-mark b{font-weight:400;font-size:1.4em}' +
    '@keyframes auroFlash{0%,62%{background-position:100% 0}82%,100%{background-position:0 0}}' +
    '@keyframes auroBob{0%,100%{transform:translateY(0) rotate(-7deg)}50%{transform:translateY(-16px) rotate(-2deg)}}' +
    '@keyframes auroDrift{50%{margin-top:-50px;margin-left:26px}}' +
    '@media (max-width:700px){.auro-mark{font-size:calc(var(--sz,64px)*.62);opacity:calc(var(--op,.42)*.6)}}' +
    '@media (prefers-reduced-motion:reduce){.auro-mark{animation:auroFlash 7s ease-in-out infinite}}';
  d.head.appendChild(css);

  function init() {
    var marks = [
      'right:3%;top:8%;--sz:62px',
      'left:1%;top:52%;--sz:48px;--op:.35;animation-delay:-3s,-5s,-6s',
      'left:40%;top:86%;--sz:72px;animation-delay:-5s,-8s,-10s'
    ];
    marks.forEach(function (s) {
      var m = d.createElement('div');
      m.className = 'auro-mark'; m.setAttribute('aria-hidden', 'true');
      m.style.cssText = s; m.innerHTML = '<b>A</b>uroblade';
      d.body.insertBefore(m, d.body.firstChild);
    });

    var c = d.createElement('canvas');
    c.id = 'auro-glitter'; c.setAttribute('aria-hidden', 'true');
    d.body.appendChild(c);
    var x = c.getContext('2d'), W, H, D;
    var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function rs() { D = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0); }
    rs(); addEventListener('resize', rs);

    var N = Math.min(520, Math.round(W * H / 2600));
    var P = [], S = [], M = { x: -999, y: -999, on: false };
    for (var i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, r: Math.random() * .7 + .2, s: Math.random() * .18 + .04, t: Math.random() * 6, f: Math.random() * .05 + .02, g: 0 });

    function spark(px, py, v) { S.push({ x: px, y: py, vx: (Math.random() - .5) * v, vy: (Math.random() - .5) * v, r: Math.random() * .6 + .2, l: 1 }); }
    function touch(px, py, burst) {
      M.x = px; M.y = py; M.on = true;
      if (burst) for (var k = 0; k < 14; k++) { var a = Math.random() * 6.283, sp = Math.random() * 2.2 + .6; S.push({ x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: Math.random() * .7 + .25, l: 1 }); }
    }
    addEventListener('pointermove', function (e) { touch(e.clientX, e.clientY, false); if (Math.random() < .35) spark(e.clientX, e.clientY, .8); }, { passive: true });
    addEventListener('pointerdown', function (e) { touch(e.clientX, e.clientY, true); }, { passive: true });
    addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) touch(t.clientX, t.clientY, false); }, { passive: true });
    ['pointerup', 'pointercancel', 'touchend', 'blur'].forEach(function (ev) { addEventListener(ev, function () { M.on = false; }); });
    d.addEventListener('pointerleave', function () { M.on = false; });

    function dot(px, py, r, a) {
      x.globalAlpha = a; x.fillStyle = a > .85 ? '#ffe9a8' : '#e8bf4f';
      x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
      if (a > .9 && r > .6) { x.globalAlpha = a * .25; x.beginPath(); x.arc(px, py, r * 3, 0, Math.PI * 2); x.fill(); }
    }
    (function loop() {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        if (!RM) { p.y -= p.s; p.t += p.f; }
        if (M.on) { var dx = p.x - M.x, dy = p.y - M.y, q = dx * dx + dy * dy; if (q < 16900 && q > 1) { var dd = Math.sqrt(q), k = (1 - dd / 130) * 1.4 / dd; p.vx += dx * k; p.vy += dy * k; p.g = 1; } }
        p.x += p.vx; p.y += p.vy; p.vx *= .92; p.vy *= .92; p.g *= .96;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; } if (p.x < -4) p.x = W + 4; if (p.x > W + 4) p.x = -4; if (p.y > H + 8) p.y = -4;
        var tw = Math.pow(Math.abs(Math.sin(p.t)), 3);
        dot(p.x, p.y, p.r * (1 + p.g * .6), Math.min(1, .15 + .75 * tw + p.g));
      }
      for (var j = S.length - 1; j >= 0; j--) { var s = S[j]; s.x += s.vx; s.y += s.vy; s.vx *= .95; s.vy = s.vy * .95 + .02; s.l -= .018; if (s.l <= 0) { S.splice(j, 1); continue; } dot(s.x, s.y, s.r, s.l); }
      x.globalAlpha = 1; requestAnimationFrame(loop);
    })();
  }
  if (d.body) init(); else d.addEventListener('DOMContentLoaded', init);
})();
