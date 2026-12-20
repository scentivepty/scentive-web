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

  /* ---------- styles ---------- */
  var css = [
    '.nv-bar{position:relative;z-index:2;display:block;background:#0b0b0b;color:#e8cf95;text-align:center;font-size:11px;letter-spacing:.26em;text-transform:uppercase;line-height:1.5;padding:10px 16px;border-bottom:1px solid rgba(232,207,149,.16);text-decoration:none}',
    '.nv-bar .nv-st{display:inline-block;margin:0 12px;color:#c9a467;animation:nvTw 2.6s ease-in-out infinite}',
    '.nv-bar .nv-st:last-child{animation-delay:-1.3s}',
    '.nv-bar .nv-s{display:none}',
    '@media (max-width:560px){.nv-bar{font-size:10px;letter-spacing:.2em}.nv-bar .nv-s{display:inline}.nv-bar .nv-lg{display:none}.nv-bar .nv-st{margin:0 8px}}',
    '.nv-hero{position:relative}',
    '.nv-hero>.wrap,.nv-hero>.marquee{position:relative;z-index:1}',
    '.nv-dust{position:absolute;inset:0;pointer-events:none;z-index:0}',
    '.nv-sec{position:relative;overflow:hidden;color:#f3f0ea;background:radial-gradient(ellipse 60% 55% at 72% 58%,rgba(201,164,103,.18),rgba(11,11,11,0) 70%),#0b0b0b}',
    '.nv-in{position:relative;z-index:1;display:flex;flex-wrap:wrap-reverse;align-items:center;justify-content:space-between;gap:24px 64px;padding-top:80px;padding-bottom:96px}',
    '.nv-txt{flex:1 1 400px;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:24px}',
    '.nv-txt h2{font-size:clamp(48px,6.4vw,92px);line-height:.95}',
    '.nv-txt h2 em{color:#e8cf95}',
    '.nv-txt p.nv-p{max-width:440px;font-size:16px;line-height:1.75;color:#b8b2a7}',
    '.nv-vis{flex:1 1 320px;min-width:0;display:flex;justify-content:center}',
    '.nv-tree{position:relative;width:min(440px,100%);aspect-ratio:360/480}',
    '.nv-tree>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}',
    '.nv-l{animation:nvTw 2.4s ease-in-out infinite}',
    '.nv-orn{position:absolute;transform-origin:50% 0;animation:nvSway 5s ease-in-out infinite}',
    '.nv-orn img{display:block;height:100%;width:auto;filter:drop-shadow(0 4px 6px rgba(0,0,0,.55))}',
    '.nv-top{position:absolute;left:50%;top:0;width:27%;transform:translateX(-50%)}',
    '.nv-top img{position:relative;width:100%;height:auto;filter:drop-shadow(0 0 14px rgba(232,207,149,.45))}',
    '.nv-halo{position:absolute;left:50%;top:46%;width:230%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(232,207,149,.34),rgba(232,207,149,0));animation:nvHalo 4.5s ease-in-out infinite}',
    '.nv-spark{position:absolute;width:8%;aspect-ratio:1;color:#f6e7c1;animation:nvTw 3s ease-in-out infinite}',
    '.nv-spark svg{width:100%;height:100%;display:block}',
    '@keyframes nvTw{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}',
    '@keyframes nvSway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}',
    '@keyframes nvHalo{0%,100%{opacity:.6;transform:translate(-50%,-50%) scale(.92)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.06)}}',
    '.nv-l,.nv-spark{transform-box:fill-box;transform-origin:center}',
    '@media (prefers-reduced-motion:reduce){.nv-l,.nv-orn,.nv-halo,.nv-spark,.nv-bar .nv-st{animation:none!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'nv-style'; st.textContent = css; document.head.appendChild(st);

  /* ---------- the tree ---------- */
  var VW = 360, VH = 480, AX = 180, AY = 98, BY = 404, BH = 142;
  function half(y) { return BH * (y - AY) / (BY - AY); }
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function qpt(p0, p1, p2, k) { var a = 1 - k; return [a * a * p0[0] + 2 * a * k * p1[0] + k * k * p2[0], a * a * p0[1] + 2 * a * k * p1[1] + k * k * p2[1]]; }
  var FLEUR = 'M50 2C41 15 37 33 42 52C44 60 47 66 50 71C53 66 56 60 58 52C63 33 59 15 50 2Z' +
    'M44 71C31 72 19 64 16 51C13 38 24 29 33 35C27 37 25 45 30 51C34 55 39 57 45 58Z' +
    'M56 71C69 72 81 64 84 51C87 38 76 29 67 35C73 37 75 45 70 51C66 55 61 57 55 58Z' +
    'M33 70H67Q69 70 69 72V76Q69 78 67 78H33Q31 78 31 76V72Q31 70 33 70Z' +
    'M50 79C46 87 46 96 50 108C54 96 54 87 50 79Z' +
    'M45 79C37 81 31 88 33 99C36 91 40 86 47 83Z' +
    'M55 79C63 81 69 88 67 99C64 91 60 86 53 83Z';
  function star(cx, cy, r) { var k = r * .22; return 'M' + cx + ' ' + (cy - r) + 'Q' + (cx + k) + ' ' + (cy - k) + ' ' + (cx + r) + ' ' + cy + 'Q' + (cx + k) + ' ' + (cy + k) + ' ' + cx + ' ' + (cy + r) + 'Q' + (cx - k) + ' ' + (cy + k) + ' ' + (cx - r) + ' ' + cy + 'Q' + (cx - k) + ' ' + (cy - k) + ' ' + cx + ' ' + (cy - r) + 'Z'; }

  function treeHtml() {
    var R = rnd(7), svg = [], html = [], lights = [], tiers = 6;
    svg.push('<defs>' +
      '<linearGradient id="nvGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3b0"/><stop offset=".5" stop-color="#c9a467"/><stop offset="1" stop-color="#8f6524"/></linearGradient>' +
      '<radialGradient id="nvBall" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff6dc"/><stop offset=".35" stop-color="#e2bf78"/><stop offset="1" stop-color="#7a5a1c"/></radialGradient>' +
      '<radialGradient id="nvPearl" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#ece5d8"/><stop offset="1" stop-color="#a99f8d"/></radialGradient>' +
      '<radialGradient id="nvGlow"><stop offset="0" stop-color="#fff2cf" stop-opacity=".95"/><stop offset=".4" stop-color="#e8cf95" stop-opacity=".45"/><stop offset="1" stop-color="#e8cf95" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="nvBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf95" stop-opacity=".16"/><stop offset="1" stop-color="#c9a467" stop-opacity=".04"/></linearGradient>' +
      '<radialGradient id="nvFloor"><stop offset="0" stop-color="#c9a467" stop-opacity=".35"/><stop offset="1" stop-color="#c9a467" stop-opacity="0"/></radialGradient>' +
      '</defs>');
    svg.push('<ellipse cx="180" cy="446" rx="168" ry="18" fill="url(#nvFloor)"/>');
    /* soft body of the tree */
    svg.push('<path d="M' + AX + ' ' + AY + 'L' + (AX + BH) + ' ' + BY + 'Q' + AX + ' ' + (BY + 16) + ' ' + (AX - BH) + ' ' + BY + 'Z" fill="url(#nvBody)" stroke="url(#nvGold)" stroke-opacity=".45" stroke-width="1"/>');
    for (var d = 0; d < 46; d++) {
      var yy = AY + 18 + R() * (BY - AY - 26), hw = half(yy) * .9, xx = AX - hw + R() * hw * 2;
      svg.push('<circle class="nv-l" cx="' + xx.toFixed(1) + '" cy="' + yy.toFixed(1) + '" r="' + (.6 + R() * .9).toFixed(2) + '" fill="#f6e7c1" style="animation-delay:-' + (R() * 2.4).toFixed(2) + 's"/>');
    }
    /* trunk */
    svg.push('<rect x="171" y="' + (BY + 4) + '" width="18" height="22" rx="2" fill="#5c4319"/>');
    /* garlands: a gold swag and a string of pearls on every tier, alternating direction */
    for (var k = 0; k < tiers; k++) {
      var y0 = AY + 30 + k * 47, y1 = y0 + 30, dir = k % 2 ? -1 : 1;
      var p0 = [AX - dir * half(y0) * .96, y0], p2 = [AX + dir * half(y1) * .96, y1], p1 = [AX, (y0 + y1) / 2 + 20 + k * 2];
      svg.push('<path d="M' + p0[0].toFixed(1) + ' ' + p0[1] + 'Q' + p1[0] + ' ' + p1[1] + ' ' + p2[0].toFixed(1) + ' ' + p2[1] + '" fill="none" stroke="url(#nvGold)" stroke-width="2.2" stroke-linecap="round"/>');
      var q0 = [p0[0], p0[1] + 12], q2 = [p2[0], p2[1] + 12], q1 = [p1[0], p1[1] + 14];
      svg.push('<path d="M' + q0[0].toFixed(1) + ' ' + q0[1] + 'Q' + q1[0] + ' ' + q1[1] + ' ' + q2[0].toFixed(1) + ' ' + q2[1] + '" fill="none" stroke="#f6efe2" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0 7.5" opacity=".9"/>');
      var n = 4 + k;
      for (var i = 1; i < n; i++) lights.push(qpt(p0, p1, p2, i / n));
      if (k < tiers) {
        /* hanging ornaments under this garland */
        var spots = [[.5], [.3, .72], [.14, .7], [.2, .5, .8], [.2, .5, .8], [.2, .5, .8]][k];
        /* 0 decant, 1 gold bauble, 2 fleur-de-lis, 3 pearl bauble; no decants low down, where the gifts are */
        var KINDS = [[0], [1, 0], [2, 0], [0, 3, 2], [2, 1, 3], [3, 2, 1]];
        spots.forEach(function (s, j) {
          var pt = qpt(q0, q1, q2, s), kind = KINDS[k][j];
          if (kind === 0) {
            var dec = ['oro', 'plata', 'negro', 'rojo', 'rosa', 'azul', 'morado'][(k * 3 + j) % 7];
            svg.push('<line x1="' + pt[0].toFixed(1) + '" y1="' + pt[1].toFixed(1) + '" x2="' + pt[0].toFixed(1) + '" y2="' + (pt[1] + 9).toFixed(1) + '" stroke="#c9a467" stroke-width=".8"/>');
            html.push('<span class="nv-orn" style="left:' + ((pt[0] - 6) / VW * 100).toFixed(2) + '%;top:' + ((pt[1] + 9) / VH * 100).toFixed(2) + '%;height:' + (46 / VH * 100).toFixed(2) + '%;animation-delay:-' + (R() * 5).toFixed(2) + 's"><img src="img/decant-' + dec + '.webp" alt=""></span>');
          } else if (kind === 1) {
            svg.push('<line x1="' + pt[0].toFixed(1) + '" y1="' + pt[1].toFixed(1) + '" x2="' + pt[0].toFixed(1) + '" y2="' + (pt[1] + 8).toFixed(1) + '" stroke="#c9a467" stroke-width=".8"/>' +
              '<rect x="' + (pt[0] - 2.5).toFixed(1) + '" y="' + (pt[1] + 7).toFixed(1) + '" width="5" height="3.5" rx="1" fill="#c9a467"/>' +
              '<circle cx="' + pt[0].toFixed(1) + '" cy="' + (pt[1] + 19).toFixed(1) + '" r="9" fill="url(#nvBall)"/>');
          } else if (kind === 3) {
            svg.push('<line x1="' + pt[0].toFixed(1) + '" y1="' + pt[1].toFixed(1) + '" x2="' + pt[0].toFixed(1) + '" y2="' + (pt[1] + 8).toFixed(1) + '" stroke="#c9a467" stroke-width=".8"/>' +
              '<rect x="' + (pt[0] - 2.5).toFixed(1) + '" y="' + (pt[1] + 7).toFixed(1) + '" width="5" height="3.5" rx="1" fill="#c9a467"/>' +
              '<circle cx="' + pt[0].toFixed(1) + '" cy="' + (pt[1] + 19).toFixed(1) + '" r="9" fill="url(#nvPearl)"/>');
          } else {
            svg.push('<line x1="' + pt[0].toFixed(1) + '" y1="' + pt[1].toFixed(1) + '" x2="' + pt[0].toFixed(1) + '" y2="' + (pt[1] + 6).toFixed(1) + '" stroke="#c9a467" stroke-width=".8"/>' +
              '<path d="' + FLEUR + '" fill="url(#nvGold)" transform="translate(' + (pt[0] - 10).toFixed(1) + ' ' + (pt[1] + 6).toFixed(1) + ') scale(.2)"/>');
          }
        });
      }
    }
    /* twinkling lights along the gold swags */
    lights.forEach(function (p, i) {
      svg.push('<g class="nv-l" style="animation-delay:-' + (R() * 2.4).toFixed(2) + 's"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="7" fill="url(#nvGlow)"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.9" fill="#fff8e6"/></g>');
    });
    /* gifts at the foot of the tree */
    svg.push(gift(84, 398, 58, 44, '#f3f0ea', '#c9a467') + gift(222, 392, 64, 50, '#121212', '#e8cf95') + gift(146, 414, 44, 30, 'url(#nvGold)', '#f6efe2'));
    /* sparkles around the top */
    var sparks = [[24, 7, 0], [72, 3, -1.2], [17, 16, -2], [80, 15, -.6]].map(function (s) {
      return '<span class="nv-spark" style="left:' + s[0] + '%;top:' + s[1] + '%;animation-delay:' + s[2] + 's"><svg viewBox="0 0 24 24"><path d="' + star(12, 12, 11) + '" fill="currentColor"/></svg></span>';
    }).join('');
    return '<div class="nv-tree" aria-hidden="true"><svg viewBox="0 0 ' + VW + ' ' + VH + '" preserveAspectRatio="xMidYMid meet">' + svg.join('') + '</svg>' +
      html.join('') + '<div class="nv-top"><div class="nv-halo"></div><img src="img/logo-oro.webp" alt=""></div>' + sparks + '</div>';
  }
  function gift(x, y, w, h, fill, ribbon) {
    var cx = x + w / 2;
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + fill + '" stroke="#c9a467" stroke-opacity=".5" stroke-width=".8"/>' +
      '<rect x="' + (x - 2) + '" y="' + y + '" width="' + (w + 4) + '" height="8" rx="1.5" fill="' + fill + '" stroke="#c9a467" stroke-opacity=".5" stroke-width=".8"/>' +
      '<rect x="' + (cx - 3) + '" y="' + y + '" width="6" height="' + h + '" fill="' + ribbon + '"/>' +
      '<ellipse cx="' + (cx - 7) + '" cy="' + (y - 4) + '" rx="8" ry="4.5" fill="none" stroke="' + ribbon + '" stroke-width="2.6" transform="rotate(-18 ' + (cx - 7) + ' ' + (y - 4) + ')"/>' +
      '<ellipse cx="' + (cx + 7) + '" cy="' + (y - 4) + '" rx="8" ry="4.5" fill="none" stroke="' + ribbon + '" stroke-width="2.6" transform="rotate(18 ' + (cx + 7) + ' ' + (y - 4) + ')"/>' +
      '<circle cx="' + cx + '" cy="' + (y - 2) + '" r="3" fill="' + ribbon + '"/></g>';
  }

  /* ---------- falling gold and ivory dust ---------- */
  function dust(host) {
    if (RM || !host || host.querySelector('.nv-dust')) return;
    var c = document.createElement('canvas'); c.className = 'nv-dust'; c.setAttribute('aria-hidden', 'true');
    host.insertBefore(c, host.firstChild);
    var ctx = c.getContext('2d'); if (!ctx) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, parts = [], raf = 0, seen = true, last = 0;
    var sprites = ['#f1d9a0', '#fff7e6', '#c9a467'].map(function (col) {
      var s = document.createElement('canvas'); s.width = s.height = 32; var g = s.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, col); gr.addColorStop(.22, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return s;
    });
    function one(anywhere) { return { x: Math.random() * W, y: anywhere ? Math.random() * H : -12, r: .5 + Math.random() * 1.8, vy: 9 + Math.random() * 20, vx: -5 + Math.random() * 10, ph: Math.random() * 6.3, s: sprites[Math.random() * 3 | 0], a: .3 + Math.random() * .6 }; }
    function size() {
      if (!c.isConnected) { window.removeEventListener('resize', size); return; }
      W = host.clientWidth; H = host.clientHeight; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = W + 'px'; c.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(130, W * H / 9000)); while (parts.length < n) parts.push(one(true)); parts.length = n;
    }
    function frame(now) {
      if (!c.isConnected) { raf = 0; return; }
      var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var q = parts[i]; q.ph += dt; q.y += q.vy * dt; q.x += (q.vx + Math.sin(q.ph) * 7) * dt;
        if (q.y > H + 12) { parts[i] = one(false); continue; }
        ctx.globalAlpha = q.a * (.55 + .45 * Math.sin(q.ph * 2.2)); var d = q.r * 7; ctx.drawImage(q.s, q.x - d / 2, q.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1; raf = seen ? requestAnimationFrame(frame) : 0;
    }
    size(); window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen && !raf) { last = 0; raf = requestAnimationFrame(frame); } }).observe(host);
    raf = requestAnimationFrame(frame);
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
      '<p class="eyebrow" style="color:#c9a467">' + (s.ny ? t('Año Nuevo · ' + s.year, 'New Year · ' + s.year) : t('Edición de fiestas', 'Holiday edition')) + '</p>' +
      '<h2>' + (s.ny ? t('Feliz<br><em>' + s.year + '.</em>', 'Happy<br><em>' + s.year + '.</em>') : t('Regala Scentive<br><em>esta Navidad.</em>', 'Gift Scentive<br><em>this Christmas.</em>')) + '</h2>' +
      '<p class="nv-p">' + (s.ny
        ? t('Empieza el año con un aroma nuevo. Prueba en 5 ml esa fragancia que tenías pendiente, sin comprar el frasco entero.', 'Start the year with a new scent. Try that fragrance you’ve been meaning to, in 5 ml, without buying the full bottle.')
        : t('Un perfume de lujo en 5 ml: el detalle perfecto para regalar, en el decant del color que tú elijas.', 'A luxury perfume in 5 ml: the perfect little gift, in the decant color you choose.')) + '</p>' +
      '<div class="row" style="padding-top:6px"><a class="btn btn-bone" href="#/catalogo">' + (s.ny ? t('Ver catálogo', 'See catalog') : t('Elegir un regalo', 'Choose a gift')) + '</a>' +
      '<a class="link" href="#/perfil">' + t('Encuentra su perfume', 'Find their perfume') + '</a></div>' +
      '</div><div class="nv-vis">' + treeHtml() + '</div></div>';
    hero.parentNode.insertBefore(sec, hero.nextSibling);
    dust(sec);
  }

  window.SCENTIVE_TEMA = {
    nombre: 'navidad',
    render: function (page, L) { lang = L === 'en' ? 'en' : 'es'; bar(); if (page === 'inicio') home(); }
  };
  /* the first page may already be on screen when this file arrives */
  var first = location.hash.replace(/^#\/?/, '').split('/')[0] || 'inicio';
  window.SCENTIVE_TEMA.render(first, document.documentElement.lang);
})();
