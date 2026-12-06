/* Umumiy: navigatsiya, yulduzli fon, scroll animatsiyalari, KaTeX */
(function () {
  'use strict';
  const IS = (window.IS = window.IS || {});

  /* ---- yordamchi: element ko'rinayotganini kuzatish ---- */
  IS.watchVisible = function (el, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver((es) => es.forEach((e) => cb(e.isIntersecting)), { rootMargin: '120px' }).observe(el);
  };
  IS.fmt = function (x, d) {
    if (!isFinite(x)) return '∞';
    const ax = Math.abs(x);
    if (ax !== 0 && (ax >= 1e7 || ax < 1e-3)) {
      const e = Math.floor(Math.log10(ax));
      const m = x / Math.pow(10, e);
      return m.toFixed(2).replace('.', ',') + '×10' + sup(e);
    }
    return x.toLocaleString('uz-UZ', { maximumFractionDigits: d == null ? 2 : d }).replace(/ /g, ' ');
  };
  function sup(n) {
    const m = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    return String(n).split('').map((c) => m[c]).join('');
  }
  IS.sup = sup;
  IS.sliderFill = function (inp) {
    const p = ((inp.value - inp.min) / (inp.max - inp.min)) * 100;
    inp.style.setProperty('--p', p + '%');
  };
  IS.renderMath = function (root) {
    if (!window.katex) return;
    (root || document).querySelectorAll('.m, .m-block').forEach((el) => {
      if (el.dataset.done) return;
      try {
        katex.render(el.textContent, el, { displayMode: el.classList.contains('m-block'), throwOnError: false });
        el.dataset.done = 1;
      } catch (e) { /* matn holida qoladi */ }
    });
  };

  document.addEventListener('input', (e) => { if (e.target.type === 'range') IS.sliderFill(e.target); });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input[type=range]').forEach(IS.sliderFill);
    // KaTeX defer bilan yuklanadi — DOMContentLoaded da tayyor
    IS.renderMath();
    if (!window.katex) window.addEventListener('load', () => IS.renderMath());

    /* ---- navigatsiya ---- */
    const nav = document.getElementById('nav');
    const burger = document.getElementById('burger');
    const links = document.getElementById('navLinks');
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    links.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
    });
    const navAs = [...document.querySelectorAll('[data-nav]')];
    const secs = navAs.map((a) => document.querySelector(a.getAttribute('href')));
    const prog = document.getElementById('progress');
    function onScroll() {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 30);
      const h = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      let cur = -1;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
      navAs.forEach((a, i) => a.classList.toggle('active', i === cur));
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---- scroll paydo bo'lish ---- */
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 }) : null;
    document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
    IS.observeReveal = (el) => (io ? io.observe(el) : el.classList.add('in'));

    /* ---- hisoblagichlar ---- */
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = +el.dataset.count;
      const t0 = performance.now() + 300;
      (function tick(t) {
        const k = Math.min(1, Math.max(0, (t - t0) / 1800));
        const e = 1 - Math.pow(1 - k, 3);
        let v = Math.round(target * e);
        el.textContent = target === 2017 ? String(v) : (target >= 1e8 ? '~' + (v / 1e6).toFixed(0) + ' mln' : '~' + v.toLocaleString('en-US').replace(/,/g, ' '));
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });

    starfield();
  });

  /* ---- paralaks yulduzli fon ---- */
  function starfield() {
    const c = document.getElementById('stars');
    const ctx = c.getContext('2d');
    let W, H, dpr, stars = [], neb;
    const layers = [0.08, 0.2, 0.45];
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((W * H) / 2600);
      stars = [];
      for (let i = 0; i < n; i++) {
        const l = i % 3;
        const temp = Math.random();
        stars.push({
          x: Math.random() * W, y: Math.random() * H * 3, l,
          r: (Math.random() * 0.9 + 0.25) * (l + 1) * 0.55,
          a: Math.random() * 0.6 + 0.3, tw: Math.random() * 6.28, ts: 0.5 + Math.random() * 2,
          col: temp < 0.15 ? '255,200,150' : temp < 0.35 ? '170,200,255' : '255,255,255'
        });
      }
      neb = null;
    }
    resize();
    addEventListener('resize', resize);
    let mx = 0, my = 0, tmx = 0, tmy = 0;
    addEventListener('pointermove', (e) => { tmx = e.clientX / W - 0.5; tmy = e.clientY / H - 0.5; }, { passive: true });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(t) {
      mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
      ctx.clearRect(0, 0, W, H);
      const sy = scrollY;
      for (const s of stars) {
        const k = layers[s.l];
        let y = (s.y - sy * k - my * 30 * (s.l + 1)) % (H * 3);
        if (y < 0) y += H * 3;
        if (y > H) continue;
        const x = (s.x - mx * 30 * (s.l + 1) + W) % W;
        const a = reduce ? s.a : s.a * (0.65 + 0.35 * Math.sin(t * 0.001 * s.ts + s.tw));
        ctx.fillStyle = 'rgba(' + s.col + ',' + a + ')';
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.1) {
          ctx.fillStyle = 'rgba(' + s.col + ',' + a * 0.12 + ')';
          ctx.beginPath(); ctx.arc(x, y, s.r * 4, 0, 6.283); ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
