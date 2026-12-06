/* Vaqt kengayishi kalkulyatori */
(function () {
  'use strict';
  const IS = window.IS;
  const G = 6.674e-11, C = 2.998e8, MS = 1.989e30, YEAR = 365.25 * 86400;

  function iscoM(a) {
    const z1 = 1 + Math.cbrt(1 - a * a) * (Math.cbrt(1 + a) + Math.cbrt(1 - a));
    const z2 = Math.sqrt(3 * a * a + z1 * z1);
    return 3 + z2 - Math.sqrt((3 - z1) * (3 + z1 + 2 * z2));
  }
  // Kerr ekvatorial prograd aylana orbita: dt/dτ (G=c=M=1)
  function kerrFactor(r, a) {
    const D = Math.pow(r, 1.5) - 3 * Math.sqrt(r) + 2 * a;
    if (D <= 0) return Infinity;
    return (Math.pow(r, 1.5) + a) / (Math.pow(r, 0.75) * Math.sqrt(D));
  }
  function staticFactor(x) { return 1 / Math.sqrt(x / (1 + x)); } // x = r/rs - 1

  function human(sec) {
    if (!isFinite(sec)) return '∞';
    if (sec < 60) return fmtN(sec, 2) + ' sekund';
    if (sec < 3600) return fmtN(sec / 60, 2) + ' daqiqa';
    if (sec < 86400) return fmtN(sec / 3600, 2) + ' soat';
    if (sec < YEAR) return fmtN(sec / 86400, 1) + ' kun';
    const y = sec / YEAR;
    if (y < 1e5) return fmtN(y, y < 100 ? 2 : 0) + ' yil';
    return IS.fmt(y) + ' yil';
  }
  function fmtN(x, d) { return x.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 }).replace(/,/g, ' ').replace('.', ','); }

  document.addEventListener('DOMContentLoaded', () => {
    const $ = (id) => document.getElementById(id);
    let mode = 'static';
    const el = { mass: $('tdMass'), r: $('tdR'), spin: $('tdSpin'), orb: $('tdOrb'), tau: $('tdTau'), tauU: $('tdTauU') };
    let state = { factor: 1, tau: 3600, extra: '' };

    document.querySelectorAll('.tab[data-mode]').forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.mode;
      document.querySelectorAll('.tab[data-mode]').forEach((x) => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
      $('tdRWrap').hidden = mode !== 'static';
      $('tdSpinWrap').hidden = mode !== 'orbit';
      $('tdOrbWrap').hidden = mode !== 'orbit';
      calc();
    }));

    function rOrbit(a) {
      const ri = iscoM(a);
      const v = +el.orb.value;
      return ri + (20 - ri) * ((Math.pow(10, 8 * v) - 1) / (1e8 - 1));
    }

    function calc() {
      const M = Math.max(1, +el.mass.value || 1) * MS;
      const rs = 2 * G * M / (C * C);
      const tau = Math.max(0, +el.tau.value || 0) * +el.tauU.value;
      let factor, warn = '', sub = '';
      if (mode === 'static') {
        const x = Math.pow(10, -11 + 14 * +el.r.value);
        factor = staticFactor(x);
        $('oTdR').textContent = (x < 1e-3 ? '1 + ' + IS.fmt(x) : fmtN(1 + x, 4)) + ' rₛ';
        const rr = (1 + x) * rs;
        const acc = G * M / (rr * rr) * factor / 9.81; // xususiy tezlanish
        sub = 'gorizontdan ' + human((x * rs) / C).replace(/ (sekund|daqiqa|soat|kun|yil)$/, '') + ' yorug‘lik-' + human((x * rs) / C).split(' ').pop();
        sub = 'gorizontdan ' + distStr(x * rs);
        if (1 + x < 1.5) warn = 'Foton sferasidan ichkarida (r < 1,5 rₛ): bu yerda faqat dvigatel bilan “osilib” turish mumkin. Kerakli tezlanish ≈ ' + IS.fmt(acc, 1) + ' g — inson va kema chiday olmaydi.';
        else if (acc > 3) warn = 'Bu nuqtada turg‘un turish uchun ≈ ' + IS.fmt(acc, 1) + ' g tezlanish kerak.';
        else warn = 'Turg‘un turish uchun kerakli tezlanish ≈ ' + IS.fmt(acc, 3) + ' g.';
      } else {
        const d = Math.pow(10, +el.spin.value);
        const a = 1 - d;
        $('tdSpinExp').textContent = (+el.spin.value).toFixed(2).replace('.', ',');
        const r = rOrbit(a);
        factor = kerrFactor(r, a);
        const ri = iscoM(a);
        $('oTdOrb').textContent = r - ri < 1e-3 ? 'ISCO + ' + IS.fmt(r - ri) + ' M' : fmtN(r, 3) + ' M';
        const tg = G * M / (C * C * C);
        const Tinf = 2 * Math.PI * (Math.pow(r, 1.5) + a) * tg;
        sub = 'a/M = 1 − ' + IS.fmt(d) + ' · ISCO = ' + fmtN(ri, 6) + ' M';
        warn = 'Orbita davri (uzoqdan): ' + human(Tinf) + ' · sayyorada: ' + human(Tinf / factor) + '. Massa koeffitsientga ta’sir qilmaydi — faqat davr va o‘lchamlarni o‘zgartiradi.';
      }
      state = { factor, tau };
      $('tdFactor').textContent = factor > 1e5 ? IS.fmt(factor) : '×' + fmtN(factor, factor < 10 ? 4 : 0);
      if (factor <= 1e5) $('tdFactor').textContent = '×' + fmtN(factor, factor < 10 ? 4 : 0);
      $('tdFactorSub').textContent = sub;
      $('tdWarn').textContent = warn;
      drawGraph();
    }
    function distStr(m) {
      if (m < 1e-3) return IS.fmt(m * 1000) + ' mm';
      if (m < 1) return fmtN(m * 100, 2) + ' sm';
      if (m < 1000) return fmtN(m, 1) + ' m';
      if (m < 1.496e10) return IS.fmt(m / 1000, 0) + ' km';
      return fmtN(m / 1.496e11, 2) + ' AB';
    }

    $('tdMiller').addEventListener('click', () => {
      document.querySelector('.tab[data-mode=orbit]').click();
      el.mass.value = 100000000;
      el.spin.value = -13.9;
      el.tau.value = 1; el.tauU.value = '3600';
      // ISCO dan boshlab koeffitsient 7 yil / 1 soat ga teng bo'lguncha orbitani siljitamiz
      const target = 7 * YEAR / 3600;
      const a = 1 - Math.pow(10, -13.9);
      let lo = 0, hi = 0.5;
      el.orb.value = 0;
      if (kerrFactor(rOrbit(a), a) > target) {
        for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; el.orb.value = mid; if (kerrFactor(rOrbit(a), a) > target) lo = mid; else hi = mid; }
      }
      [el.spin, el.orb].forEach(IS.sliderFill);
      calc();
    });
    Object.values(el).forEach((x) => x.addEventListener('input', calc));
    el.tauU.addEventListener('change', calc);

    /* grafik */
    const gc = $('tdGraph'); const g = gc.getContext('2d');
    function drawGraph() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = gc.clientWidth, H = gc.clientHeight;
      if (!W) return;
      gc.width = W * dpr; gc.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      const L = 46, R = 10, T = 12, B = 28;
      const pw = W - L - R, ph = H - T - B;
      let pts = [], cur, xLab, xTicks;
      const yMax = 6;
      if (mode === 'static') {
        for (let i = 0; i <= 200; i++) { const v = i / 200; pts.push([v, Math.log10(staticFactor(Math.pow(10, -11 + 14 * v)))]); }
        cur = [+el.r.value, Math.log10(state.factor)];
        xLab = 'log₁₀(r/rₛ − 1)';
        xTicks = [-10, -7, -4, -1, 2].map((e) => [(e + 11) / 14, String(e)]);
      } else {
        const a = 1 - Math.pow(10, +el.spin.value);
        const ri = iscoM(a);
        for (let i = 0; i <= 200; i++) { const v = i / 200; const r = ri + (20 - ri) * ((Math.pow(10, 8 * v) - 1) / (1e8 - 1)); pts.push([v, Math.log10(kerrFactor(r, a))]); }
        cur = [+el.orb.value, Math.log10(state.factor)];
        xLab = 'orbita radiusi (ISCO → 20 M)';
        xTicks = [[0, 'ISCO'], [1, '20 M']];
      }
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.fillStyle = 'rgba(200,210,235,.6)'; g.font = '11px JetBrains Mono, monospace';
      for (let y = 0; y <= yMax; y += 1) {
        const py = T + ph - (y / yMax) * ph;
        g.beginPath(); g.moveTo(L, py); g.lineTo(L + pw, py); g.stroke();
        g.fillText('10' + IS.sup(y), 8, py + 4);
      }
      xTicks.forEach(([v, t]) => g.fillText(t, L + v * pw - 10, H - 10));
      g.fillText(xLab, L + pw - g.measureText(xLab).width - 4, T + ph - 8);
      const grad = g.createLinearGradient(L, 0, L + pw, 0);
      grad.addColorStop(0, '#ff9a3c'); grad.addColorStop(1, '#7fd3ff');
      g.strokeStyle = grad; g.lineWidth = 2.2; g.beginPath();
      pts.forEach(([v, y], i) => { const px = L + v * pw, py = T + ph - Math.min(y, yMax) / yMax * ph; i ? g.lineTo(px, py) : g.moveTo(px, py); });
      g.stroke();
      // Miller chizig'i
      const my = T + ph - Math.log10(61362) / yMax * ph;
      g.setLineDash([4, 4]); g.strokeStyle = 'rgba(243,180,90,.6)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(L, my); g.lineTo(L + pw, my); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(243,180,90,.9)'; g.fillText('Miller: 1 soat = 7 yil', L + pw - 160, my - 6);
      const cx = L + cur[0] * pw, cy = T + ph - Math.min(cur[1], yMax) / yMax * ph;
      g.fillStyle = '#fff'; g.shadowColor = '#ffb347'; g.shadowBlur = 14;
      g.beginPath(); g.arc(cx, cy, 5, 0, 6.283); g.fill(); g.shadowBlur = 0;
    }
    addEventListener('resize', drawGraph);

    /* soat animatsiyasi */
    const cn = $('clockNear').getContext('2d'), cf = $('clockFar').getContext('2d');
    function clock(ctx, frac, blur, hue) {
      const S = 220, c = S / 2;
      ctx.clearRect(0, 0, S, S);
      const rg = ctx.createRadialGradient(c, c, 10, c, c, 100);
      rg.addColorStop(0, 'rgba(30,36,64,.9)'); rg.addColorStop(1, 'rgba(8,10,22,.9)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(c, c, 98, 0, 6.283); ctx.fill();
      ctx.strokeStyle = hue; ctx.lineWidth = 2; ctx.shadowColor = hue; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
      for (let i = 0; i < 60; i++) {
        const a = i / 60 * 6.283, l = i % 5 ? 6 : 13;
        ctx.strokeStyle = i % 5 ? 'rgba(255,255,255,.25)' : 'rgba(255,255,255,.7)'; ctx.lineWidth = i % 5 ? 1 : 2;
        ctx.beginPath(); ctx.moveTo(c + Math.sin(a) * (90 - l), c - Math.cos(a) * (90 - l)); ctx.lineTo(c + Math.sin(a) * 90, c - Math.cos(a) * 90); ctx.stroke();
      }
      if (blur) {
        ctx.fillStyle = hue.replace('1)', '.18)');
        ctx.beginPath(); ctx.arc(c, c, 80, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '600 13px Space Grotesk, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('juda tez', c, c + 40);
      }
      const a = frac * 6.283;
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(c, c); ctx.lineTo(c + Math.sin(a) * 72, c - Math.cos(a) * 72); ctx.stroke();
      ctx.fillStyle = hue; ctx.beginPath(); ctx.arc(c, c, 6, 0, 6.283); ctx.fill();
    }
    let vis = false;
    IS.watchVisible($('clockNear'), (v) => (vis = v));
    const CYCLE = 6000;
    function tick(t) {
      requestAnimationFrame(tick);
      if (!vis) return;
      const k = (t % CYCLE) / CYCLE;
      const e = Math.min(1, k * 1.25);
      const f = state.factor;
      clock(cn, e, false, 'rgba(255,154,60,1)');
      const farRate = Math.min(f, 1e9);
      clock(cf, (e * farRate) % 1, farRate > 40, 'rgba(127,211,255,1)');
      $('tdTauOut').textContent = human(state.tau * e);
      $('tdTOut').textContent = human(state.tau * f * e);
    }
    requestAnimationFrame(tick);
    calc();
  });
})();
