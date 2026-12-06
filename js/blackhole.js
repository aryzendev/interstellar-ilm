/* 3D qora tuynuk: GPU'da nur kuzatish (ray tracing) — Shvartsshild geodezik + spin uchun taxminiy tuzatish */
(function () {
  'use strict';
  const IS = window.IS;

  const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uCamF, uCamR, uCamU;
uniform float uSpin, uBright, uDop, uRin, uRout, uHor, uTpk;
varying vec2 vUv;

float hash31(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float vnoise(vec3 x){
  vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x), mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x), mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y), f.z);
}
float fbm(vec3 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }

vec3 blackbody(float T){
  T = clamp(T, 1000., 40000.) / 100.;
  float r = T <= 66. ? 1. : clamp(1.292936 * pow(T-60., -0.1332047), 0., 1.);
  float g = T <= 66. ? clamp(0.3900816*log(T) - 0.6318414, 0., 1.) : clamp(1.1298909 * pow(T-60., -0.0755148), 0., 1.);
  float b = T >= 66. ? 1. : (T <= 19. ? 0. : clamp(0.5432068*log(T-10.) - 1.1962541, 0., 1.));
  return vec3(r,g,b);
}

vec3 sky(vec3 d){
  vec3 col = vec3(0.);
  // Somon yo'li uslubidagi xira tasma
  vec3 bn = normalize(vec3(0.25, 0.92, 0.3));
  float band = exp(-pow(dot(d, bn)*3.2, 2.));
  float neb = fbm(d*3.5);
  col += band * (0.04 + 0.10*neb*neb) * vec3(0.75, 0.72, 1.0);
  col += exp(-pow(dot(d, normalize(vec3(-.6,.2,.75)))*1.5-1.2,2.)) * 0.015 * vec3(0.6,0.3,0.8) * neb;
  // yulduzlar
  for (int L=0; L<2; L++){
    float sc = L==0 ? 60. : 150.;
    vec3 p = d*sc; vec3 id = floor(p); vec3 f = fract(p) - .5;
    float h = hash31(id);
    float th = L==0 ? 0.965 : 0.93;
    if (h > th){
      vec3 off = vec3(hash31(id+1.3), hash31(id+2.7), hash31(id+5.1)) - .5;
      float dd = length(f - off*.6);
      float m = (h-th)/(1.-th);
      float s = smoothstep(.10 + .06*m, 0., dd) * (L==0 ? 2.2 : .9) * (0.35 + m);
      vec3 tint = mix(vec3(1., .8, .62), vec3(.7, .82, 1.), hash31(id+9.1));
      col += s * tint;
    }
  }
  return col;
}

vec4 diskSample(vec3 q, vec3 vdir){
  float r = length(q.xz);
  if (r < uRin*0.98 || r > uRout) return vec4(0.);
  float phi = atan(q.z, q.x);
  float om = 0.7071 / (pow(r, 1.5) + uSpin*0.35);       // Kepler burchak tezligi (r_s birligida)
  // ikki fazali oqim — differensial aylanish cheksiz "o'ralib" ketmasligi uchun
  float P = 24.;
  float t1 = fract(uTime/P), t2 = fract(uTime/P + .5);
  float w = abs(2.*t1 - 1.);
  float ph1 = phi + om * t1 * P * 1.6;
  float ph2 = phi + om * t2 * P * 1.6;
  float n1 = fbm(vec3(r*7., cos(ph1)*2.2, sin(ph1)*2.2));
  float n2 = fbm(vec3(r*7., cos(ph2)*2.2 + 7.3, sin(ph2)*2.2));
  float n = mix(n1, n2, w);
  float rings = .55 + .45*sin(r*34. + n*7.);
  float dens = smoothstep(.22, .75, n) * (.45 + .55*rings);
  dens *= smoothstep(uRin*0.98, uRin*1.12, r) * smoothstep(uRout, uRout*.55, r);

  // Doppler + gravitatsion qizil siljish
  float beta = clamp(sqrt(0.5 / r), 0., 0.92);
  float gam = 1. / sqrt(1. - beta*beta);
  vec3 vel = normalize(vec3(-q.z, 0., q.x));
  float g = 1. / (gam * (1. + beta * dot(vel, vdir)));
  g *= sqrt(max(1. - 1./max(r, uHor*1.02), 0.04));
  float ge = mix(1., g, uDop);

  float tprof = pow(uRin / r, .75);
  vec3 c = blackbody(uTpk * tprof * ge);
  float I = pow(uRin / r, 2.1) * pow(ge, 4.) * uBright * 3.2;
  float a = clamp(dens * 1.25, 0., 1.);
  return vec4(c * I * (0.35 + dens), a);
}

void main(){
  vec2 uv = (vUv - .5) * vec2(uRes.x/uRes.y, 1.) * 2.;
  vec3 rd = normalize(uCamF * 1.7 + uCamR * uv.x + uCamU * uv.y);
  vec3 p = uCamPos;
  vec3 v = rd;
  vec3 hv = cross(p, v);
  float h2 = dot(hv, hv);
  vec3 col = vec3(0.);
  float alpha = 0.;
  bool escaped = false;
  vec3 J = vec3(0., 1., 0.);
  for (int i = 0; i < 320; i++){
    float r = length(p);
    if (r < uHor) break;
    if (r > 70. && dot(p, v) > 0.) { escaped = true; break; }
    float dt = clamp(0.18 * (r - uHor*0.9), 0.012, 2.0);
    // nur geodeziki: a = -3/2 h^2 r^ / r^5   (r_s = 1)
    vec3 n = p / r;
    vec3 acc = -1.5 * h2 * p / pow(r, 5.);
    // spin: gravitomagnit "sudralish" — taxminiy vizual model
    vec3 B = (3. * n * dot(n, J) - J) / (r*r*r);
    acc += uSpin * 0.5 * cross(v, B);
    vec3 pPrev = p;
    v += acc * dt * .5;
    p += v * dt;
    r = length(p); n = p / r;
    acc = -1.5 * h2 * p / pow(r, 5.);
    B = (3. * n * dot(n, J) - J) / (r*r*r);
    acc += uSpin * 0.5 * cross(v, B);
    v += acc * dt * .5;
    if (pPrev.y * p.y < 0.){
      float t = pPrev.y / (pPrev.y - p.y);
      vec3 q = mix(pPrev, p, t);
      vec4 d = diskSample(q, normalize(v));
      col += (1. - alpha) * d.a * d.rgb;
      alpha += (1. - alpha) * d.a;
      if (alpha > .985) break;
    }
  }
  if (escaped) col += (1. - alpha) * sky(normalize(v));
  gl_FragColor = vec4(col, 1.);
}`;

  const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

  function iscoM(a) { // ISCO (prograd) M birligida, Bardeen–Press–Teukolsky
    const z1 = 1 + Math.cbrt(1 - a * a) * (Math.cbrt(1 + a) + Math.cbrt(1 - a));
    const z2 = Math.sqrt(3 * a * a + z1 * z1);
    return 3 + z2 - Math.sqrt((3 - z1) * (3 + z1 + 2 * z2));
  }
  IS.iscoM = iscoM;

  async function init() {
    const canvas = document.getElementById('bhCanvas');
    const stage = document.getElementById('bhStage');
    let THREE, EffectComposer, RenderPass, UnrealBloomPass, OutputPass;
    try {
      THREE = await import('three');
      ({ EffectComposer } = await import('three/addons/postprocessing/EffectComposer.js'));
      ({ RenderPass } = await import('three/addons/postprocessing/RenderPass.js'));
      ({ UnrealBloomPass } = await import('three/addons/postprocessing/UnrealBloomPass.js'));
      ({ OutputPass } = await import('three/addons/postprocessing/OutputPass.js'));
    } catch (e) {
      console.error(e);
      const fb = document.getElementById('bhFallback');
      fb.hidden = false; fb.textContent = 'Three.js yuklanmadi — internet aloqasini tekshiring.';
      return;
    }
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    } catch (e) { document.getElementById('bhFallback').hidden = false; return; }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const U = {
      uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() }, uCamF: { value: new THREE.Vector3() },
      uCamR: { value: new THREE.Vector3() }, uCamU: { value: new THREE.Vector3() },
      uSpin: { value: 0.9 }, uBright: { value: 1.2 }, uDop: { value: 0.35 },
      uRin: { value: 1.5 }, uRout: { value: 12 }, uHor: { value: 1 }, uTpk: { value: 5200 }
    };
    const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: U, depthTest: false, depthWrite: false });
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, cam));
    const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.85, 0.55, 0.62);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    const $ = (id) => document.getElementById(id);
    const s = { mass: $('sMass'), spin: $('sSpin'), incl: $('sIncl'), dist: $('sDist'), bright: $('sBright'), dop: $('sDop'), q: $('sQuality') };
    let quality = +s.q.value;
    let az = 0.6, autoRot = true;

    function resize() {
      const r = stage.getBoundingClientRect();
      const pr = Math.min(devicePixelRatio || 1, 1.5) * quality;
      renderer.setPixelRatio(pr);
      renderer.setSize(r.width, r.height, false);
      composer.setPixelRatio(pr);
      composer.setSize(r.width, r.height);
      U.uRes.value.set(r.width, r.height);
    }
    new ResizeObserver(resize).observe(stage);
    resize();

    function updateInfo() {
      const M = Math.pow(10, +s.mass.value);
      const a = +s.spin.value;
      const incl = +s.incl.value;
      const dist = +s.dist.value;
      U.uSpin.value = a;
      U.uBright.value = +s.bright.value;
      U.uDop.value = +s.dop.value;
      const rIscoM = iscoM(a);
      U.uRin.value = Math.max(rIscoM / 2, 0.9);
      U.uHor.value = (1 + Math.sqrt(1 - a * a)) / 2;
      U.uTpk.value = 5600 * Math.pow(1e8 / M, 0.06);

      $('oMass').textContent = '10' + IS.sup(Math.round(+s.mass.value * 10) / 10).replace('.', '·') + ' M☉';
      $('oMass').textContent = M >= 1e9 ? (M / 1e9).toFixed(2).replace('.', ',') + ' mlrd M☉' : (M / 1e6).toFixed(M < 1e7 ? 1 : 0).replace('.', ',') + ' mln M☉';
      $('oSpin').textContent = a.toFixed(3).replace('.', ',');
      $('oIncl').textContent = incl.toFixed(0) + '° (diskdan ' + (90 - incl).toFixed(0) + '°)';
      $('oDist').textContent = dist.toFixed(1).replace('.', ',') + ' rₛ';
      $('oBright').textContent = (+s.bright.value).toFixed(2).replace('.', ',');
      $('oDop').textContent = Math.round(+s.dop.value * 100) + '%';

      const G = 6.674e-11, c = 2.998e8, Ms = 1.989e30, AU = 1.496e11;
      const Mk = M * Ms;
      const rs = 2 * G * Mk / (c * c);
      const tg = G * Mk / (c * c * c); // GM/c^3 (s)
      const Tisco = 2 * Math.PI * (Math.pow(rIscoM, 1.5) + a) * tg;
      const tidal = 2 * G * Mk * 2 / Math.pow(rs, 3) / 9.81; // 2 m tana, gorizontda (Nyuton baho)
      const Tdisk = 1.0e5 * Math.pow(M / 1e8, -0.25); // ~10% Eddington, taxminiy
      const rows = [
        ['Shvartsshild radiusi rₛ', rs > 0.05 * AU ? IS.fmt(rs / AU, 2) + ' AB' : IS.fmt(rs / 1000, 0) + ' km'],
        ['Gorizont r₊ (Kerr)', (U.uHor.value).toFixed(3).replace('.', ',') + ' rₛ'],
        ['ISCO radiusi', (rIscoM / 2).toFixed(3).replace('.', ',') + ' rₛ'],
        ['ISCO aylanish davri', fmtTime(Tisco)],
        ['Gorizontdagi to‘lqin kuchi*', IS.fmt(tidal, 3) + ' g'],
        ['Disk harorati*', '~' + IS.fmt(Math.round(Tdisk / 1000) * 1000, 0) + ' K'],
        ['Kuzatuvchi masofasi', IS.fmt(dist * rs / AU, 2) + ' AB']
      ];
      $('bhInfo').innerHTML = rows.map((r) => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('') +
        '<dt style="grid-column:1/-1;font-size:11.5px;margin-top:4px">* taxminiy: 2 m tana uchun Nyuton bahosi; disk — Eddington chegarasining ~10% da. Filmdagi Gargantua diski ataylab “sovuq”, quyoshga o‘xshash ko‘rsatilgan.</dt>';
    }
    function fmtTime(t) {
      if (t < 120) return t.toFixed(1).replace('.', ',') + ' s';
      if (t < 7200) return (t / 60).toFixed(1).replace('.', ',') + ' daq';
      if (t < 172800) return (t / 3600).toFixed(2).replace('.', ',') + ' soat';
      return (t / 86400).toFixed(1).replace('.', ',') + ' kun';
    }
    Object.values(s).forEach((el) => el.addEventListener('input', updateInfo));
    s.q.addEventListener('change', () => { quality = +s.q.value; resize(); });
    $('cRotate').addEventListener('change', (e) => (autoRot = e.target.checked));
    $('cBloom').addEventListener('change', (e) => (bloom.enabled = e.target.checked));
    document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
      const P = {
        film: { spin: 0.999, incl: 86, dist: 15, dop: 0, bright: 1.3 },
        top: { spin: 0.9, incl: 12, dist: 20, dop: 0.35, bright: 1.2 },
        real: { spin: 0.95, incl: 78, dist: 16, dop: 1, bright: 1.1 }
      }[b.dataset.preset];
      for (const k in P) { s[k].value = P[k]; IS.sliderFill(s[k]); }
      updateInfo();
    }));
    updateInfo();

    /* sichqoncha / sensor boshqaruvi */
    const ptrs = new Map();
    let pinch0 = 0, dist0 = 0;
    stage.addEventListener('pointerdown', (e) => { stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = +s.dist.value; } });
    stage.addEventListener('pointermove', (e) => {
      if (!ptrs.has(e.pointerId)) return;
      const prev = ptrs.get(e.pointerId);
      const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 1) {
        az -= dx * 0.006;
        s.incl.value = Math.min(89, Math.max(0, +s.incl.value + dy * 0.25));
        IS.sliderFill(s.incl); updateInfo();
      } else if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        s.dist.value = Math.min(40, Math.max(4, dist0 * pinch0 / Math.max(d, 1)));
        IS.sliderFill(s.dist); updateInfo();
      }
    });
    const up = (e) => ptrs.delete(e.pointerId);
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      s.dist.value = Math.min(40, Math.max(4, +s.dist.value * (1 + e.deltaY * 0.0012)));
      IS.sliderFill(s.dist); updateInfo();
    }, { passive: false });

    let visible = false;
    IS.watchVisible(stage, (v) => (visible = v));
    let last = performance.now(), t = 0, fpsAcc = 0, fpsN = 0, downgraded = false;
    const fpsEl = $('bhFps');
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      t += dt;
      if (autoRot && !ptrs.size) az += dt * 0.05;
      const incl = (+s.incl.value * Math.PI) / 180;
      const d = +s.dist.value;
      const pos = new THREE.Vector3(d * Math.sin(incl) * Math.cos(az), d * Math.cos(incl), d * Math.sin(incl) * Math.sin(az));
      const f = pos.clone().multiplyScalar(-1).normalize();
      const worldUp = new THREE.Vector3(0, 1, 0);
      let r = new THREE.Vector3().crossVectors(f, worldUp);
      if (r.lengthSq() < 1e-6) r.set(1, 0, 0);
      r.normalize();
      const u = new THREE.Vector3().crossVectors(r, f).normalize();
      U.uCamPos.value.copy(pos); U.uCamF.value.copy(f); U.uCamR.value.copy(r); U.uCamU.value.copy(u);
      U.uTime.value = t;
      composer.render();
      // FPS va avtomatik sifat pasaytirish
      fpsAcc += dt; fpsN++;
      if (fpsAcc > 1) {
        const fps = fpsN / fpsAcc;
        fpsEl.textContent = Math.round(fps) + ' FPS';
        if (fps < 24 && !downgraded && quality > 0.5) { downgraded = true; quality = 0.5; s.q.value = '0.5'; resize(); }
        fpsAcc = 0; fpsN = 0;
      }
    }
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
