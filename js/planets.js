/* Sayyoralar: protsedural 3D modellar (Three.js) + ma'lumot kartochkalari */
(function () {
  'use strict';
  const IS = window.IS;

  const VERT = /* glsl */ `
varying vec3 vObj; varying vec3 vN; varying vec3 vView;
void main(){
  vObj = normalize(position);
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position,1.);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
  const FRAG = /* glsl */ `
precision highp float;
uniform float uType, uTime;
uniform vec3 uLight, uLightCol;
varying vec3 vObj; varying vec3 vN; varying vec3 vView;
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float vn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*vn(p); p=p*2.02+vec3(3.1,1.7,5.3); a*=.5; } return s; }
float ridge(vec3 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ float n=1.-abs(vn(p)*2.-1.); s+=a*n*n; p*=2.1; a*=.5; } return s; }

void main(){
  vec3 p = vObj;
  vec3 N = normalize(vN);
  float diff = max(dot(N, uLight), 0.);
  float term = smoothstep(-.15, .25, dot(N, uLight));
  vec3 H = normalize(uLight + vView);
  vec3 col; float spec = 0.; float cloud = 0.; vec3 cloudCol = vec3(1.);
  if (uType < .5) {               // YER
    float h = fbm(p*2.1 + 1.3);
    float land = smoothstep(.505, .52, h);
    vec3 ocean = mix(vec3(.01,.06,.18), vec3(.03,.18,.38), smoothstep(.35,.5,h));
    vec3 ground = mix(vec3(.16,.30,.10), vec3(.45,.36,.20), smoothstep(.55,.68,h));
    ground = mix(ground, vec3(.55,.48,.36), smoothstep(.6,.75,fbm(p*6.)) * .6); // chang/cho'l
    col = mix(ocean, ground, land);
    col = mix(col, vec3(.92,.95,1.), smoothstep(.78,.88,abs(p.y)+fbm(p*5.)*.12));
    spec = (1.-land) * pow(max(dot(N,H),0.), 60.) * .8;
    float c = fbm(p*3. + vec3(uTime*.02,0.,uTime*.01));
    cloud = smoothstep(.5,.72,c) * .85;
    cloudCol = mix(vec3(1.), vec3(.85,.75,.6), .25); // changli bulutlar
  } else if (uType < 1.5) {       // MILLER
    float n = fbm(p*3.);
    vec3 dir = normalize(vec3(.8,.2,.55));
    float ph = dot(p, dir)*9. + n*1.4 - uTime*.35;
    float wave = pow(max(sin(ph),0.), 14.);
    col = mix(vec3(.04,.16,.20), vec3(.10,.30,.32), n);
    col += wave * vec3(.55,.7,.72);
    col = mix(col, vec3(.6,.66,.66), smoothstep(.6,.8,fbm(p*4.+uTime*.01))*.55);
    spec = pow(max(dot(N,H),0.), 40.) * .9;
  } else if (uType < 2.5) {       // MANN
    float r = ridge(p*3.);
    float n = fbm(p*5.);
    col = mix(vec3(.62,.72,.82), vec3(.95,.97,1.), n);
    col = mix(col, vec3(.35,.48,.62), smoothstep(.55,.85,r)*.6);
    spec = pow(max(dot(N,H),0.), 30.) * .35;
    float c = fbm(p*2.4 + 7.);
    cloud = smoothstep(.55,.75,c) * .7;
    cloudCol = vec3(.85,.93,1.);
  } else {                        // EDMUNDS
    float n = fbm(p*2.6);
    float r = ridge(p*4.5);
    col = mix(vec3(.42,.24,.12), vec3(.78,.56,.34), n);
    col = mix(col, vec3(.26,.16,.10), smoothstep(.45,.8,r)*.7);
    col = mix(col, vec3(.86,.72,.52), smoothstep(.62,.72,fbm(p*9.))*.4);
    float c = fbm(p*2.+vec3(uTime*.015));
    cloud = smoothstep(.62,.8,c)*.35;
    cloudCol = vec3(.95,.88,.78);
  }
  vec3 lit = col * (diff*uLightCol*1.15 + vec3(.025,.03,.05));
  lit += spec * uLightCol * term;
  lit = mix(lit, cloudCol * (diff*uLightCol + .03), cloud);
  // atmosfera chekkasi
  float fr = pow(1. - max(dot(N, vView), 0.), 3.);
  vec3 atm = uType < .5 ? vec3(.35,.6,1.) : uType < 1.5 ? vec3(.45,.75,.75) : uType < 2.5 ? vec3(.7,.85,1.) : vec3(1.,.7,.45);
  lit += atm * fr * (term*.9 + .05);
  gl_FragColor = vec4(lit, 1.);
}`;
  const ATM_FRAG = /* glsl */ `
uniform vec3 uCol, uLight; varying vec3 vN; varying vec3 vView; varying vec3 vObj;
void main(){
  float fr = pow(1. - abs(dot(normalize(vN), vView)), 2.5);
  float l = smoothstep(-.3, .6, dot(normalize(vN), uLight));
  gl_FragColor = vec4(uCol * fr * (l + .05) * 1.4, fr);
}`;

  function bgTexture(THREE, kind) {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const g = c.getContext('2d');
    const cx = 256, cy = 256;
    if (kind === 'sun') {
      const rg = g.createRadialGradient(cx, cy, 0, cx, cy, 256);
      rg.addColorStop(0, 'rgba(255,250,235,1)'); rg.addColorStop(.06, 'rgba(255,235,190,.9)');
      rg.addColorStop(.2, 'rgba(255,190,120,.25)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 512, 512);
    } else {
      const rg = g.createRadialGradient(cx, cy, 30, cx, cy, 256);
      rg.addColorStop(0, 'rgba(255,190,110,.0)'); rg.addColorStop(.25, 'rgba(255,190,110,.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 512, 512);
      g.save(); g.translate(cx, cy); g.scale(1, .22);
      const dg = g.createRadialGradient(0, 0, 40, 0, 0, 230);
      dg.addColorStop(0, 'rgba(255,240,210,1)'); dg.addColorStop(.4, 'rgba(255,170,80,.9)'); dg.addColorStop(1, 'rgba(255,120,40,0)');
      g.fillStyle = dg; g.beginPath(); g.arc(0, 0, 230, 0, 6.283); g.fill(); g.restore();
      g.strokeStyle = 'rgba(255,220,170,.95)'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, 62, 0, 6.283); g.stroke();
      g.fillStyle = '#000'; g.beginPath(); g.arc(cx, cy, 56, 0, 6.283); g.fill();
      g.save(); g.translate(cx, cy); g.scale(1, .22); g.beginPath(); g.rect(-230, 0, 460, 200); g.clip();
      g.restore();
      g.fillStyle = 'rgba(255,200,130,.9)'; g.fillRect(cx - 200, cy - 3, 400, 6);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  async function init() {
    const tabs = document.getElementById('planetTabs');
    const info = document.getElementById('planetInfo');
    const nameEl = document.getElementById('planetName');
    const P = IS.PLANETS;
    const TAG = { film: '<span class="tag film">Film</span>', sci: '<span class="tag sci">Ilmiy</span>', unk: '<span class="tag unk">Noma’lum</span>' };

    tabs.innerHTML = P.map((p, i) => `<button class="ptab${i ? '' : ' active'}" data-i="${i}" role="tab"><i style="background:${p.swatch}"></i>${p.name}</button>`).join('');
    // jadval
    document.getElementById('planetTable').innerHTML =
      `<thead><tr><th>Parametr</th>${P.map((p) => `<th>${p.name}</th>`).join('')}</tr></thead><tbody>` +
      IS.PLANET_ROWS.map((r, ri) => `<tr><td>${r}</td>${P.map((p) => `<td>${p.table[ri]}</td>`).join('')}</tr>`).join('') + '</tbody>';

    let cur = 0;
    function showInfo(i) {
      const p = P[i];
      info.innerHTML = `<h3>${p.name}</h3><p class="sub">${p.desc}</p>
        <dl>${p.params.map((x) => `<div class="param"><dt>${x[0]}</dt><dd>${x[1]} ${TAG[x[2]]}</dd></div>`).join('')}</dl>
        <div class="habit"><div style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--muted)"><span>Yashashga yaroqlilik (muallif bahosi)</span><b style="color:#fff">${p.habit}%</b></div>
        <div class="habit-bar"><i style="width:0"></i></div><p style="font-size:13px;color:var(--muted);margin-top:6px">${p.habitNote}</p></div>`;
      requestAnimationFrame(() => requestAnimationFrame(() => (info.querySelector('.habit-bar i').style.width = p.habit + '%')));
      nameEl.innerHTML = `${p.name}<small>${p.sub}</small>`;
    }
    showInfo(0);

    let THREE;
    try { THREE = await import('three'); } catch (e) { console.error(e); bindTabs(null); return; }
    const canvas = document.getElementById('planetCanvas');
    const stage = canvas.parentElement;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { bindTabs(null); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    const lightDir = new THREE.Vector3(1, 0.35, 0.65).normalize();
    const U = { uType: { value: 0 }, uTime: { value: 0 }, uLight: { value: lightDir.clone() }, uLightCol: { value: new THREE.Color(1, 0.97, 0.92) } };
    const group = new THREE.Group();
    group.rotation.z = 0.41; // o'q og'ishi
    const planet = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: U }));
    group.add(planet);
    scene.add(group);
    const AU = { uCol: { value: new THREE.Color(0.35, 0.6, 1) }, uLight: U.uLight };
    const atm = new THREE.Mesh(new THREE.SphereGeometry(1.09, 96, 64), new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: ATM_FRAG, uniforms: AU, side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    scene.add(atm);
    const texSun = bgTexture(THREE, 'sun'), texBH = bgTexture(THREE, 'bh');
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: texSun, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    bg.position.set(2.4, 1.5, -6); bg.scale.setScalar(3.2);
    scene.add(bg);

    const cfg = [
      { col: [0.35, 0.6, 1], light: [1, 0.97, 0.92], bg: 'sun', s: 3.0 },
      { col: [0.45, 0.8, 0.8], light: [1, 0.8, 0.55], bg: 'bh', s: 6.5 },
      { col: [0.65, 0.82, 1], light: [0.95, 0.88, 0.78], bg: 'bh', s: 4.0 },
      { col: [1, 0.68, 0.42], light: [1, 0.9, 0.75], bg: 'bh', s: 2.6 }
    ];
    function setPlanet(i) {
      const c = cfg[i];
      U.uType.value = i;
      AU.uCol.value.setRGB(...c.col);
      U.uLightCol.value.setRGB(...c.light);
      bg.material.map = c.bg === 'sun' ? texSun : texBH; bg.material.needsUpdate = true;
      bg.scale.set(c.s, c.s, 1);
      pop = 0;
    }
    function bindTabs(fn) {
      tabs.addEventListener('click', (e) => {
        const b = e.target.closest('.ptab'); if (!b) return;
        cur = +b.dataset.i;
        tabs.querySelectorAll('.ptab').forEach((x) => x.classList.toggle('active', x === b));
        showInfo(cur);
        fn && fn(cur);
      });
    }
    bindTabs(setPlanet);

    function resize() {
      const r = stage.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(stage); resize();

    // aylantirish
    let rotY = 0, rotX = 0, vY = 0.12, drag = null;
    stage.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY };
      rotY += dx * 0.008; rotX = Math.max(-0.8, Math.min(0.8, rotX + dy * 0.006)); vY = dx * 0.4;
    });
    stage.addEventListener('pointerup', () => { drag = null; });
    stage.addEventListener('pointercancel', () => { drag = null; });

    let vis = false, pop = 1, last = performance.now(), t = 0;
    IS.watchVisible(stage, (v) => (vis = v));
    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!vis || document.hidden) return;
      t += dt;
      if (!drag) { vY += (0.12 - vY) * 0.02; rotY += vY * dt; }
      planet.rotation.y = rotY;
      group.rotation.x = rotX;
      pop = Math.min(1, pop + dt * 1.8);
      const e = 1 - Math.pow(1 - pop, 3);
      group.scale.setScalar(0.85 + 0.15 * e); atm.scale.setScalar(0.85 + 0.15 * e);
      U.uTime.value = t;
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
