/* Nazariyalar bo'limi: interaktiv animatsiyalar */
(function () {
  'use strict';
  const IS = window.IS;
  const G = 6.674e-11, C = 2.998e8, MS = 1.989e30;

  /* ---------------- MATNLAR ---------------- */
  const TEXT = {
    wormhole: `<h3>Chuvalchang teshigi</h3>
      <p>Chuvalchang teshigi (wormhole) — fazo-vaqtning ikki uzoq nuqtasini bog‘lovchi “tunnel”. Umumiy nisbiylik tenglamalari bunday yechimlarga yo‘l qo‘yadi. Animatsiyada <em>joylashtirish diagrammasi</em> ko‘rsatilgan: 3D fazoning bir kesimi 2D sirt sifatida tasvirlanadi, tunnel esa ikki “varaq”ni bog‘laydi.</p>
      <h5>Metrika (Ellis / Morris–Thorne)</h5>
      <div class="m-block">ds^2=-c^2dt^2+dl^2+(b_0^2+l^2)\\,(d\\theta^2+\\sin^2\\!\\theta\\, d\\varphi^2)</div>
      <p><span class="m">b_0</span> — bo‘yin radiusi, <span class="m">l</span> — tunnel bo‘ylab xususiy masofa. Uzoqdan qaraganda teshik <b>sfera</b> bo‘lib ko‘rinadi — filmdagi Saturn yonidagi “shar” aynan shuning uchun.</p>
      <h5>Muammo</h5>
      <ul><li>Teshikni ochiq ushlab turish uchun manfiy energiya zichligiga ega “ekzotik materiya” kerak.</li>
      <li>Kvant effektlari (Kazimir effekti) kichik miqdorda manfiy energiya beradi, lekin yetarlicha ko‘p miqdori ma’lum emas.</li>
      <li>Thorne filmdagi teshik vizualini o‘zining tenglamalari bilan hisoblatgan (DNGR dasturi).</li></ul>
      <div class="verdict">⚖️ <span><b>Baho:</b> matematik jihatdan mumkin, fizik jihatdan hozircha spekulyativ.</span></div>`,
    curvature: `<h3>Nisbiylik va fazo-vaqt egilishi</h3>
      <p>Eynshteyn nazariyasiga ko‘ra gravitatsiya — kuch emas, balki massa va energiya ta’sirida fazo-vaqtning egilishi. Jismlar va yorug‘lik egilgan fazo-vaqtdagi eng “to‘g‘ri” yo‘llar — geodeziklar bo‘ylab harakatlanadi.</p>
      <h5>Eynshteyn maydon tenglamalari</h5>
      <div class="m-block">G_{\\mu\\nu}+\\Lambda g_{\\mu\\nu}=\\frac{8\\pi G}{c^4}\\,T_{\\mu\\nu}</div>
      <h5>Yorug‘likning og‘ishi</h5>
      <div class="m-block">\\alpha \\approx \\frac{4GM}{c^2 b}</div>
      <p>1919-yilgi Quyosh tutilishida Eddington ekspeditsiyasi yulduz nurlarining ~1,75″ ga og‘ishini o‘lchab, nazariyani tasdiqladi.</p>
      <p>Animatsiyadagi “rezina choyshab” — faqat <em>fazoviy</em> egilishning tushunarli modeli; haqiqatda vaqtning egilishi (soatlarning sekinlashishi) ham bir xil ahamiyatga ega.</p>
      <div class="verdict">⚖️ <span><b>Baho:</b> yuz yildan ortiq tajribalar bilan tasdiqlangan (GPS ham bu tuzatishlarni hisobga oladi).</span></div>`,
    tesseract: `<h3>Tesserakt va besh o‘lchamli fazo</h3>
      <p>Tesserakt — kubning 4 o‘lchamli o‘xshashi (giperkub). Biz uni faqat 3D (yoki ekranda 2D) proyeksiyasi orqali ko‘ra olamiz: aylanganda kublar bir-birining “ichidan” o‘tib ketayotgandek tuyuladi.</p>
      <ul><li>16 uch, 32 qirra, 24 kvadrat yoq, 8 kub hujayra.</li>
      <li>Har bir uch 4 ta qirraga tutashgan.</li></ul>
      <h5>Proyeksiya</h5>
      <div class="m-block">(x,y,z,w)\\;\\mapsto\\;\\frac{d}{d-w}\\,(x,y,z)</div>
      <h5>Filmda</h5>
      <p>Filmdagi tesserakt — kelajak mavjudotlari yaratgan, uch fazoviy o‘lchamdan tashqaridagi “bulk” (katta fazo) ichidagi tuzilma; unda vaqt fazoviy o‘lcham kabi ko‘rinadi. Bu g‘oya Randall–Sundrum kabi “brane-dunyo” modellaridan ilhomlangan: unda faqat gravitatsiya qo‘shimcha o‘lchamlarga tarqala oladi.</p>
      <div class="verdict">⚖️ <span><b>Baho:</b> geometriya to‘g‘ri; qo‘shimcha o‘lchamlar kuzatilmagan, filmdagi tuzilma — ilmiy fantastika.</span></div>`,
    singularity: `<h3>Singulyarlik va kvant gravitatsiya</h3>
      <p>Umumiy nisbiylikka ko‘ra qora tuynuk markazida egrilik cheksiz bo‘ladigan nuqta — singulyarlik bor. Cheksizlik nazariyaning o‘sha joyda ishlamay qolishini bildiradi: u yerda gravitatsiyaning kvant nazariyasi kerak, u esa hali yaratilmagan.</p>
      <h5>To‘lqin (tidal) kuchi</h5>
      <div class="m-block">\\Delta a \\approx \\frac{2GM\\,L}{r^3}</div>
      <p>Bosh va oyoq orasidagi tortishish farqi. Gorizontda <span class="m">r=r_s\\propto M</span>, shuning uchun <span class="m">\\Delta a\\propto 1/M^2</span>: <b>katta qora tuynuk yumshoqroq!</b> Yulduz massali tuynuk odamni gorizontdan ancha oldin “spagetti”ga aylantiradi, Gargantua esa — yo‘q.</p>
      <h5>Plank uzunligi</h5>
      <div class="m-block">\\ell_P=\\sqrt{\\hbar G/c^3}\\approx1{,}6\\times10^{-35}\\,\\text{m}</div>
      <p>Shu masshtabda kvant effektlari fazo-vaqt geometriyasining o‘zini o‘zgartiradi deb hisoblanadi. Aylanuvchi (Kerr) tuynukda singulyarlik halqa shaklida; Thorne kitobida tushayotgan kuzatuvchi duch keladigan “kuchsizroq” singulyarliklar (massa inflyatsiyasi) ham muhokama qilinadi.</p>
      <div class="verdict">⚖️ <span><b>Baho:</b> to‘lqin kuchi hisobi aniq. Singulyarlikdan “kvant ma’lumot” olish — badiiy taxmin.</span></div>`,
    waves: `<h3>Gravitatsion to‘lqinlar</h3>
      <p>Tezlanuvchi massalar fazo-vaqtda yorug‘lik tezligida tarqaladigan to‘lqinlar hosil qiladi. Ikki qora tuynuk bir-biri atrofida aylanib, energiya yo‘qotadi, yaqinlashadi va birlashadi — signal chastotasi va amplitudasi ortib boradi (“chirp”).</p>
      <h5>Chirp massasi</h5>
      <div class="m-block">\\mathcal{M}=\\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}</div>
      <p>Signal chastotasining o‘zgarish tezligi aynan shu kattalikka bog‘liq, shuning uchun detektorlar uni juda aniq o‘lchaydi.</p>
      <h5>Tarix</h5>
      <ul><li>2015-yil 14-sentabr: LIGO birinchi signalni (GW150914) qayd etdi — ~36 va ~29 Quyosh massali tuynuklar birlashib, ~3 Quyosh massasini to‘lqin energiyasiga aylantirgan.</li>
      <li>Detektorda fazo ~10⁻²¹ nisbatga — proton diametrining mingdan biridan kam masofaga cho‘zilgan.</li>
      <li>2017: Rainer Weiss, Barry Barish va Kip Thorne — fizika bo‘yicha Nobel mukofoti.</li></ul>
      <div class="verdict">⚖️ <span><b>Baho:</b> to‘liq tasdiqlangan. Filmda bevosita ko‘rsatilmaydi, ammo gravitatsion anomaliyalar syujetning markazida.</span></div>`,
    orbit: `<h3>Lazarus missiyasi: orbital mexanika</h3>
      <p>Animatsiyada zond qora tuynuk yonidan uchib o‘tadi. Qora tuynuk yonida Nyuton tortishishi yetarli emas, shuning uchun <em>Paczyński–Wiita</em> psevdo-potensiali ishlatilgan — u eng ichki barqaror orbita (ISCO = 3 rₛ) va yutib olinishni sifat jihatdan to‘g‘ri beradi:</p>
      <div class="m-block">\\Phi(r)=-\\frac{GM}{r-r_s}</div>
      <h5>Asosiy g‘oyalar</h5>
      <ul><li><b>Gravitatsion manyovr:</b> jism tortish markazi bilan bog‘liq tizimda energiyasini saqlaydi, lekin yo‘nalishini o‘zgartiradi; harakatlanuvchi jism (sayyora) atrofida esa tezlik ham oladi.</li>
      <li><b>Oberth effekti:</b> dvigatel eng katta tezlikda (eng yaqin nuqtada) yoqilsa, kinetik energiya eng ko‘p ortadi.</li>
      <li><b>Yutib olinish:</b> zond juda yaqin o‘tsa (kichik zarba parametri), u qaytib chiqmaydi.</li>
      <li><b>Endurance strategiyasi:</b> kema Miller sayyorasidan uzoqroq orbitada qoldirilgan — u yerda vaqt kamroq sekinlashadi.</li></ul>
      <div class="verdict">⚖️ <span><b>Baho:</b> filmdagi manyovr g‘oyasi to‘g‘ri; qora tuynukning o‘zidan tezlik olish uchun uchinchi jism kerak (Thorne izohi — taxminiy).</span></div>`
  };

  /* ---------------- BOSHQARUV ELEMENTLARI ---------------- */
  const CTL = {
    wormhole: [['b0', 'Bo‘yin radiusi', 0.4, 1.6, 0.01, 0.9], ['spd', 'Kema tezligi', 0, 2, 0.01, 0.6]],
    curvature: [['m', 'Massa', 0.2, 3, 0.01, 1.4], ['tilt', 'Ko‘rish burchagi', 0.2, 1.2, 0.01, 0.7], ['rays', 'Nurlar soni', 0, 12, 1, 7]],
    tesseract: [['xw', 'XW aylanish', 0, 2, 0.01, 0.6], ['yw', 'YW aylanish', 0, 2, 0.01, 0.35], ['zw', 'ZW aylanish', 0, 2, 0.01, 0.2], ['persp', '4D perspektiva', 1.6, 5, 0.01, 2.6]],
    singularity: [['lm', 'Massa: log₁₀(M/M☉)', 0, 10, 0.05, 1]],
    waves: [['m1', 'm₁ (M☉)', 5, 80, 1, 36], ['m2', 'm₂ (M☉)', 5, 80, 1, 29], ['spd', 'Animatsiya tezligi', 0.2, 2, 0.01, 1]],
    orbit: [['b', 'Zarba parametri (rₛ)', 2, 20, 0.1, 6.5], ['v', 'Boshlang‘ich tezlik (c)', 0.05, 0.6, 0.005, 0.3]]
  };

  document.addEventListener('DOMContentLoaded', () => {
    const stage = document.querySelector('.theory-canvas');
    const cv = document.getElementById('theoryCanvas');
    const wcv = document.getElementById('wormholeCanvas');
    const ctx = cv.getContext('2d');
    const ctlBox = document.getElementById('theoryCtl');
    const textBox = document.getElementById('theoryText');
    let topic = 'wormhole';
    const P = {};
    let W = 0, H = 0, dpr = 1;

    function resize() {
      const r = stage.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      WH.resize && WH.resize();
    }

    function setTopic(t) {
      topic = t;
      document.querySelectorAll('.ttab').forEach((b) => b.classList.toggle('active', b.dataset.t === t));
      textBox.innerHTML = TEXT[t];
      IS.renderMath(textBox);
      textBox.scrollTop = 0;
      P[t] = P[t] || {};
      ctlBox.innerHTML = CTL[t].map(([k, lab, mn, mx, st, def]) => {
        if (P[t][k] == null) P[t][k] = def;
        return `<label class="ctl"><span>${lab} <output data-o="${k}">${fmtV(P[t][k])}</output></span><input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${P[t][k]}"></label>`;
      }).join('') + (t === 'orbit' ? '<button class="chip" id="relaunch">Qayta uchirish</button>' : '');
      ctlBox.querySelectorAll('input').forEach((inp) => {
        IS.sliderFill(inp);
        inp.addEventListener('input', () => {
          P[t][inp.dataset.k] = +inp.value;
          ctlBox.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = fmtV(+inp.value);
          if (t === 'orbit') resetOrbit();
          if (t === 'waves') resetWaves();
        });
      });
      const rl = document.getElementById('relaunch'); if (rl) rl.addEventListener('click', resetOrbit);
      const isW = t === 'wormhole';
      wcv.hidden = !isW; cv.hidden = isW;
      if (isW) WH.init();
      if (t === 'orbit') resetOrbit();
      if (t === 'waves') resetWaves();
    }
    function fmtV(v) { return Math.abs(v) >= 10 || Number.isInteger(v) ? String(Math.round(v * 10) / 10).replace('.', ',') : v.toFixed(2).replace('.', ','); }

    document.getElementById('theoryTabs').addEventListener('click', (e) => {
      const b = e.target.closest('.ttab'); if (b) setTopic(b.dataset.t);
    });

    /* ================= CHUVALCHANG TESHIGI (Three.js) ================= */
    const WH = {
      ready: false, loading: false,
      async init() {
        if (this.ready || this.loading) return;
        this.loading = true;
        let THREE;
        try { THREE = await import('three'); } catch (e) { this.loading = false; return; }
        const r = new THREE.WebGLRenderer({ canvas: wcv, antialias: true, alpha: true });
        r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
        const scene = new THREE.Scene();
        const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
        const grp = new THREE.Group(); scene.add(grp);
        // yulduzlar
        const sg = new THREE.BufferGeometry(); const sp = [];
        for (let i = 0; i < 1500; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(40 + Math.random() * 40); sp.push(v.x, v.y, v.z); }
        sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
        scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 0.12, transparent: true, opacity: 0.8 })));
        const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending });
        let mesh = null;
        const self = this;
        function build(b0) {
          if (mesh) { grp.remove(mesh); mesh.geometry.dispose(); }
          const pos = [], col = [];
          const L = 5, NL = 46, NA = 40;
          const pt = (l, a) => { const rr = Math.sqrt(b0 * b0 + l * l); const z = b0 * Math.asinh(l / b0); return [rr * Math.cos(a), z, rr * Math.sin(a)]; };
          const cl = (l) => { const k = (l + L) / (2 * L); return [0.45 + 0.55 * (1 - k), 0.55 + 0.2 * Math.sin(k * 3.14), 0.5 + 0.5 * k]; };
          for (let i = 0; i <= NL; i++) { // kenglik halqalari
            const l = -L + (2 * L * i) / NL;
            for (let j = 0; j < NA; j++) {
              const a1 = (j / NA) * 6.283, a2 = ((j + 1) / NA) * 6.283;
              pos.push(...pt(l, a1), ...pt(l, a2));
              const c = cl(l); const f = 0.35 + 0.65 * Math.exp(-Math.abs(l) * 0.35); col.push(...c.map((x) => x * f), ...c.map((x) => x * f));
            }
          }
          for (let j = 0; j < NA; j++) { // meridianlar
            const a = (j / NA) * 6.283;
            for (let i = 0; i < NL * 2; i++) {
              const l1 = -L + (2 * L * i) / (NL * 2), l2 = -L + (2 * L * (i + 1)) / (NL * 2);
              pos.push(...pt(l1, a), ...pt(l2, a));
              const c = cl(l1); const f = 0.25 + 0.6 * Math.exp(-Math.abs(l1) * 0.35); col.push(...c.map((x) => x * f), ...c.map((x) => x * f));
            }
          }
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
          g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
          mesh = new THREE.LineSegments(g, lineMat);
          grp.add(mesh);
          self.b0 = b0; self.pt = pt;
        }
        build(P.wormhole.b0);
        // kema
        const ship = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd38a }));
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(THREE), color: 0xffb347, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
        glow.scale.setScalar(0.9); ship.add(glow); grp.add(ship);
        const trailN = 60; const trailG = new THREE.BufferGeometry(); trailG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(trailN * 3), 3));
        const trail = new THREE.Line(trailG, new THREE.LineBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.7 })); grp.add(trail);
        const tp = [];
        // labels via sprites
        const lab1 = textSprite(THREE, 'Bizning Quyosh tizimi'), lab2 = textSprite(THREE, 'Boshqa galaktika');
        grp.add(lab1, lab2);

        let az = 0.5, el = 0.35, drag = null, dist = 13;
        wcv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; wcv.setPointerCapture(e.pointerId); });
        wcv.addEventListener('pointermove', (e) => { if (!drag) return; az -= (e.clientX - drag.x) * 0.006; el = Math.max(-1.2, Math.min(1.2, el + (e.clientY - drag.y) * 0.005)); drag = { x: e.clientX, y: e.clientY }; });
        wcv.addEventListener('pointerup', () => (drag = null));
        wcv.addEventListener('wheel', (e) => { e.preventDefault(); dist = Math.max(6, Math.min(24, dist * (1 + e.deltaY * 0.001))); }, { passive: false });

        let s = -1, last = performance.now();
        this.resize = () => { const b = stage.getBoundingClientRect(); r.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); };
        this.resize();
        this.frame = (now) => {
          const dt = Math.min(0.1, (now - last) / 1000); last = now;
          if (Math.abs(P.wormhole.b0 - self.b0) > 1e-3) build(P.wormhole.b0);
          if (!drag) az += dt * 0.08;
          cam.position.set(dist * Math.cos(el) * Math.cos(az), dist * Math.sin(el), dist * Math.cos(el) * Math.sin(az));
          cam.lookAt(0, 0, 0);
          s += dt * P.wormhole.spd * 0.25; if (s > 1.15) { s = -1.15; tp.length = 0; }
          const l = Math.max(-5, Math.min(5, s * 5));
          const p = self.pt(l, 0.9 + l * 0.12);
          ship.position.set(p[0], p[1], p[2]);
          tp.push(p); if (tp.length > trailN) tp.shift();
          const arr = trailG.attributes.position.array;
          for (let i = 0; i < trailN; i++) { const q = tp[Math.max(0, tp.length - trailN + i)] || p; arr[i * 3] = q[0]; arr[i * 3 + 1] = q[1]; arr[i * 3 + 2] = q[2]; }
          trailG.attributes.position.needsUpdate = true;
          const top = self.pt(4.2, -0.6), bot = self.pt(-4.2, -0.6);
          lab1.position.set(bot[0], bot[1] - 0.5, bot[2]); lab2.position.set(top[0], top[1] + 0.5, top[2]);
          r.render(scene, cam);
        };
        this.ready = true;
      }
    };
    function glowTex(THREE) {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.3, 'rgba(255,200,120,.5)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
    }
    function textSprite(THREE, txt) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d');
      g.font = '500 40px Space Grotesk, Inter, sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(230,236,255,.9)'; g.fillText(txt, 256, 60);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
      s.scale.set(3.6, 0.675, 1); return s;
    }

    /* ================= FAZO-VAQT EGILISHI ================= */
    function drawCurvature(t) {
      const p = P.curvature;
      ctx.clearRect(0, 0, W, H);
      const tilt = p.tilt, M = p.m;
      const cx = W / 2, cy = H * 0.44, sc = Math.min(W, H) / 12;
      const orbR = 3.2, oa = t * 0.6;
      const mx2 = orbR * Math.cos(oa), mz2 = orbR * Math.sin(oa);
      const depth = (x, z) => {
        const d1 = Math.sqrt(x * x + z * z + 0.35);
        const d2 = Math.sqrt((x - mx2) ** 2 + (z - mz2) ** 2 + 0.15);
        return -M * 1.6 / d1 - 0.25 / d2;
      };
      const proj = (x, y, z) => {
        const ca = Math.cos(tilt), sa = Math.sin(tilt);
        const yy = y * ca - z * sa, zz = y * sa + z * ca;
        const f = 9 / (9 + zz);
        return [cx + x * sc * f, cy - yy * sc * f];
      };
      const N = 28, R = 6;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i <= N; i++) {
          ctx.beginPath();
          for (let j = 0; j <= N * 2; j++) {
            const a = -R + (2 * R * i) / N, b = -R + (2 * R * j) / (N * 2);
            const x = pass ? b : a, z = pass ? a : b;
            const [sx, sy] = proj(x, depth(x, z), z);
            j ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy);
          }
          const a = -R + (2 * R * i) / N;
          const k = 1 - Math.abs(a) / R;
          ctx.strokeStyle = `rgba(${pass ? '127,211,255' : '157,140,255'},${0.12 + 0.35 * k})`;
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
      // markaziy massa
      const [bx, by] = proj(0, depth(0, 0), 0);
      const rg = ctx.createRadialGradient(bx, by, 0, bx, by, 40 * M);
      rg.addColorStop(0, 'rgba(255,240,210,1)'); rg.addColorStop(0.25, 'rgba(255,170,80,.6)'); rg.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(bx, by, 40 * M, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx, by, 6 + 4 * M, 0, 6.283); ctx.fill();
      // sayyora
      const [px, py] = proj(mx2, depth(mx2, mz2), mz2);
      ctx.fillStyle = '#7fd3ff'; ctx.shadowColor = '#7fd3ff'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(px, py, 6, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
      // yorug'lik nurlari (tekislik ustida, egilgan)
      const nr = p.rays;
      for (let k = 0; k < nr; k++) {
        const b0 = -R * 0.85 + (k + 0.5) * (2 * R * 0.85) / nr;
        let x = -R, z = b0, vx = 1, vz = 0;
        ctx.beginPath();
        let first = true;
        for (let s = 0; s < 400 && x < R && Math.abs(z) < R; s++) {
          const r2 = x * x + z * z; const r = Math.sqrt(r2);
          if (r < 0.35) break;
          const a = (M * 0.55) / r2;
          vx -= (a * x / r) * 0.04; vz -= (a * z / r) * 0.04;
          const vn = Math.hypot(vx, vz); vx /= vn; vz /= vn;
          x += vx * 0.04; z += vz * 0.04;
          const [sx, sy] = proj(x, depth(x, z) + 0.05, z);
          first ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy); first = false;
        }
        ctx.strokeStyle = 'rgba(255,211,138,.85)'; ctx.lineWidth = 1.6; ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      }
      label('Nur (sariq) massa yonida egiladi · sayyora (ko‘k) egilgan “chuqurlik” bo‘ylab aylanadi', 14, 22);
    }

    /* ================= TESSERAKT ================= */
    const V4 = []; for (let i = 0; i < 16; i++) V4.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
    const E4 = []; for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) { const j = i ^ (1 << b); if (j > i) E4.push([i, j]); }
    const ang = { xw: 0, yw: 0, zw: 0, xy: 0 };
    function rot(v, a, i, j) { const c = Math.cos(a), s = Math.sin(a); const x = v[i], y = v[j]; v[i] = x * c - y * s; v[j] = x * s + y * c; }
    function drawTesseract(dt) {
      const p = P.tesseract;
      ang.xw += dt * p.xw; ang.yw += dt * p.yw; ang.zw += dt * p.zw; ang.xy += dt * 0.15;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H * 0.52, sc = Math.min(W, H) * 0.16;
      const pts = V4.map((v0) => {
        const v = v0.slice();
        rot(v, ang.xw, 0, 3); rot(v, ang.yw, 1, 3); rot(v, ang.zw, 2, 3); rot(v, ang.xy, 0, 2); rot(v, 0.45, 1, 2);
        const k = p.persp / (p.persp - v[3]);
        const x = v[0] * k, y = v[1] * k, z = v[2] * k;
        const f = 6 / (6 + z);
        return { x: cx + x * sc * f, y: cy + y * sc * f, w: v[3], z };
      });
      const sorted = E4.map((e) => ({ e, d: (pts[e[0]].z + pts[e[1]].z) / 2 })).sort((a, b) => b.d - a.d);
      for (const { e } of sorted) {
        const a = pts[e[0]], b = pts[e[1]];
        const w = (a.w + b.w) / 2; const k = (w + 1) / 2;
        const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        const ca = colW(a.w), cb = colW(b.w);
        g.addColorStop(0, ca); g.addColorStop(1, cb);
        ctx.strokeStyle = g; ctx.lineWidth = 1.2 + 2.2 * k; ctx.shadowColor = ca; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      ctx.shadowBlur = 0;
      for (const q of pts) { ctx.fillStyle = colW(q.w); ctx.beginPath(); ctx.arc(q.x, q.y, 2.5 + 2 * (q.w + 1), 0, 6.283); ctx.fill(); }
      label('Rang — to‘rtinchi o‘lcham (w): ko‘k = −1, olov rang = +1', 14, 22);
    }
    function colW(w) { const k = (w + 1) / 2; const r = Math.round(127 + 128 * k), g = Math.round(211 - 60 * k), b = Math.round(255 - 200 * k); return `rgba(${r},${g},${b},.95)`; }

    /* ================= SINGULYARLIK / TO'LQIN KUCHI ================= */
    let fall = 0;
    function drawSingularity(dt) {
      const p = P.singularity;
      const M = Math.pow(10, p.lm) * MS;
      const rs = 2 * G * M / (C * C);
      const L = 2, acrit = 100; // ~10 g farq — xavfli chegara (taxminiy)
      const rt = Math.cbrt(2 * G * M * L / acrit);
      const dHor = 2 * G * M * L / Math.pow(rs, 3);
      ctx.clearRect(0, 0, W, H);
      const cx = W * 0.5, cy = H * 0.42;
      const R0 = Math.min(W, H) * 0.1, K = Math.min(W, H) * 0.075; // ekran radiusi = R0 + K*log10(r/rs)
      const toS = (r) => R0 + K * Math.log10(Math.max(r / rs, 1));
      // halqalar (log shkala)
      ctx.font = '11px JetBrains Mono, monospace';
      for (let d = 1; d <= 6; d++) {
        const rr = R0 + K * d; if (rr > Math.max(W, H)) break;
        ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.283); ctx.stroke();
        ctx.fillStyle = 'rgba(200,210,235,.35)'; ctx.fillText('10' + IS.sup(d) + ' rₛ', cx + rr + 4, cy - 4);
      }
      // gorizont
      const rg = ctx.createRadialGradient(cx, cy, R0 * 0.8, cx, cy, R0 * 1.8);
      rg.addColorStop(0, 'rgba(255,170,80,.0)'); rg.addColorStop(0.45, 'rgba(255,170,80,.35)'); rg.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, R0 * 1.8, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(255,211,138,.8)'; ctx.lineWidth = 1.5; ctx.stroke();
      // spagettifikatsiya radiusi
      const rtS = toS(rt);
      ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,110,110,.85)';
      ctx.beginPath(); ctx.arc(cx, cy, rtS, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
      // tushayotgan jism
      fall += dt * 0.12; if (fall > 1.1) fall = 0;
      const startS = Math.max(rtS * 1.35, R0 + K * 1.5);
      const sNow = startS - (startS - R0) * Math.min(fall, 1);
      const rNow = rs * Math.pow(10, (sNow - R0) / K);
      const da = 2 * G * M * L / Math.pow(rNow, 3);
      const stretch = 1 + Math.min(Math.log10(1 + da / acrit) * 3, 10);
      const ang0 = -2.2;
      const bx = cx + Math.cos(ang0) * sNow, by = cy + Math.sin(ang0) * sNow;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(ang0);
      const len = 10 * stretch, wid = 6 / Math.sqrt(stretch);
      const gg = ctx.createLinearGradient(-len, 0, len, 0); gg.addColorStop(0, '#7fd3ff'); gg.addColorStop(1, '#ffd38a');
      ctx.fillStyle = gg; ctx.shadowColor = '#ffd38a'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.ellipse(0, 0, len, wid, 0, 0, 6.283); ctx.fill(); ctx.restore(); ctx.shadowBlur = 0;
      // matn
      const y0 = H - 118;
      ctx.fillStyle = 'rgba(4,6,14,.55)'; ctx.fillRect(10, 10, Math.min(W - 20, 380), 96);
      ctx.font = '13px Inter, sans-serif'; ctx.fillStyle = '#e8ecf6';
      ctx.fillText('Massa: ' + IS.fmt(Math.pow(10, p.lm)) + ' M☉   ·   rₛ = ' + distS(rs), 20, 32);
      ctx.fillText('Gorizontdagi farq (2 m tana): ' + IS.fmt(dHor / 9.81, 3) + ' g', 20, 54);
      ctx.fillStyle = rt > rs ? '#ff9a9a' : '#9fe8a8';
      ctx.fillText(rt > rs ? 'Spagettifikatsiya gorizontdan TASHQARIDA boshlanadi' : 'Gorizontdan sog‘-omon o‘tish mumkin (Gargantua holati)', 20, 76);
      ctx.fillStyle = 'rgba(255,140,140,.9)'; ctx.fillText('- - -  ~10 g farq chegarasi (taxminiy)', 20, 96);
      void y0;
    }
    function distS(m) { if (m < 1000) return m.toFixed(0) + ' m'; if (m < 1.496e10) return IS.fmt(m / 1000, 0) + ' km'; return IS.fmt(m / 1.496e11, 2) + ' AB'; }

    /* ================= GRAVITATSION TO'LQINLAR ================= */
    let wv = null;
    const off = document.createElement('canvas'); off.width = 200; off.height = 150; const octx = off.getContext('2d'); const img = octx.createImageData(200, 150);
    function resetWaves() { wv = { t: 0, phase: 0, merged: 0, strain: [] }; }
    function drawWaves(dt) {
      const p = P.waves; if (!wv) resetWaves();
      const Mt = p.m1 + p.m2, mc = Math.pow(p.m1 * p.m2, 0.6) / Math.pow(Mt, 0.2);
      const Tc = 9; // animatsiya: 9 s inspiral
      wv.t += dt * p.spd;
      const tau = Math.max(Tc - wv.t, 0.0001);
      let sep, omega, amp;
      if (wv.t < Tc) {
        sep = 0.95 * Math.pow(tau / Tc, 0.25) + 0.05;
        omega = 2.2 * Math.pow(tau / Tc, -0.375) * Math.pow(30 / mc, 0.2);
        amp = 0.25 / sep;
      } else {
        sep = 0; omega = 30; amp = (0.25 / 0.05) * Math.exp(-(wv.t - Tc) * 6);
        if (wv.t > Tc + 2.5) resetWaves();
      }
      omega = Math.min(omega, 30);
      wv.phase += omega * dt * p.spd;
      // maydon (past aniqlikda)
      const w = 200, h = 150, d = img.data;
      const cxs = w / 2, cys = h / 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const dx = x - cxs, dy = (y - cys) * 1.25, r = Math.sqrt(dx * dx + dy * dy) + 0.001;
        const ph = Math.atan2(dy, dx);
        const ret = r * 0.09;
        const val = Math.cos(2 * ph - 2 * wv.phase + ret * 2.2) * Math.min(1, amp * 1.1) * (1 / (1 + r * 0.018)) * (wv.t < Tc ? 1 : Math.exp(-Math.max(0, ret - (wv.t - Tc) * 8) * 0));
        const v = Math.max(-1, Math.min(1, val * 4.5));
        const i = (y * w + x) * 4;
        d[i] = v > 0 ? 255 * v : 30 * -v; d[i + 1] = v > 0 ? 160 * v : 140 * -v; d[i + 2] = v > 0 ? 60 * v : 255 * -v; d[i + 3] = 235 * Math.sqrt(Math.abs(v));
      }
      octx.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.imageSmoothingEnabled = true;
      const gh = H * 0.72;
      ctx.drawImage(off, 0, 0, W, gh);
      // qora tuynuklar
      const cx = W / 2, cy = gh / 2, sc = Math.min(W, gh) * 0.22;
      const r1 = sc * sep * p.m2 / Mt, r2 = sc * sep * p.m1 / Mt;
      const a = wv.phase;
      const bh = (x, y, m) => {
        const rr = 4 + Math.sqrt(m) * 1.3;
        const g = ctx.createRadialGradient(x, y, rr * 0.7, x, y, rr * 2.6);
        g.addColorStop(0, 'rgba(255,200,130,.9)'); g.addColorStop(1, 'rgba(255,140,60,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rr * 2.6, 0, 6.283); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.fill();
      };
      if (wv.t < Tc) { bh(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * 0.8, p.m1); bh(cx - Math.cos(a) * r2, cy - Math.sin(a) * r2 * 0.8, p.m2); }
      else bh(cx, cy, Mt * 0.95);
      // to'lqin shakli
      const h0 = wv.t < Tc ? Math.cos(2 * wv.phase) * Math.min(1, amp * 2.2) : Math.cos(2 * wv.phase) * Math.min(1, amp * 2.2);
      wv.strain.push(h0); if (wv.strain.length > 400) wv.strain.shift();
      const top = gh + 8, hh = H - top - 8;
      ctx.fillStyle = 'rgba(4,6,14,.6)'; ctx.fillRect(0, gh, W, H - gh);
      ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.moveTo(0, top + hh / 2); ctx.lineTo(W, top + hh / 2); ctx.stroke();
      ctx.beginPath();
      wv.strain.forEach((s, i) => { const x = W - (wv.strain.length - i) * (W / 400); const y = top + hh / 2 - s * hh * 0.45; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.strokeStyle = '#7fd3ff'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.font = '12px JetBrains Mono, monospace'; ctx.fillStyle = 'rgba(220,228,245,.85)';
      ctx.fillText('h(t) — detektordagi signal (chirp)', 12, top + 14);
      const fmerge = 4400 / Mt; // ISCO chastotasi, taxminiy
      label('Chirp massasi: ' + mc.toFixed(1).replace('.', ',') + ' M☉ · birlashishdagi chastota ≈ ' + Math.round(fmerge) + ' Hz (taxminiy)', 14, 22);
    }

    /* ================= ORBITAL MEXANIKA ================= */
    let ob = null;
    function resetOrbit() {
      const p = P.orbit;
      ob = { x: -40, y: p.b, vx: p.v, vy: 0, trail: [], state: 'uchmoqda', t: 0, minR: 1e9, defl: null };
    }
    function drawOrbit(dt) {
      if (!ob) resetOrbit();
      const sc = Math.min(W, H) / 64; const cx = W / 2, cy = H * 0.46;
      // integratsiya (GM=1/2, r_s=1 birlikda: Paczyński–Wiita)
      const steps = 60;
      for (let k = 0; k < steps && ob.state === 'uchmoqda'; k++) {
        const h = 2.2 * dt * 60 / steps;
        const r = Math.hypot(ob.x, ob.y);
        const a = -0.5 / Math.pow(r - 1, 2);
        ob.vx += a * ob.x / r * h; ob.vy += a * ob.y / r * h;
        ob.x += ob.vx * h; ob.y += ob.vy * h;
        ob.minR = Math.min(ob.minR, r);
        if (r < 1.02) { ob.state = 'yutildi'; }
        if (r > 48 && ob.x * ob.vx + ob.y * ob.vy > 0) { ob.state = 'chiqib ketdi'; ob.defl = Math.atan2(ob.vy, ob.vx) * 180 / Math.PI; }
      }
      ob.trail.push([ob.x, ob.y]); if (ob.trail.length > 1200) ob.trail.shift();
      ob.t += dt;
      if (ob.state !== 'uchmoqda' && ob.t > 0) { ob.hold = (ob.hold || 0) + dt; if (ob.hold > 4) resetOrbit(); }
      ctx.clearRect(0, 0, W, H);
      // orbitalar
      const ring = (r, col, dash) => { ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, r * sc, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); };
      ring(1.5, 'rgba(255,211,138,.35)', [3, 4]);
      ring(3, 'rgba(127,211,255,.45)', [6, 5]);
      ring(14, 'rgba(157,140,255,.35)', [2, 6]);
      // qora tuynuk
      const g = ctx.createRadialGradient(cx, cy, sc * 0.9, cx, cy, sc * 4);
      g.addColorStop(0, 'rgba(255,190,110,.6)'); g.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, sc * 4, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx, cy, sc, 0, 6.283); ctx.fill();
      // Miller (ISCO yaqinida) va Endurance
      const tt = performance.now() / 1000;
      const mA = tt * 1.4, eA = tt * 0.08;
      ctx.fillStyle = '#5fd0c8'; ctx.beginPath(); ctx.arc(cx + Math.cos(mA) * 3.1 * sc, cy + Math.sin(mA) * 3.1 * sc, 4, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#c9c0ff'; ctx.beginPath(); ctx.arc(cx + Math.cos(eA) * 14 * sc, cy + Math.sin(eA) * 14 * sc, 3.5, 0, 6.283); ctx.fill();
      ctx.font = '11.5px Inter, sans-serif'; ctx.fillStyle = 'rgba(200,210,235,.75)';
      ctx.fillText('Miller (ISCO yaqinida)', cx + Math.cos(mA) * 3.1 * sc + 8, cy + Math.sin(mA) * 3.1 * sc);
      ctx.fillText('Endurance (xavfsiz orbita)', cx + Math.cos(eA) * 14 * sc + 8, cy + Math.sin(eA) * 14 * sc);
      // iz
      ctx.beginPath();
      ob.trail.forEach(([x, y], i) => { const sx = cx + x * sc, sy = cy - y * sc; i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); });
      ctx.strokeStyle = 'rgba(255,190,110,.85)'; ctx.lineWidth = 1.8; ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + ob.x * sc, cy - ob.y * sc, 4, 0, 6.283); ctx.fill();
      // holat
      ctx.fillStyle = 'rgba(4,6,14,.55)'; ctx.fillRect(10, 10, Math.min(W - 20, 330), 74);
      ctx.font = '13px Inter, sans-serif'; ctx.fillStyle = '#e8ecf6';
      ctx.fillText('Holat: ' + ob.state, 20, 31);
      ctx.fillText('Eng yaqin masofa: ' + (ob.minR < 1e8 ? ob.minR.toFixed(2).replace('.', ',') : '—') + ' rₛ', 20, 52);
      ctx.fillText('Og‘ish burchagi: ' + (ob.defl != null ? Math.abs(ob.defl).toFixed(0) + '°' : ob.state === 'yutildi' ? '—' : '…'), 20, 73);
      ctx.font = '11px JetBrains Mono, monospace'; ctx.fillStyle = 'rgba(255,211,138,.7)';
      ctx.fillText('— — foton sferasi 1,5 rₛ   — ISCO 3 rₛ', 14, H - 14 - 64);
    }

    function label(t, x, y) {
      ctx.font = '12.5px Inter, sans-serif';
      const w = ctx.measureText(t).width;
      if (topic === 'orbit' || topic === 'singularity') return;
      ctx.fillStyle = 'rgba(4,6,14,.5)'; ctx.fillRect(x - 6, y - 15, Math.min(w + 12, W - 16), 22);
      ctx.fillStyle = 'rgba(220,228,245,.9)'; ctx.fillText(t, x, y);
    }

    /* ---------------- tsikl ---------------- */
    let vis = false, last = performance.now(), T = 0;
    IS.watchVisible(stage, (v) => (vis = v));
    new ResizeObserver(resize).observe(stage);
    resize();
    setTopic('wormhole');
    function loop(now) {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!vis || document.hidden) return;
      T += dt;
      switch (topic) {
        case 'wormhole': if (WH.ready) WH.frame(now); break;
        case 'curvature': drawCurvature(T); break;
        case 'tesseract': drawTesseract(dt); break;
        case 'singularity': drawSingularity(dt); break;
        case 'waves': drawWaves(dt); break;
        case 'orbit': drawOrbit(dt); break;
      }
    }
    requestAnimationFrame(loop);
  });
})();
