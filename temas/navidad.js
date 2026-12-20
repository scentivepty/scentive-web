/* Scentive · Tema de Navidad y Año Nuevo.
   Solo se carga cuando datos.js trae tema "navidad" (o con ?tema=navidad en la dirección).
   No cambia nada del tema normal: se pone encima y desaparece al apagarlo. */
(function () {
  'use strict';
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  function t(es, en) { return lang === 'en' ? en : es; }
  function season() {
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    return { ny: (m === 11 && day >= 26) || m === 0, year: m === 11 ? d.getFullYear() + 1 : d.getFullYear() };
  }
  /* decant colors, each with the glow its little light gives off */
  var BULBS = [['oro', '255,206,120'], ['rojo', '255,64,78'], ['plata', '236,242,255'], ['azul', '80,150,255'], ['rosa', '255,120,180'], ['morado', '186,110,255'], ['negro', '255,236,200']];

  /* ---------- styles ---------- */
  var STAR = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cg fill='%23c9a467' fill-opacity='.16'%3E%3Cpath d='M20 12l1.6 4.4L26 18l-4.4 1.6L20 24l-1.6-4.4L14 18l4.4-1.6z'/%3E%3Cpath d='M86 70l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1z'/%3E%3Ccircle cx='62' cy='26' r='1.2'/%3E%3Ccircle cx='30' cy='92' r='1'/%3E%3Ccircle cx='104' cy='108' r='1.4'/%3E%3C/g%3E%3C/svg%3E";
  var FESTIVE = 'radial-gradient(58% 55% at 10% 15%,rgba(142,27,43,.42),rgba(11,11,11,0) 70%),radial-gradient(55% 55% at 92% 88%,rgba(24,98,66,.38),rgba(11,11,11,0) 70%),#0b0b0b';
  var css = [
    /* whole site: Christmas colors on top of the brand */
    'body{background-image:url("' + STAR + '");background-size:120px 120px}',
    '.hero,.site-footer{background:' + FESTIVE + '!important}',
    '.eyebrow{color:#8e1b2b}',
    '.btn-ink{background:linear-gradient(135deg,#a3212f,#5e0f1c);color:#f6e7c1;box-shadow:0 10px 26px rgba(142,27,43,.28)}',
    '.panel,.p-stage{background:radial-gradient(70% 60% at 50% 40%,#f6efe2,#e6dccb 80%);box-shadow:inset 0 0 0 1px rgba(201,164,103,.38)}',
    '.mq i{width:12px;height:12px;border-radius:0;background:#e8cf95;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}',
    '.mq span:nth-child(3n+1) i{background:#e0434f}.mq span:nth-child(3n+2) i{background:#43c38a}',
    '.nav-links a.on{border-color:#c9a467}',
    '.cart-in{background:linear-gradient(135deg,#2a0b12,#121212 60%,#0d2219);box-shadow:0 0 0 1px rgba(201,164,103,.45),0 20px 50px rgba(0,0,0,.3)}',
    /* top bar */
    '.nv-bar{position:relative;z-index:3;display:block;background:linear-gradient(90deg,#3a0a13,#0b0b0b 30%,#0b0b0b 70%,#0c2b1e);color:#f1d9a0;text-align:center;font-size:11px;letter-spacing:.26em;text-transform:uppercase;line-height:1.5;padding:10px 16px;border-bottom:1px solid rgba(232,207,149,.2);text-decoration:none}',
    '.nv-bar .nv-st{display:inline-block;margin:0 12px;color:#e8cf95;animation:nvTw 2.6s ease-in-out infinite}',
    '.nv-bar .nv-st:last-child{animation-delay:-1.3s}',
    '.nv-bar .nv-s{display:none}',
    '@media (max-width:560px){.nv-bar{font-size:10px;letter-spacing:.2em}.nv-bar .nv-s{display:inline}.nv-bar .nv-lg{display:none}.nv-bar .nv-st{margin:0 8px}}',
    /* strings of decant lights */
    '.nv-hang{position:relative;height:0;z-index:15;pointer-events:none}',
    '.nv-garland{position:absolute;left:0;right:0;top:0;height:78px;overflow:visible;pointer-events:none;z-index:2}',
    '.site-footer{position:relative}',
    '.nv-hero .hero-in{padding-top:96px}',
    '#app>section.wrap:first-child{padding-top:92px!important}',
    '.nv-garland svg{position:absolute;left:0;top:0;width:100%;height:40px;overflow:visible}',
    '.nv-bulb{position:absolute;width:0;height:0;transform-origin:0 0;animation:nvSwing 4.2s ease-in-out infinite}',
    '.nv-bulb img{position:absolute;left:0;top:0;height:var(--h,34px);width:auto;transform:translateX(-50%);filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))}',
    '.nv-bulb i{position:absolute;left:0;top:calc(var(--h,34px)*.62);width:calc(var(--h,34px)*2.6);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(var(--c),.95),rgba(var(--c),.35) 38%,rgba(var(--c),0));mix-blend-mode:screen;animation:nvBulb 2.8s ease-in-out infinite}',
    '.nv-bulb b{position:absolute;left:-2px;top:-3px;width:4px;height:6px;border-radius:1px;background:#1b4d35}',
    /* holiday section on the home page */
    '.nv-hero{position:relative}',
    '.nv-hero>.wrap,.nv-hero>.marquee{position:relative;z-index:1}',
    '.nv-dust{position:absolute;inset:0;pointer-events:none;z-index:0}',
    '.nv-sec{position:relative;overflow:hidden;color:#f3f0ea;background:radial-gradient(45% 55% at 74% 52%,rgba(232,207,149,.2),rgba(11,11,11,0) 70%),' + FESTIVE + '}',
    '.nv-in{position:relative;z-index:1;display:flex;flex-wrap:wrap-reverse;align-items:center;justify-content:space-between;gap:16px 56px;padding-top:72px;padding-bottom:88px}',
    '.nv-txt{flex:1 1 400px;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:24px}',
    '.nv-txt .eyebrow{color:#e8cf95}',
    '.nv-txt h2{font-size:clamp(48px,6.4vw,92px);line-height:.95}',
    '.nv-txt h2 em{background:linear-gradient(100deg,#c9a467 0%,#fff3d1 30%,#e8cf95 45%,#c9a467 60%,#fff3d1 80%,#c9a467 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nvShine 5s linear infinite}',
    '.nv-txt p.nv-p{max-width:440px;font-size:16px;line-height:1.75;color:#cfc8bc}',
    '.nv-txt .btn-bone{box-shadow:0 0 0 1px rgba(232,207,149,.6),0 0 28px rgba(232,207,149,.35)}',
    '.nv-vis{flex:1 1 340px;min-width:0;display:flex;justify-content:center}',
    '.nv-tree{position:relative;width:min(480px,100%);aspect-ratio:360/480}',
    '.nv-tree canvas{position:absolute;inset:0;width:100%;height:100%}',
    '.nv-gifts{position:absolute;left:0;bottom:1%;height:23%;width:100%}',
    '@keyframes nvTw{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}',
    '@keyframes nvSwing{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}',
    '@keyframes nvBulb{0%,100%{opacity:.35}45%{opacity:1}60%{opacity:.9}}',
    '@keyframes nvShine{from{background-position:120% 0}to{background-position:-100% 0}}',
    '@media (prefers-reduced-motion:reduce){.nv-bulb,.nv-bulb i,.nv-bar .nv-st,.nv-txt h2 em{animation:none!important}.nv-bulb i{opacity:.8}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'nv-style'; st.textContent = css; document.head.appendChild(st);

  /* ---------- glow sprites, shared by the dust and the tree ---------- */
  var SPR = {};
  function sprite(rgb) {
    if (SPR[rgb]) return SPR[rgb];
    var s = document.createElement('canvas'); s.width = s.height = 64;
    var g = s.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.12, 'rgba(' + rgb + ',1)'); gr.addColorStop(.35, 'rgba(' + rgb + ',.35)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); SPR[rgb] = s; return s;
  }
  function img(src) { var i = new Image(); i.src = src; return i; }
  function ready(i) { return i.complete && i.naturalWidth > 0; }

  /* ---------- falling gold dust and soft colored bokeh ---------- */
  function dust(host) {
    if (RM || !host || host.querySelector(':scope > .nv-dust')) return;
    var c = document.createElement('canvas'); c.className = 'nv-dust'; c.setAttribute('aria-hidden', 'true');
    host.insertBefore(c, host.firstChild);
    var ctx = c.getContext('2d'); if (!ctx) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, parts = [], orbs = [], raf = 0, seen = true, last = 0;
    var COL = ['241,217,160', '255,247,230', '201,164,103', '255,247,230', '224,67,79', '67,195,138'];
    function one(anywhere) { return { x: Math.random() * W, y: anywhere ? Math.random() * H : -12, r: .5 + Math.random() * 1.9, vy: 9 + Math.random() * 22, vx: -5 + Math.random() * 10, ph: Math.random() * 6.3, s: sprite(COL[Math.random() * COL.length | 0]), a: .35 + Math.random() * .6 }; }
    function orb() { return { x: Math.random() * W, y: Math.random() * H, r: 22 + Math.random() * 60, vx: -4 + Math.random() * 8, vy: -3 + Math.random() * 6, ph: Math.random() * 6.3, s: sprite(['232,207,149', '200,50,63', '63,174,124'][Math.random() * 3 | 0]), a: .05 + Math.random() * .1 }; }
    function size() {
      if (!c.isConnected) { window.removeEventListener('resize', size); return; }
      W = host.clientWidth; H = host.clientHeight; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = W + 'px'; c.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(150, W * H / 8000)); while (parts.length < n) parts.push(one(true)); parts.length = n;
      while (orbs.length < 9) orbs.push(orb());
    }
    function frame(now) {
      if (!c.isConnected) { raf = 0; return; }
      var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
      orbs.forEach(function (o) {
        o.ph += dt * .5; o.x += o.vx * dt; o.y += o.vy * dt;
        if (o.x < -80) o.x = W + 60; if (o.x > W + 80) o.x = -60; if (o.y < -80) o.y = H + 60; if (o.y > H + 80) o.y = -60;
        ctx.globalAlpha = o.a * (.6 + .4 * Math.sin(o.ph)); ctx.drawImage(o.s, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2);
      });
      for (var i = 0; i < parts.length; i++) {
        var q = parts[i]; q.ph += dt; q.y += q.vy * dt; q.x += (q.vx + Math.sin(q.ph) * 7) * dt;
        if (q.y > H + 12) { parts[i] = one(false); continue; }
        ctx.globalAlpha = q.a * (.55 + .45 * Math.sin(q.ph * 2.2)); var d = q.r * 8; ctx.drawImage(q.s, q.x - d / 2, q.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      raf = seen ? requestAnimationFrame(frame) : 0;
    }
    size(); window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen && !raf) { last = 0; raf = requestAnimationFrame(frame); } }).observe(host);
    raf = requestAnimationFrame(frame);
  }

  /* ---------- a string of Christmas lights whose bulbs are decants ---------- */
  function garland(box, seed) {
    var g = box.querySelector(':scope > .nv-garland');
    if (!g) { g = document.createElement('div'); g.className = 'nv-garland'; g.setAttribute('aria-hidden', 'true'); box.insertBefore(g, box.firstChild); }
    var W = box.clientWidth; if (!W || g.getAttribute('data-w') === String(W)) return;
    g.setAttribute('data-w', String(W));
    var small = W < 600, gap = small ? 62 : 84, n = Math.max(4, Math.round(W / gap)), step = W / n, sag = small ? 14 : 18, h = small ? 26 : 34;
    var path = 'M-10 4', bulbs = '';
    for (var i = 0; i < n; i++) {
      var x0 = i * step, x1 = x0 + step;
      path += 'L' + x0.toFixed(1) + ' 4Q' + (x0 + step / 2).toFixed(1) + ' ' + (4 + sag * 2) + ' ' + x1.toFixed(1) + ' 4';
      var b = BULBS[(i + seed) % BULBS.length], bx = x0 + step / 2, by = 4 + sag;
      bulbs += '<span class="nv-bulb" style="left:' + bx.toFixed(1) + 'px;top:' + by + 'px;--h:' + h + 'px;--c:' + b[1] + ';animation-delay:-' + ((i * .37) % 4.2).toFixed(2) + 's">' +
        '<i style="animation-delay:-' + ((i * .45 + seed) % 2.8).toFixed(2) + 's"></i><b></b><img src="img/decant-' + b[0] + '.webp" alt=""></span>';
    }
    path += 'L' + (W + 10) + ' 4';
    g.innerHTML = '<svg viewBox="0 0 ' + W + ' 40" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="#1b4d35" stroke-width="2"/><path d="' + path + '" fill="none" stroke="#e8cf95" stroke-opacity=".35" stroke-width=".7"/></svg>' + bulbs;
  }
  function hangers() {
    var h = document.getElementById('header');
    if (h) {
      var top = document.getElementById('nv-hang-top');
      if (!top) { top = document.createElement('div'); top.id = 'nv-hang-top'; top.className = 'nv-hang'; h.parentNode.insertBefore(top, h.nextSibling); }
      garland(top, 0);
    }
    var f = document.getElementById('footer'); if (f && f.firstChild) garland(f, 3);
  }
  var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(hangers, 150); });

  /* ---------- the tree: hundreds of lights on a turning 3D cone ---------- */
  function tree(box) {
    var c = document.createElement('canvas'); box.insertBefore(c, box.firstChild);
    var ctx = c.getContext('2d'); if (!ctx) return;
    var small = window.innerWidth < 600, dpr = Math.min(2, window.devicePixelRatio || 1);
    var LOGO = img('img/logo-oro.webp'), DECS = BULBS.map(function (b) { return img('img/decant-' + b[0] + '.webp'); });
    var GOLD = '241,206,128', WHITE = '255,246,224', RED = '236,58,72', GREEN = '58,196,128';
    var parts = [], orn = [], glints = [], rnd = Math.random, i, oy;
    var NF = small ? 420 : 700, NS = small ? 150 : 210;
    for (i = 0; i < NF; i++) {
      var y = 1 - Math.sqrt(rnd()), k = rnd();
      parts.push({ y: y, r: (1 - y) * (.78 + .26 * rnd()), a: rnd() * 6.283, s: .7 + rnd() * 1.3, c: k < .5 ? GOLD : k < .76 ? WHITE : k < .88 ? RED : GREEN, ph: rnd() * 6.283, sp: 1 + rnd() * 2.5, kind: 0 });
    }
    for (var sI = 0; sI < 2; sI++) for (i = 0; i < NS; i++) {
      var ty = i / NS;
      parts.push({ y: ty * .97, r: (1 - ty) * 1.06 + .02, a: ty * 4.6 * 6.283 + sI * Math.PI, s: 1.6 + (1 - ty) * .9, c: sI ? GOLD : WHITE, ph: ty * 26, sp: 3, kind: 1 });
    }
    for (i = 0; i < 70; i++) parts.push({ y: -.015, r: 1.2 + rnd() * .12, a: rnd() * 6.283, s: .8 + rnd(), c: rnd() < .7 ? GOLD : WHITE, ph: rnd() * 6.283, sp: 1.5, kind: 2 });
    /* ornaments: the seven decants climbing the tree, and baubles in Christmas colors */
    for (i = 0; i < 7; i++) { oy = .1 + i * .105; orn.push({ y: oy, r: (1 - oy) * 1.02, a: i * 2.4, d: DECS[i], kind: 'dec', ph: rnd() * 6.283 }); }
    var BALL = [['#ff6a74', '#a3182a', '#4a0710'], ['#7fe0b0', '#1f7a52', '#0a2e1e'], ['#fff3d1', '#d9ad5c', '#6e4f18'], ['#ffffff', '#e8e1d4', '#9d927f']];
    for (i = 0; i < 14; i++) { oy = .06 + (i / 14) * .74 + rnd() * .03; orn.push({ y: oy, r: (1 - oy) * 1.0, a: i * 1.9 + 1.1, b: BALL[i % 4], kind: 'ball', size: .022 + rnd() * .01 }); }
    var W = 0, H = 0, raf = 0, seen = true, last = 0, time = 0, rot = 0, nextGlint = 0;
    function size() {
      if (!c.isConnected) { window.removeEventListener('resize', size); return; }
      W = box.clientWidth; H = box.clientHeight; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (RM) draw(0);
    }
    function proj(o, R0, Ht, cx, by) {
      var th = o.a + rot, x = Math.cos(th) * o.r, z = Math.sin(th) * o.r, s = 1 / (1 - z * .16);
      return { X: cx + x * R0 * s, Y: by - o.y * Ht + z * R0 * .2, s: s, d: (z + 1.2) / 2.4 };
    }
    function ornament(p, alpha) {
      var o = p.o; ctx.globalAlpha = Math.min(1, alpha);
      if (o.kind === 'dec') {
        if (!ready(o.d)) return;
        var h = H * .085 * p.s, w = h * o.d.naturalWidth / o.d.naturalHeight, sw = Math.sin(time * 1.6 + o.ph) * .12;
        ctx.save(); ctx.translate(p.X, p.Y - h * .15); ctx.rotate(sw);
        ctx.strokeStyle = 'rgba(232,207,149,.7)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(0, -h * .12); ctx.lineTo(0, 0); ctx.stroke();
        ctx.drawImage(o.d, -w / 2, 0, w, h); ctx.restore();
      } else {
        var rr = W * o.size * p.s, gx = p.X, gy = p.Y + rr * .6;
        var g = ctx.createRadialGradient(gx - rr * .35, gy - rr * .4, rr * .1, gx, gy, rr);
        g.addColorStop(0, o.b[0]); g.addColorStop(.55, o.b[1]); g.addColorStop(1, o.b[2]);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, rr, 0, 6.2832); ctx.fill();
        ctx.fillStyle = '#c9a467'; ctx.fillRect(gx - rr * .25, gy - rr * 1.12, rr * .5, rr * .28);
        var sh = .5 + .5 * Math.sin(time * 2 + o.a * 3);
        ctx.globalAlpha = Math.min(1, alpha) * (.5 + .5 * sh); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx - rr * .35, gy - rr * .38, rr * .2, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function draw(dt) {
      time += dt; rot += dt * .32;
      var cx = W / 2, by = H * .79, Ht = H * .57, R0 = W * .33;
      ctx.clearRect(0, 0, W, H);
      /* warm halo behind the tree and a glow on the floor */
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = .22 + .06 * Math.sin(time * 1.3); var hs = W * 1.05; ctx.drawImage(sprite('232,190,110'), cx - hs / 2, by - Ht * .55 - hs / 2, hs, hs);
      ctx.globalAlpha = .5; var fl = W * .9; ctx.save(); ctx.translate(cx, by + H * .03); ctx.scale(1, .16); ctx.drawImage(sprite('232,190,110'), -fl / 2, -fl / 2, fl, fl); ctx.restore();
      /* ornaments behind the tree */
      var P = orn.map(function (o) { var p = proj(o, R0, Ht, cx, by); p.o = o; return p; }).sort(function (a, b) { return a.d - b.d; });
      ctx.globalCompositeOperation = 'source-over';
      P.forEach(function (p) { if (p.d < .5) ornament(p, .35 + p.d); });
      /* the lights */
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < parts.length; i++) {
        var o = parts[i], p = proj(o, R0, Ht, cx, by), tw;
        if (o.kind === 1) tw = .45 + .55 * Math.max(0, Math.sin(time * 3.2 - o.ph));
        else tw = .55 + .45 * Math.sin(time * o.sp + o.ph);
        ctx.globalAlpha = Math.min(1, (.25 + .75 * p.d) * tw);
        var sz = o.s * (o.kind === 1 ? 7 : 5.2) * (.7 + .6 * p.d) * (W / 380);
        ctx.drawImage(sprite(o.c), p.X - sz / 2, p.Y - sz / 2, sz, sz);
      }
      /* ornaments in front */
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      P.forEach(function (p) { if (p.d >= .5) ornament(p, 1); });
      /* glints: little star flares that pop up on the tree */
      if (!RM && time > nextGlint) {
        nextGlint = time + .18 + Math.random() * .35;
        var q = proj(parts[Math.random() * NF | 0], R0, Ht, cx, by); if (q.d > .55) glints.push({ X: q.X, Y: q.Y, t: 0 });
      }
      ctx.globalCompositeOperation = 'lighter';
      glints = glints.filter(function (g) {
        g.t += dt; var k = g.t / .7; if (k >= 1) return false;
        var a = Math.sin(k * Math.PI), L = W * .05 * a; ctx.globalAlpha = a;
        ctx.drawImage(sprite(WHITE), g.X - L * .6, g.Y - L * .6, L * 1.2, L * 1.2);
        ctx.fillStyle = 'rgba(255,248,230,' + a.toFixed(3) + ')'; ctx.fillRect(g.X - L, g.Y - .6, L * 2, 1.2); ctx.fillRect(g.X - .6, g.Y - L, 1.2, L * 2);
        return true;
      });
      /* the star on top: turning rays, a pulsing glow and the Scentive emblem */
      var ty = by - Ht - H * .02, pulse = 1 + .07 * Math.sin(time * 2);
      ctx.save(); ctx.translate(cx, ty); ctx.rotate(time * .25);
      for (var r = 0; r < 12; r++) {
        ctx.rotate(Math.PI / 6); var len = W * (r % 2 ? .2 : .3) * pulse;
        var gr = ctx.createLinearGradient(0, 0, 0, -len); gr.addColorStop(0, 'rgba(255,236,190,.5)'); gr.addColorStop(1, 'rgba(255,236,190,0)');
        ctx.fillStyle = gr; ctx.globalAlpha = .55; ctx.beginPath(); ctx.moveTo(-W * .012, 0); ctx.lineTo(0, -len); ctx.lineTo(W * .012, 0); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.globalAlpha = .55; var gs = W * .42 * pulse; ctx.drawImage(sprite('255,226,160'), cx - gs / 2, ty - gs / 2, gs, gs);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      if (ready(LOGO)) {
        var lw = W * .26 * (1 + .03 * Math.sin(time * 2)), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth, lx = cx - lw / 2, ly = ty - lh * .6;
        var dk = ctx.createRadialGradient(cx, ly + lh * .5, 0, cx, ly + lh * .5, lw * .62);
        dk.addColorStop(0, 'rgba(12,9,6,.72)'); dk.addColorStop(.7, 'rgba(12,9,6,.4)'); dk.addColorStop(1, 'rgba(12,9,6,0)');
        ctx.fillStyle = dk; ctx.beginPath(); ctx.arc(cx, ly + lh * .5, lw * .62, 0, 6.2832); ctx.fill();
        ctx.drawImage(LOGO, lx, ly, lw, lh);
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .18 + .18 * Math.max(0, Math.sin(time * 1.7)); ctx.drawImage(LOGO, lx, ly, lw, lh);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      }
    }
    function frame(now) {
      if (!c.isConnected) { raf = 0; return; }
      var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; draw(dt);
      raf = seen ? requestAnimationFrame(frame) : 0;
    }
    size(); window.addEventListener('resize', size);
    if (RM) { var redraw = function () { if (c.isConnected) draw(0); }; LOGO.onload = redraw; DECS.forEach(function (d) { d.onload = redraw; }); return; }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen && !raf) { last = 0; raf = requestAnimationFrame(frame); } }).observe(box);
    raf = requestAnimationFrame(frame);
  }
  function gifts() {
    function gift(x, y, w, h, fill, ribbon) {
      var cx = x + w / 2;
      return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + fill + '"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="url(#nvSheen)"/>' +
        '<rect x="' + (x - 2) + '" y="' + y + '" width="' + (w + 4) + '" height="8" rx="1.5" fill="' + fill + '" stroke="rgba(0,0,0,.25)" stroke-width=".6"/>' +
        '<rect x="' + (cx - 3) + '" y="' + y + '" width="6" height="' + h + '" fill="' + ribbon + '"/>' +
        '<ellipse cx="' + (cx - 7) + '" cy="' + (y - 4) + '" rx="8" ry="4.5" fill="none" stroke="' + ribbon + '" stroke-width="2.6" transform="rotate(-18 ' + (cx - 7) + ' ' + (y - 4) + ')"/>' +
        '<ellipse cx="' + (cx + 7) + '" cy="' + (y - 4) + '" rx="8" ry="4.5" fill="none" stroke="' + ribbon + '" stroke-width="2.6" transform="rotate(18 ' + (cx + 7) + ' ' + (y - 4) + ')"/>' +
        '<circle cx="' + cx + '" cy="' + (y - 2) + '" r="3" fill="' + ribbon + '"/></g>';
    }
    return '<svg class="nv-gifts" viewBox="0 0 360 106" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>' +
      '<linearGradient id="nvSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>' +
      gift(70, 50, 60, 46, '#f3ede1', '#a3212f') + gift(214, 44, 66, 52, '#8e1b2b', '#e8cf95') + gift(140, 64, 46, 32, '#1f5e43', '#e8cf95') + gift(282, 68, 38, 28, '#d9b46a', '#f3ede1') + '</svg>';
  }

  /* ---------- page pieces ---------- */
  function bar() {
    var s = season(), el = document.getElementById('nv-bar'), h = document.getElementById('header');
    if (!h) return;
    if (!el) { el = document.createElement('a'); el.id = 'nv-bar'; el.className = 'nv-bar'; el.href = '#/catalogo'; h.parentNode.insertBefore(el, h); }
    var lg = s.ny ? t('Feliz ' + s.year + ' · Empieza el año con un aroma nuevo', 'Happy ' + s.year + ' · Start the year with a new scent') : t('Felices fiestas · Regala un decant esta Navidad', 'Happy holidays · Gift a decant this Christmas');
    var sh = s.ny ? t('Feliz ' + s.year, 'Happy ' + s.year) : t('Felices fiestas', 'Happy holidays');
    el.innerHTML = '<span class="nv-st" aria-hidden="true">✦</span><span class="nv-lg">' + lg + '</span><span class="nv-s">' + sh + '</span><span class="nv-st" aria-hidden="true">✦</span>';
  }
  function home() {
    var hero = document.querySelector('#app .hero');
    if (!hero || hero.getAttribute('data-nv')) return;
    hero.setAttribute('data-nv', '1'); hero.classList.add('nv-hero'); dust(hero);
    var s = season(), sec = document.createElement('section'); sec.className = 'nv-sec';
    sec.innerHTML = '<div class="wrap nv-in"><div class="nv-txt">' +
      '<p class="eyebrow">' + (s.ny ? t('Año Nuevo · ' + s.year, 'New Year · ' + s.year) : t('Edición de fiestas', 'Holiday edition')) + '</p>' +
      '<h2>' + (s.ny ? t('Feliz<br><em>' + s.year + '.</em>', 'Happy<br><em>' + s.year + '.</em>') : t('Regala Scentive<br><em>esta Navidad.</em>', 'Gift Scentive<br><em>this Christmas.</em>')) + '</h2>' +
      '<p class="nv-p">' + (s.ny
        ? t('Empieza el año con un aroma nuevo. Prueba en 5 ml esa fragancia que tenías pendiente, sin comprar el frasco entero.', 'Start the year with a new scent. Try that fragrance you’ve been meaning to, in 5 ml, without buying the full bottle.')
        : t('Un perfume de lujo en 5 ml: el detalle perfecto para regalar, en el decant del color que tú elijas.', 'A luxury perfume in 5 ml: the perfect little gift, in the decant color you choose.')) + '</p>' +
      '<div class="row" style="padding-top:6px"><a class="btn btn-bone" href="#/catalogo">' + (s.ny ? t('Ver catálogo', 'See catalog') : t('Elegir un regalo', 'Choose a gift')) + '</a>' +
      '<a class="link" href="#/perfil">' + t('Encuentra su perfume', 'Find their perfume') + '</a></div>' +
      '</div><div class="nv-vis"><div class="nv-tree" aria-hidden="true">' + gifts() + '</div></div></div>';
    hero.parentNode.insertBefore(sec, hero.nextSibling);
    dust(sec);
    tree(sec.querySelector('.nv-tree'));
  }

  window.SCENTIVE_TEMA = {
    nombre: 'navidad',
    render: function (page, L) { lang = L === 'en' ? 'en' : 'es'; bar(); if (page === 'inicio') home(); setTimeout(hangers, 0); }
  };
  /* the first page may already be on screen when this file arrives */
  var first = location.hash.replace(/^#\/?/, '').split('/')[0] || 'inicio';
  window.SCENTIVE_TEMA.render(first, document.documentElement.lang);
})();
