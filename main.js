/* ============================================================
   Amara Vale portfolio. Edit the DATA section to change content.
   ============================================================ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

/* ---------- DATA ---------- */
const P = {
  mic: '1507676385008-e7fb562d11f8', blur: '1529229504105-4ea795dcbf59', red: '1541904845547-0eaf866de232',
  battle: '1551186839-9e4a19b27812', silo: '1579539760267-b2e78d9d735e', sing: '1608319917470-9d9179430f8d',
  group: '1651329660382-5d5220c25367', crew: '1729166240683-d571ede41f8b', crowd: '1670028514318-0ac718c0590d',
  dark: '1729553199933-c897fea4f41f', fest: '1577648875929-894904f7b051', brk: '1508700929628-666bc8bd84ea',
  men: '1621976360623-004223992275', women: '1604954055722-7f80571fbfc3', spot: '1681149341674-45fd772fd463'
};

const EVENTS = [
  ['2026', 'Summer Sounds main stage', 'Headline set with live band and six dancers', 'Music', P.fest],
  ['2025', 'Gravity & Gold EP', 'Five tracks, lead single shot as a one-take dance film', 'Music', P.sing],
  ['2025', 'National TV dance final', 'Choreographed three routines for the season final', 'Dance', P.red],
  ['2024', 'Regional crew champions', 'Led Pulse Collective to first place', 'Crew', P.crew],
  ['2023', 'International company tour', 'Principal dancer, 9 countries, 40 shows', 'Dance', P.blur],
  ['2022', 'First Light EP', 'Debut release, self-written and self-choreographed', 'Music', P.mic],
  ['2019', 'Pulse Collective founded', 'Started the crew with five dancers from one studio', 'Crew', P.group],
  ['2016', 'BFA Dance Performance', 'Contemporary and African dance, minor in voice', 'Dance', P.silo]
];

/* yt: put a YouTube video id here (the part after watch?v=) to play it in the site */
const REEL = [
  ['Showreel 2026', 'Dance & vocals', '2:45', P.red, ''],
  ['Gravity', 'Official music video', '3:58', P.sing, ''],
  ['Championship set', 'Pulse Collective', '4:12', P.crew, ''],
  ['Live at Summer Sounds', 'Festival performance', '6:30', P.crowd, ''],
  ['Battle night', 'Freestyle round', '2:10', P.battle, ''],
  ['Studio session', 'First Light, acoustic', '3:20', P.mic, '']
];

const RELEASES = [
  { t: 'Gravity & Gold', meta: 'EP · 2025 · 5 tracks', img: P.silo,
    tracks: [['Gravity', '3:58'], ['Gold Dust', '3:21'], ['Lagos Nights', '4:05'], ['Weightless', '3:40'], ['Hold the Floor', '3:12']] },
  { t: 'First Light', meta: 'EP · 2022 · 4 tracks', img: P.mic,
    tracks: [['First Light', '3:30'], ['Ankara', '3:02'], ['Slow Burn', '4:11'], ['Home Stage', '3:47']] },
  { t: 'Move Like Water', meta: 'Single · 2021', img: P.blur,
    tracks: [['Move Like Water', '3:26'], ['Move Like Water (Live)', '4:02']] }
];

const CITIES = [
  ['Lagos', 'Nigeria', 6.52, 3.38, '2026 · Home'],
  ['London', 'UK', 51.51, -0.13, '2025 · EP launch'],
  ['Paris', 'France', 48.86, 2.35, '2023 · Tour'],
  ['Berlin', 'Germany', 52.52, 13.40, '2023 · Tour'],
  ['Nairobi', 'Kenya', -1.29, 36.82, '2024 · Showcase'],
  ['New York', 'USA', 40.71, -74.01, '2024 · Lab'],
  ['Accra', 'Ghana', 5.60, -0.19, '2022 · Festival'],
  ['Toronto', 'Canada', 43.65, -79.38, '2023 · Tour'],
  ['Lisbon', 'Portugal', 38.72, -9.14, '2023 · Tour'],
  ['Johannesburg', 'South Africa', -26.20, 28.05, '2025 · Battle'],
  ['Tokyo', 'Japan', 35.68, 139.69, '2025 · Convention'],
  ['Amsterdam', 'Netherlands', 52.37, 4.90, '2021 · Festival']
];

const CREW = [['Amara Vale', 'Co-founder · Lead'], ['Jordan Kai', 'Co-founder · Hip-hop'], ['Nia Okoro', 'Afro-fusion'],
  ['Sam Rivera', 'Popping'], ['Lena Moss', 'Contemporary'], ['Theo Banks', 'Breaking']];

const GALLERY = [
  [[P.red, 'Rehearsal'], [P.fest, 'Summer Sounds'], [P.women, 'Crew day']],
  [[P.sing, 'Gravity video'], [P.brk, 'Floor work'], [P.spot, 'Soundcheck'], [P.silo, 'Solo']],
  [[P.battle, 'Battle night'], [P.group, 'Company tour'], [P.dark, 'London']]
];

/* ---------- RENDER CONTENT ---------- */
$('#rows').innerHTML = EVENTS.map(([y, t, d, k, p]) =>
  `<li class="row" data-img="${p}"><span class="yr">${y}</span><div><h3>${t}</h3><p>${d}</p></div><span class="kind">${k}</span></li>`).join('');

$('#reelTrack').innerHTML = REEL.map(([t, s, l, p, yt], i) =>
  `<button class="clip" data-i="${i}" data-hover data-label="Play"><img src="${img(p, 1100)}" alt="${t}" loading="lazy">
   <span class="n">${String(i + 1).padStart(2, '0')}</span>
   <span class="meta"><span><h3>${t}</h3><small>${s}</small></span><span class="len">${l}</span></span></button>`).join('');

function showRelease(i) {
  const r = RELEASES[i];
  $('#albumTitle').textContent = r.t;
  $('#albumMeta').textContent = r.meta;
  $('#sleeveImg').src = img(r.img, 900);
  $('#tracks').innerHTML = r.tracks.map(([n, d], k) =>
    `<li><span class="i">${k + 1}</span><span>${n}</span><span class="eq"><i></i><i></i><i></i><i></i></span><span class="t">${d}</span></li>`).join('');
  $$('.releases button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
$('#releases').innerHTML = RELEASES.map((r, i) =>
  `<button data-r="${i}" data-hover aria-pressed="false"><img src="${img(r.img, 120)}" alt="">${r.t}</button>`).join('');
showRelease(0);
$$('.releases button').forEach(b => b.addEventListener('click', () => {
  const rec = $('#record'); rec.classList.remove('out'); void rec.offsetWidth;
  showRelease(+b.dataset.r); rec.classList.add('out'); setTimeout(() => rec.classList.remove('out'), 2200);
}));
$('#record').addEventListener('click', () => $('#record').classList.toggle('out'));

$('#cities').innerHTML = CITIES.map(([c, k, , , n], i) =>
  `<li><button data-c="${i}"><span>${c}</span><small>${n.split(' · ')[0]}</small></button></li>`).join('');

$('#members').innerHTML = CREW.map(([n, r], i) => `<div class="mem${i ? '' : ' lead'}"><b>${n}</b><span>${r}</span></div>`).join('');

$$('.gcol').forEach((col, c) => col.innerHTML = GALLERY[c].map(([p, cap]) =>
  `<figure><img src="${img(p, 700)}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join(''));

/* ---------- MENU ---------- */
const burger = $('#burger'), menu = $('#menu');
const setMenu = open => {
  burger.setAttribute('aria-expanded', open); menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', !open);
  $('#nav').classList.toggle('menu-open', open);
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ---------- LIGHTBOX ---------- */
const lb = $('#lb'), lbBox = $('#lbBox');
let lenis = null;
function openClip(i) {
  const [t, , , p, yt] = REEL[i];
  lbBox.innerHTML = yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}?autoplay=1&rel=0" title="${t}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
    : `<img src="${img(p, 1400)}" alt=""><p>“${t}” plays here.<br>Add the YouTube link in main.js to go live.</p>`;
  lb.hidden = false; lenis?.stop(); $('#lbX').focus();
}
function closeClip() { lb.hidden = true; lbBox.innerHTML = ''; lenis?.start(); }
$$('.clip').forEach(b => b.addEventListener('click', () => openClip(+b.dataset.i)));
$('#lbX').addEventListener('click', closeClip);
lb.addEventListener('click', e => { if (e.target === lb) closeClip(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeClip(); });

/* ---------- FORM ---------- */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName').value.trim(), email = $('#fEmail').value.trim(), ok = $('#formOk');
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) { ok.textContent = 'Please add your name and a valid email.'; return; }
  const type = new FormData(e.target).get('type');
  const body = `Hi Amara,\n\nName: ${name}\nEmail: ${email}\nType: ${type}\n\n${$('#fMsg').value}`;
  location.href = `mailto:bookings@amaravale.example?subject=${encodeURIComponent('Booking: ' + type)}&body=${encodeURIComponent(body)}`;
  ok.textContent = `Thanks ${name}! Your email app should open with the enquiry ready to send.`;
});

/* ---------- CURSOR + MAGNETIC ---------- */
if (fine) {
  const cur = $('#cursor'), lab = $('#cursorLabel');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  (function loop() { cx += (mx - cx) * .2; cy += (my - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-hover],a,button');
    cur.classList.toggle('hover', !!t);
    const l = t?.dataset.label; cur.classList.toggle('label', !!l); if (l) lab.textContent = l;
  });
  $$('.magnetic').forEach(m => {
    m.addEventListener('pointermove', e => {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    m.addEventListener('pointerleave', () => { m.style.transition = 'transform .5s'; m.style.transform = ''; setTimeout(() => m.style.transition = '', 500); });
  });
  // floating hover image on experience rows
  const hi = $('#hoverImg'), hiImg = hi.querySelector('img');
  let hx = 0, hy = 0, tx = 0, ty = 0;
  $$('.row').forEach(r => {
    r.addEventListener('pointerenter', () => { hiImg.src = img(r.dataset.img, 600); hi.classList.add('on'); });
    r.addEventListener('pointerleave', () => hi.classList.remove('on'));
  });
  addEventListener('pointermove', e => { tx = e.clientX + 30; ty = e.clientY - 160; });
  (function hl() { hx += (tx - hx) * .12; hy += (ty - hy) * .12; hi.style.left = hx + 'px'; hi.style.top = hy + 'px'; requestAnimationFrame(hl); })();
  // hero photo parallax
  const hero = $('.hero');
  hero.addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$('.float').forEach(f => { const d = +f.dataset.depth; f.style.translate = `${x * d}px ${y * d}px`; });
  });
}

/* ---------- MOTION (GSAP + Lenis) ---------- */
const hasG = !!window.gsap && !!window.ScrollTrigger;
let heroScroll = 0;

function intro() {
  const loader = $('#loader');
  if (!hasG || reduce) { loader.remove(); return; }
  const n = { v: 0 };
  const tl = gsap.timeline();
  tl.to(n, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => {
      $('#count').textContent = Math.round(n.v); $('#bar').style.width = n.v + '%'; } })
    .to('.loader-name span', { yPercent: -110, stagger: .08, duration: .6, ease: 'power3.in' })
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, '-=.2')
    .set(loader, { display: 'none' })
    .from('.hero-title .word, .hero-title .serif', { yPercent: 110, duration: 1.2, stagger: .12, ease: 'expo.out' }, '-=.5')
    .from('.float', { scale: 0, rotate: 0, duration: 1.2, stagger: .1, ease: 'expo.out' }, '<.2')
    .from('.hero-top>*, .hero-bottom>*, .nav', { y: 30, opacity: 0, duration: .9, stagger: .06, ease: 'power3.out' }, '<.2');
}

if (hasG) {
  gsap.registerPlugin(ScrollTrigger);
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: 0, duration: 1.6 }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  // hero out on scroll
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: s => heroScroll = s.progress });
  if (!reduce) {
    gsap.to('.hero-title .line:first-child', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-title .l2', { xPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.float', { yPercent: -80, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // marquee with scroll velocity
    const mq = gsap.to('#mq', { xPercent: -50, repeat: -1, duration: 22, ease: 'none' });
    let dir = 1;
    ScrollTrigger.create({ onUpdate: s => {
      dir = s.direction;
      gsap.to(mq, { timeScale: dir * (1 + Math.min(Math.abs(s.getVelocity()) / 250, 6)), duration: .2, overwrite: true,
        onComplete: () => gsap.to(mq, { timeScale: dir, duration: 1 }) });
    } });

    // statement words light up
    const st = $('.split');
    st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
    gsap.fromTo('.split .w', { opacity: .14 }, { opacity: 1, stagger: .05, ease: 'none',
      scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 50%', scrub: true } });

    // image reveals + parallax
    $$('.reveal-img').forEach(el => gsap.fromTo(el, { clipPath: 'inset(18% 12% 18% 12% round 24px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: true } }));
    $$('[data-parallax]').forEach(im => gsap.fromTo(im, { yPercent: -8 }, { yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

    // section titles
    $$('.big, .huge, .album').forEach(h => gsap.from(h, { yPercent: 40, opacity: 0, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: h, start: 'top 88%' } }));
    gsap.from('.row', { y: 50, opacity: 0, stagger: .07, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.rows', start: 'top 80%' } });
    gsap.from('.mem', { y: 40, opacity: 0, stagger: .06, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.members', start: 'top 90%' } });
    gsap.from('.cta-giant span', { yPercent: 60, opacity: 0, stagger: .1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.cta-giant', start: 'top 85%' } });

    // gallery columns drift at different speeds
    $$('.gcol').forEach(c => gsap.to(c, { yPercent: +c.dataset.speed * 100, ease: 'none',
      scrollTrigger: { trigger: '.gallery', start: 'top bottom', end: 'bottom top', scrub: true } }));

    // horizontal reel on desktop
    gsap.matchMedia().add('(min-width: 861px)', () => {
      const tr = $('#reelTrack');
      const dist = () => tr.scrollWidth - innerWidth;
      gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: {
        trigger: '.reel', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
    });
  }

  ScrollTrigger.create({ trigger: '.book', start: 'top 40px', end: 'bottom 40px', toggleClass: { targets: '.nav', className: 'on-hot' } });

  // count-up stats
  $$('[data-count]').forEach(b => {
    const end = +b.dataset.count, plus = b.hasAttribute('data-plus') ? '+' : '';
    ScrollTrigger.create({ trigger: b, start: 'top 90%', once: true, onEnter: () => {
      const o = { v: 0 }; gsap.to(o, { v: end, duration: reduce ? 0 : 1.8, ease: 'power3.out', onUpdate: () => b.textContent = Math.round(o.v) + plus });
    } });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  $$('[data-count]').forEach(b => b.textContent = b.dataset.count + (b.hasAttribute('data-plus') ? '+' : ''));
}
intro();

/* ---------- 3D (Three.js) ---------- */
const THREE = await import('three').catch(() => null);
if (THREE) { try { heroBlob(); } catch (e) { console.warn(e); } try { globe(); } catch (e) { console.warn(e); } }

function watch(el, cb) { const io = new IntersectionObserver(([e]) => cb(e.isIntersecting)); io.observe(el); }

function heroBlob() {
  const canvas = $('#blob');
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
  const U = { uT: { value: 0 }, uAmp: { value: .3 }, uMouse: { value: new THREE.Vector2() }, uScroll: { value: 0 } };
  const noise = `
  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
  float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
  vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
  const mat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `uniform float uT,uAmp,uScroll;uniform vec2 uMouse;varying vec3 vPos;varying float vD;${noise}
      void main(){vec3 p=position;
        float n=snoise(normal*1.1+vec3(uT*.22,uT*.15,uT*.1)+vec3(uMouse*.5,0.));
        float n2=snoise(normal*3.2-uT*.35)*.22;
        float d=(n+n2)*uAmp*(1.+uScroll*2.);
        p+=normal*d;vD=d;vec4 mv=modelViewMatrix*vec4(p,1.);vPos=mv.xyz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float uT;varying vec3 vPos;varying float vD;
      void main(){vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));vec3 v=normalize(-vPos);
        float f=pow(1.-max(dot(n,v),0.),2.2);
        vec3 hot=vec3(1.,.18,.44),vio=vec3(.48,.24,1.),sun=vec3(1.,.55,.24),deep=vec3(.04,.02,.05);
        float t=n.y*.5+.5+vD*1.6+sin(uT*.4)*.08;
        vec3 col=mix(vio,hot,smoothstep(.15,.55,t));col=mix(col,sun,smoothstep(.62,.95,t));
        vec3 L=normalize(vec3(.5,.9,.7));float diff=max(dot(n,L),0.);
        float spec=pow(max(dot(reflect(-L,n),v),0.),48.);
        vec3 c=mix(deep,col,.18+diff*.8)+f*mix(col,vec3(1.),.2)*1.1+spec*.9;
        gl_FragColor=vec4(c,1.);}`
  });
  const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, innerWidth < 700 ? 40 : 72), mat);
  scene.add(blob);

  // dust particles
  const N = 900, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r0 = 2 + Math.random() * 3, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos.set([r0 * Math.sin(ph) * Math.cos(th), r0 * Math.sin(ph) * Math.sin(th), r0 * Math.cos(ph)], i * 3);
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: .018, color: 0xff7aa2, transparent: true, opacity: .7, depthWrite: false }));
  scene.add(dust);

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < h ? 8.5 : 6; cam.updateProjectionMatrix();
  };
  size(); addEventListener('resize', size);

  const m = new THREE.Vector2(), mt = new THREE.Vector2(); let vel = 0, last = [0, 0];
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth * 2 - 1, y = -(e.clientY / innerHeight * 2 - 1);
    vel = Math.min(vel + Math.hypot(x - last[0], y - last[1]) * 2, 1.2); last = [x, y]; mt.set(x, y);
  });

  let on = true; watch(canvas, v => on = v);
  const clock = new THREE.Clock();
  const frame = () => {
    requestAnimationFrame(frame);
    if (!on) return;
    const t = clock.getElapsedTime();
    m.lerp(mt, .05); vel *= .95;
    U.uT.value = reduce ? 2 : t;
    U.uMouse.value.copy(m);
    U.uAmp.value = .28 + vel * .25;
    U.uScroll.value += (heroScroll - U.uScroll.value) * .1;
    blob.rotation.y = m.x * .4 + t * .05; blob.rotation.x = -m.y * .3;
    blob.position.y = -heroScroll * 1.2;
    blob.scale.setScalar(1 + heroScroll * .6);
    dust.rotation.y = t * .03; dust.rotation.x = t * .01;
    r.render(scene, cam);
  };
  frame();
}

function globe() {
  const canvas = $('#globe');
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, 1, .1, 100); cam.position.z = 3.4;
  const G = new THREE.Group(); scene.add(G);
  const R = 1, deg = Math.PI / 180;
  const ll = (lat, lon, rad = R) => {
    const ph = (90 - lat) * deg, th = (lon + 180) * deg;
    return new THREE.Vector3(-rad * Math.sin(ph) * Math.cos(th), rad * Math.cos(ph), rad * Math.sin(ph) * Math.sin(th));
  };

  // body + dot shell + grid
  G.add(new THREE.Mesh(new THREE.SphereGeometry(R * .985, 64, 64), new THREE.MeshBasicMaterial({ color: 0x0e0710 })));
  const D = 2600, dp = new Float32Array(D * 3), ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < D; i++) {
    const y = 1 - (i / (D - 1)) * 2, rr = Math.sqrt(1 - y * y), th = ga * i;
    dp.set([Math.cos(th) * rr, y, Math.sin(th) * rr], i * 3);
  }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  G.add(new THREE.Points(dg, new THREE.PointsMaterial({ size: .016, color: 0xffffff, transparent: true, opacity: .6 })));
  const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .12 });
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts = []; for (let lon = -180; lon <= 180; lon += 5) pts.push(ll(lat, lon, R * 1.001));
    G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const pts = []; for (let lat = -90; lat <= 90; lat += 5) pts.push(ll(lat, lon, R * 1.001));
    G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  }

  // glow
  const glow = new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 64, 64), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 vN;void main(){float i=pow(.62-dot(vN,vec3(0,0,1.)),4.);gl_FragColor=vec4(1.,.2,.45,1.)*i*1.2;}'
  }));
  scene.add(glow);

  // markers + arcs from home (first city)
  const home = ll(CITIES[0][2], CITIES[0][3]);
  const markers = [], arcs = [];
  const mGeo = new THREE.SphereGeometry(.016, 16, 16), ringGeo = new THREE.RingGeometry(.03, .04, 32);
  CITIES.forEach(([, , lat, lon], i) => {
    const p = ll(lat, lon);
    const dot = new THREE.Mesh(mGeo, new THREE.MeshBasicMaterial({ color: i ? 0xff2d6f : 0xffd23f }));
    dot.position.copy(p); G.add(dot);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xff2d6f, transparent: true, side: THREE.DoubleSide }));
    ring.position.copy(p.clone().multiplyScalar(1.002)); ring.lookAt(p.clone().multiplyScalar(2)); G.add(ring);
    markers.push({ dot, ring, off: Math.random() * 2 });
    if (i) {
      const mid = home.clone().add(p).multiplyScalar(.5);
      mid.normalize().multiplyScalar(R + home.distanceTo(p) * .35);
      const pts = new THREE.QuadraticBezierCurve3(home, mid, p).getPoints(64);
      const geo = new THREE.BufferGeometry().setFromPoints(pts); geo.setDrawRange(0, 0);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xff6f9a, transparent: true, opacity: .8 }));
      G.add(line); arcs.push(line);
    }
  });

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  };
  size(); addEventListener('resize', size);

  // interaction
  const target = { x: .3, y: 0 }; let drag = null, focus = -1, arcP = 0, seen = false;
  G.rotation.set(.3, 0, 0);
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, rx: target.x, ry: target.y }; canvas.setPointerCapture(e.pointerId); focusCity(-1); });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    target.y = drag.ry + (e.clientX - drag.x) * .006;
    target.x = Math.max(-1, Math.min(1, drag.rx + (e.clientY - drag.y) * .004));
  });
  canvas.addEventListener('pointerup', () => drag = null);
  canvas.addEventListener('pointercancel', () => drag = null);

  const tip = $('#globeTip');
  function focusCity(i) {
    focus = i;
    $$('#cities button').forEach((b, k) => b.classList.toggle('on', k === i));
    if (i < 0) { tip.classList.remove('on'); return; }
    const [c, k, lat, lon, n] = CITIES[i];
    const p = ll(lat, lon);
    let a = -Math.atan2(p.x, p.z);
    while (a - target.y > Math.PI) a -= Math.PI * 2;
    while (target.y - a > Math.PI) a += Math.PI * 2;
    target.y = a; target.x = lat * deg;
    tip.innerHTML = `<b></b><span></span>`; tip.querySelector('b').textContent = c; tip.querySelector('span').textContent = `${k} · ${n}`;
    tip.classList.add('on');
  }
  $$('#cities button').forEach(b => {
    b.addEventListener('pointerenter', () => focusCity(+b.dataset.c));
    b.addEventListener('focus', () => focusCity(+b.dataset.c));
    b.addEventListener('click', () => focusCity(+b.dataset.c));
  });

  let on = false; watch(canvas, v => { on = v; if (v) seen = true; });
  const clock = new THREE.Clock();
  const frame = () => {
    requestAnimationFrame(frame);
    if (!on) return;
    const t = clock.getElapsedTime();
    if (!drag && focus < 0 && !reduce) target.y += .0025;
    G.rotation.y += (target.y - G.rotation.y) * .06;
    G.rotation.x += (target.x - G.rotation.x) * .06;
    if (seen && arcP < 1) arcP = reduce ? 1 : Math.min(1, arcP + .008);
    arcs.forEach((a, i) => a.geometry.setDrawRange(0, Math.floor(65 * Math.min(1, Math.max(0, arcP * 1.6 - i * .05)))));
    markers.forEach((m, i) => {
      const s = 1 + ((t * .8 + m.off) % 1) * 2.5;
      m.ring.scale.setScalar(i === focus ? 2.2 + Math.sin(t * 4) * .4 : s);
      m.ring.material.opacity = i === focus ? 1 : 1 - ((t * .8 + m.off) % 1);
    });
    r.render(scene, cam);
  };
  frame();
}
