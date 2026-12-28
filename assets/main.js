/* All animation is plain JavaScript and CSS, so there is nothing to install or build. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const span = (x, a, b) => clamp((x - a) / (b - a));
const smooth = x => x * x * (3 - 2 * x);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const short = matchMedia('(max-height: 599px)');       // e.g. a phone held sideways
let motion = false;

/* ---------- Drawings made of repeated parts ---------- */
const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(42);

$('#sc-gt .pts').innerHTML = Array.from({ length: 46 }, (_, i) => {
  const t = i / 45, x = -30 + t * 880, y = 650 - 600 * Math.pow(t, 1.15) + (rnd() - .5) * 230;
  return `<circle cx="${x.toFixed()}" cy="${y.toFixed()}" r="${(5 + rnd() * 8).toFixed(1)}"/>`;
}).join('');
$('#sc-gt .win').innerHTML = [[340, 345], [410, 345], [340, 505], [410, 505], [340, 610], [410, 610], [165, 610], [230, 610], [535, 610], [600, 610], [165, 710], [230, 710], [535, 710], [600, 710]]
  .map(([x, y]) => `<path fill="#ffe3a0" d="M${x} ${y + 62}v-42a20 20 0 0 1 40 0v42z"/><path stroke="#7f3626" stroke-width="4" d="M${x + 20} ${y}v62M${x} ${y + 32}h40"/>`).join('');

$('#sc-hd .ticks').innerHTML = Array.from({ length: 12 }, (_, i) =>
  `<path d="M400 112v${i % 3 ? 18 : 34}" stroke="#1d1d1f" stroke-width="${i % 3 ? 6 : 11}" stroke-linecap="round" transform="rotate(${i * 30} 400 330)"/>`).join('');
$('#sc-hd .queue').innerHTML = ['#fff', '#1d1d1f', '#ffd9b8', '#fff', '#1d1d1f', '#ffd9b8'].map((c, i) =>
  `<g><path fill="${c}" d="M${20 + i * 98} 760v-78a36 36 0 0 1 72 0v78z"/><circle cx="${56 + i * 98}" cy="612" r="27" fill="${c}"/></g>`).join('');
{ // a decorative pattern, not a scannable code
  let q = ''; const finder = (x, y) => `<path fill-rule="evenodd" d="M${x} ${y}h36v36h-36zM${x + 7} ${y + 7}v22h22v-22z"/><path d="M${x + 12} ${y + 12}h12v12h-12z"/>`;
  for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++)
    if (!((i < 5 && j < 5) || (i > 8 && j < 5) || (i < 5 && j > 8)) && rnd() > .5) q += `<path d="M${644 + i * 8} ${504 + j * 8}h8v8h-8z"/>`;
  $('#sc-hd .qr').innerHTML = finder(644, 504) + finder(720, 504) + finder(644, 580) + q;
}

$('#sc-az .docks').innerHTML = Array.from({ length: 20 }, (_, i) => {
  const x = 20 + (i % 5) * 156, y = 40 + (i / 5 | 0) * 122;
  return `<g><rect x="${x}" y="${y}" width="136" height="98" rx="10" fill="#a9682f"/><rect class="lit" x="${x + 12}" y="${y + 12}" width="112" height="86" fill="#fff3d6"/><path d="M${x + 12} ${y + 34}h112M${x + 12} ${y + 56}h112M${x + 12} ${y + 78}h112" stroke="#a9682f" stroke-width="4" opacity=".5"/></g>`;
}).join('');
$('#sc-az .boxes').innerHTML = [[150, 120], [110, 90], [180, 100], [120, 140], [160, 90]].map(([w, h], i) =>
  `<g style="animation-delay:${-i * 2.8}s;transform:translateX(${-60 + i * 190}px)"><path fill="#c5854a" d="M0 ${602 - h}h${w}v${h}H0z"/><path fill="#9c602c" d="M${w * .74} ${602 - h}h${w * .26}v${h}h${-w * .26}z"/><path fill="#ecd2a6" d="M${w * .4} ${602 - h}h${w * .16}v${h * .42}h${-w * .16}z"/><rect x="${w * .08}" y="${602 - h * .36}" width="${w * .26}" height="${h * .22}" fill="#fff"/></g>`).join('');

$('#sc-co .streams').innerHTML = Array.from({ length: 11 }, (_, i) =>
  `<path style="animation-duration:${(1.2 + rnd()).toFixed(2)}s" d="M-10 ${40 + i * 74}C120 ${40 + i * 74} 160 ${330 + i * 20} 400 ${330 + i * 20}S800 ${40 + i * 74} 1180 ${40 + i * 74}"/>`).join('');
$('#sc-co .digits').innerHTML = Array.from({ length: 16 }, (_, i) => `<circle cx="${172 + i * 25 + (i / 4 | 0) * 22}" cy="484" r="8"/>`).join('');

$('.sort').innerHTML = Array.from({ length: 12 }, (_, i) => {
  const c = i % 3, r = i / 3 | 0;
  return `<i style="--c:${['#ff6a45', '#ffd23c', '#0a55e0'][c]};--x:${(rnd() * 240 - 120) | 0}px;--r:${(rnd() * 60 - 30) | 0}deg;left:${5 + c * 30.5}%;bottom:${84 + r * 64}px;animation-delay:${(r * .5 + c * .16).toFixed(2)}s"></i>`;
}).join('');
$('.eq').innerHTML = [.35, .6, .9, .5, 1, .7, .4, .8, .3].map((s, i) => `<i style="--s:${s};animation-delay:${-i * .37}s;animation-duration:${.8 + (i * 7 % 5) * .14}s"></i>`).join('');
$('.pie').innerHTML = Array.from({ length: 8 }, (_, i) => {
  const out = i === 3 ? 'translate(0 -16)' : '';
  return `<g transform="rotate(${i * 45} 120 120) ${out}"><path fill="#c77a35" d="M120 120L80.2 23.9a104 104 0 0 1 79.6 0z"/><path fill="#d8371f" d="M120 120L83.6 32.2a95 95 0 0 1 72.8 0z"/><path fill="#ffdf87" d="M120 116L88 40a88 88 0 0 1 64 0z"/><circle cx="112" cy="58" r="10" fill="#c22b17"/><circle cx="127" cy="80" r="8" fill="#c22b17"/><path fill="#2f7d32" d="M130 48q10-6 13 3-9 5-13-3z"/></g>`;
}).join('');
{
  const hex = (x, y, c) => `<path fill="${c}" d="M${x} ${y - 40}l34.6 20v40l-34.6 20-34.6-20v-40z" stroke="#f6e3b4" stroke-width="6" stroke-linejoin="round"/>`;
  $('.catan svg').innerHTML = [[114, 48, '#2f7d32'], [186, 48, '#e8b923'], [78, 110, '#c4572c'], [150, 110, '#dcc48a'], [222, 110, '#8bc34a'], [114, 172, '#7b8794'], [186, 172, '#2f7d32']].map(a => hex(...a)).join('')
    + '<circle cx="150" cy="110" r="14" fill="#fff"/><path fill="#e4002b" d="M118 82v-16l13-11 13 11v16zM170 148v-16l13-11 13 11v16z"/>';
}

/* ---------- The blue sphere (WebGL, with a CSS circle as fallback) ---------- */
const FRAG = `precision highp float;uniform vec2 r,c;uniform float t,R,d,px;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);vec2 q=p-c;float L=length(q);
vec3 bg=mix(vec3(1),vec3(.70,.87,1.),.75*exp(-max(L-R,0.)/(r.y*.11)));
if(L>R+px){gl_FragColor=vec4(bg,1);return;}
vec2 u=q/max(r.x,r.y)*2.6+vec2(3.,5.);
vec2 w=vec2(f(u+t*.09),f(u*1.1+vec2(5.2,1.3)-t*.07));
float a=f(u*.9+2.2*w+vec2(0.,t*.05)),b=f(u*1.4+1.7*w.yx-t*.06);
vec3 sky=vec3(.36,.69,1.),blue=vec3(.05,.36,.93),deep=vec3(.02,.20,.70),ice=vec3(.90,.97,1.);
vec3 k=mix(blue,sky,smoothstep(.32,.68,a));
k=mix(k,ice,smoothstep(.50,.80,b)*(1.-d)*.95);
vec3 dk=mix(deep,vec3(.04,.33,.88),smoothstep(.3,.75,a));dk=mix(dk,vec3(.10,.46,.95),smoothstep(.55,.85,b)*.6);
k=mix(k,dk,d);
float rim=smoothstep(r.y*.16,0.,R-L);k=mix(k,vec3(1),rim*rim*.75);
gl_FragColor=vec4(mix(k,bg,smoothstep(-px,px,L-R)),1);}`;

function sphere(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s);
  }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['r', 'c', 't', 'R', 'd', 'px'].map(k => [k, gl.getUniformLocation(pr, k)]));
  const scale = Math.min(devicePixelRatio || 1, 1.25);
  const box = canvas.parentElement;
  box.classList.add('gl');
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); box.classList.remove('gl'); });
  return {
    size() { canvas.width = canvas.clientWidth * scale; canvas.height = canvas.clientHeight * scale; gl.viewport(0, 0, canvas.width, canvas.height); },
    draw(t, x, y, R, d) {
      gl.uniform2f(u.r, canvas.width, canvas.height); gl.uniform2f(u.c, x * scale, y * scale);
      gl.uniform1f(u.t, t); gl.uniform1f(u.R, R * scale); gl.uniform1f(u.d, d); gl.uniform1f(u.px, scale);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
const stage = $('.stage'), open = $('.open'), hero = $('.hero'), foot = $('.contact'), footIn = $('.contact .in');
const orbs = [sphere($('.stage .orb')), sphere($('.contact .orb'))];

/* ---------- Words that light up one by one ---------- */
const wordsEl = $('.words');
wordsEl.innerHTML = wordsEl.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
const words = $$('span', wordsEl);

/* ---------- Layout measurements ---------- */
const cards = $$('.card'), deck = $('.deck');
const pts = $$('.pts circle'), folk = $$('.queue g'), lit = $$('.lit');
let vh, vw, openH, deckTop, cardStep, footTop, footH;
const pageTop = el => el.getBoundingClientRect().top + scrollY;
function measure() {
  motion = !reduce.matches && !short.matches;
  root.classList.toggle('motion', motion);
  vh = stage.clientHeight; vw = root.clientWidth;
  if (!motion) { vh = hero.offsetHeight; stage.firstElementChild.style.transform = ''; }
  openH = open.offsetHeight; deckTop = pageTop(deck);
  cardStep = cards[0].offsetHeight + 12 + (motion ? innerHeight * .55 : 0);
  footTop = pageTop(foot); footH = foot.offsetHeight;
  orbs.forEach(o => o && o.size());
  if (!motion) { // everything readable and still
    hero.style.cssText = footIn.style.cssText = wordsEl.style.cssText = ''; words.forEach(w => w.style.opacity = '');
    cards.forEach((c, i) => { c.style.cssText = ''; scene(i, 1); });
    orbs[0] && orbs[0].draw(8, vw / 2, vh * .56 + vw, vw, 0);
    orbs[1] && orbs[1].draw(20, vw / 2, footH * .14 + Math.max(vw, footH), Math.max(vw, footH), 1);
  }
  last = -1; wake();
}

/* ---------- What each experience card does as you scroll, p from 0 to 1 ---------- */
function scene(i, p) {
  const c = cards[i];
  c.style.setProperty('--p', p.toFixed(4));
  if (i === 0) pts.forEach((o, k) => o.style.transform = `scale(${smooth(span(p, k / 60, k / 60 + .22))})`);
  if (i === 1) {
    const deg = 120 * (1 - p), a = (deg - 90) * Math.PI / 180;
    $('.wedge').setAttribute('d', `M400 330V130A200 200 0 0 1 ${(400 + 200 * Math.cos(a)).toFixed(1)} ${(330 + 200 * Math.sin(a)).toFixed(1)}z`);
    $('.hand').style.transform = `rotate(${deg}deg)`;
    folk.forEach((g, k) => { // people leave from the front of the line
      const go = smooth(span(p, (5 - k) * .17, (5 - k) * .17 + .3)), stay = k < 2 ? 0 : 1;
      g.style.transform = `translate(${go * stay * 260}px,${-Math.sin(go * stay * Math.PI) * 60}px)`; g.style.opacity = 1 - go * stay;
    });
  }
  if (i === 2) lit.forEach((o, k) => o.style.opacity = .12 + .88 * smooth(span(p, k / 28, k / 28 + .2)));
  if (i === 4) {
    const t = smooth(span(p, .05, .62)), drop = span(p, .62, .95), x = t < 1 ? -60 + 596 * t : 536;
    const y = t < 1 ? 620 - 1060 * t + 720 * t * t + 6 * t : 286 + 330 * drop * drop;
    $('.ballg').style.transform = `translate(${x}px,${y}px) rotate(${p * 420}deg) scale(${1.25 - .25 * t})`;
    $('.net').style.transform = `scaleY(${1 + .2 * Math.sin(span(drop, .05, .8) * Math.PI)})`;
  }
}

/* ---------- One loop draws everything, and rests when nothing moves ---------- */
let pos = scrollY, last = -1, raf = 0;
const t0 = performance.now();
function frame(now) {
  raf = 0;
  if (!motion || document.hidden) return;
  const y = scrollY;
  pos += (y - pos) * .16; if (Math.abs(y - pos) < .3) pos = y;
  const t = (now - t0) / 1000 + 8;
  const inOpen = y < openH, inFoot = y + innerHeight > footTop;

  if (inOpen) {
    const p = clamp(pos / (openH - vh)), g = smooth(span(p, 0, .42));
    const R0 = Math.max(vw * .72, vh * .62), R = R0 + g * (Math.hypot(vw, vh) * 1.05 - R0);
    const cy = vh * .56 + R0 + g * (vh * .5 - vh * .56 - R0);
    if (orbs[0]) orbs[0].draw(t, vw / 2, cy, R, smooth(span(p, .16, .42)));
    else stage.firstElementChild.style.transform = `translateY(${-g * vh}px) scale(${1 + g})`;
    const out = span(p, .04, .26);
    hero.style.opacity = 1 - out; hero.style.transform = `translateY(${-out * 120}px) scale(${1 - out * .08})`;
    hero.style.visibility = out === 1 ? 'hidden' : '';
    const shown = span(p, .30, .40); wordsEl.style.opacity = shown;
    const lead = span(p, .40, .84) * (words.length + 4);
    words.forEach((w, k) => w.style.opacity = .22 + .78 * clamp((lead - k) / 4));
  }
  if (inFoot && orbs[1]) {
    const p = smooth(clamp((pos + innerHeight - footTop) / footH)), R = Math.max(vw, footH) * .9;
    footIn.style.opacity = span(p, .55, .9);
    orbs[1].draw(t, vw / 2, footH * (.75 - .62 * p) + R, R, .85);
  }
  if (pos !== last) cards.forEach((c, i) => {
    const top = deckTop + i * cardStep - 12, enter = span(pos, top - innerHeight, top), leave = i < cards.length - 1 ? span(pos, top + cardStep - innerHeight, top + cardStep) : 0;
    if (enter > 0 && leave < 1) scene(i, span(pos, top - innerHeight * .45, top + innerHeight * (i === cards.length - 1 ? .02 : .42)));
    c.style.transform = leave ? `scale(${1 - leave * .07})` : ''; c.style.setProperty('--dim', (leave * .5).toFixed(3));
  });
  const moving = pos !== last; last = pos;
  if (moving || inOpen || inFoot) wake();
}
function wake() { if (!raf) raf = requestAnimationFrame(frame); }
addEventListener('scroll', wake, { passive: true });
document.addEventListener('visibilitychange', wake);
let rs; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(measure, 120); }).observe(document.body);
addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(measure, 120); });
reduce.addEventListener('change', measure); short.addEventListener('change', measure);
measure();
document.fonts && document.fonts.ready.then(measure);

/* ---------- Ads: pick a channel, and the right screen floats in ---------- */
const reel = $('.reel'), slots = $$('.slot'), tabs = $$('.tabs button');
$$('.edge').forEach(e => e.innerHTML = Array.from({ length: 12 }, (_, i) => `<i style="transform:translateZ(${-24 + i * 2}px)"></i>`).join(''));
let ch = 0, held = reduce.matches, near = false, loud = false, spin = 0, mx = 0, my = 0, sx = 0, sy = 0;
const at = slots.map(() => 0);                          // which ad each channel is on
const playBtn = $('.play'), sndBtn = $('.snd'), nextBtn = $('.next');
function sync() {
  slots.forEach((s, i) => $$('video', s).forEach((v, k) => {
    v.muted = !loud;
    if (i === ch && k === at[i] && near && !held) v.play().catch(() => { }); else v.pause();
  }));
  const vids = $$('video', slots[ch]);
  playBtn.hidden = sndBtn.hidden = !vids.length; nextBtn.hidden = vids.length < 2;
  playBtn.textContent = held ? 'Play' : 'Pause'; sndBtn.textContent = loud ? 'Sound off' : 'Sound on';
}
function channel(i) {
  ch = i;
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
  slots.forEach((s, k) => s.classList.toggle('now', k === i));
  $('.note').textContent = slots[i].dataset.note;
  sync();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => channel(i));
  t.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; channel(n); tabs[n].focus();
  });
});
nextBtn.addEventListener('click', () => {
  at[ch] = (at[ch] + 1) % $$('video', slots[ch]).length;
  $('.strip', slots[ch]).style.transform = `translateY(${-100 * at[ch]}%)`; sync();
});
playBtn.addEventListener('click', () => { held = !held; sync(); });
sndBtn.addEventListener('click', () => { loud = !loud; sync(); });
reel.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } });
function reelFrame(t) {
  spin = 0;
  const el = $('.tilt', slots[ch]);
  if (!near || !motion) { slots.forEach(s => $('.tilt', s).style.transform = ''); return; }
  const b = reel.getBoundingClientRect(), p = clamp((innerHeight - b.top) / (innerHeight + b.height)), s = t / 1000, wide = ch ? .72 : 1;
  sx += (mx - sx) * .07; sy += (my - sy) * .07;       // eases toward the mouse
  el.style.transform = `translateY(${Math.sin(s * 1.1) * 9}px) rotateX(${(16 - p * 18 - sy * 12 + Math.sin(s * .9) * 2) * wide}deg) rotateY(${(-52 + p * 62 + sx * 22 + Math.sin(s * .7) * 3) * wide}deg) rotateZ(${(12 - p * 15) * wide}deg)`;
  const v = ch === 1 && $('video', slots[1]);
  if (v && v.duration) $('.bar i').style.transform = `scaleX(${v.currentTime / v.duration})`;
  spin = requestAnimationFrame(reelFrame);
}
new IntersectionObserver(([e]) => { near = e.isIntersecting; sync(); if (near && !spin) spin = requestAnimationFrame(reelFrame); }).observe(reel);
channel(0);

/* ---------- Before and after: drag to compare; it sweeps once to show how ---------- */
const cmp = $('.cmp'), range = $('#ba-range');
let swept = false;
const reveal = x => { cmp.style.setProperty('--x', x + '%'); $('.l').style.opacity = x < 24 ? 0 : 1; $('.r').style.opacity = x > 76 ? 0 : 1; };
range.addEventListener('input', () => { swept = true; reveal(+range.value); });
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting || swept || !motion) return;
  swept = true; const s = performance.now(); let mine = true;
  range.addEventListener('input', () => mine = false, { once: true });
  (function go(now) {
    if (!mine) return;
    const k = clamp((now - s) / 2400), x = 50 + 38 * Math.sin(k * Math.PI * 2) * (1 - k * .3);
    range.value = x; reveal(x); if (k < 1) requestAnimationFrame(go);
  })(s);
}, { threshold: .6 }).observe(cmp);

/* ---------- Loops run only while on screen; the big number counts up once ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('on', e.isIntersecting);
  const n = e.isIntersecting && motion && $('[data-count]:not(.done)', e.target);
  if (n) {
    n.classList.add('done'); const end = +n.dataset.count, s = performance.now();
    (function tick(now) { const k = clamp((now - s) / 1600); n.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(s);
  }
}), { threshold: .15 });
$$('.card,.tile,.b').forEach(e => seen.observe(e));

/* ---------- Questions in the intro: preset answers, streamed word by word ---------- */
const answers = {
  'Who is Lawrence?': $('.a').textContent,
  'Something you built?': 'I built an AI Chrome extension that sorts and helps answer 10K+ app reviews and support tickets. It helped lift our Android rating to 4.7+.',
  'Outside work?': 'I make Spotify playlists for core memories, keep working on my New York pizza recipe, and play Catan to win.'
};
const log = $('.log');
const chips = $$('.chips button');
function ask(b) {
  const q = b.textContent;
  chips.forEach(c => c.setAttribute('aria-pressed', c === b));
  $('.q', log).textContent = q;
  const a = $('.a', log);
  if (!motion) { a.textContent = answers[q]; return; }
  $('.q', log).animate([{ opacity: 0, transform: 'translateY(16px) scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.34,1.4,.5,1)' });
  a.innerHTML = answers[q].split(' ').map((w, i) => `<span style="animation-delay:${350 + i * 38}ms">${w}</span>`).join(' ');
}
chips.forEach(b => b.addEventListener('click', () => ask(b)));
ask(chips[0]);

/* ---------- Case studies: the tile grows into a sheet ---------- */
const dlg = $('dialog');
const swap = fn => motion && document.startViewTransition ? document.startViewTransition(fn) : (fn(), null);
let from;
$$('.tile').forEach(tile => {
  tile.insertAdjacentHTML('beforeend', '<span class="plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>');
  $('button', tile).addEventListener('click', () => {
    from = tile; tile.style.viewTransitionName = 'sheet';
    swap(() => {
      tile.style.viewTransitionName = '';
      const head = tile.cloneNode(true);
      $('.more', head).remove(); $('.plus', head).remove(); head.classList.add('on'); head.style.viewTransitionName = '';
      const h = $('h3', head); h.id = 'dlg-title'; h.textContent = $('button', tile).textContent;
      $('.dhead').replaceChildren(head);
      $('.dbody').innerHTML = $('.more', tile).innerHTML + '<p class="soon">Work samples for this project are on the way.</p>';
      dlg.style.viewTransitionName = 'sheet';
      dlg.showModal(); dlg.scrollTop = 0;
    });
  });
});
function shut() {
  if (!dlg.open) return;
  const v = swap(() => { dlg.style.viewTransitionName = ''; dlg.close(); from.style.viewTransitionName = 'sheet'; });
  if (v) v.finished.finally(() => from.style.viewTransitionName = ''); else from.style.viewTransitionName = '';
}
$('.x').addEventListener('click', shut);
dlg.addEventListener('cancel', e => { e.preventDefault(); shut(); });
dlg.addEventListener('click', e => { if (e.target === dlg) shut(); });
}
