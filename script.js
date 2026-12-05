/* ============ CONFIG ============ */
const CONFIG = {
  email: 'gautam18032007@gmail.com',
  phone: '+91 9256949605',
  discord: 'gautam037035',
  linkedin: 'https://www.linkedin.com/in/gautam-sharma-188516330',
  hasResume: false,                     // set true once assets/Gautam-Sharma-Resume.pdf exists
};

/* Case-study content. Only facts from the repos; empty fields are hidden. */
const PROJECTS = [
  { slug:'zenzebra-crm', title:'ZenZebra Sales CRM', tag:'CRM',
    overview:'A sales dashboard for ZenZebra that syncs Odoo data into a database and runs data-reconciliation audits.',
    role:'', /* TO CONFIRM: repo is owned by a teammate, do not claim sole authorship */
    built:['Sales dashboard UI','Odoo-to-database sync','Data-reconciliation audits'],
    stack:['Next.js','TypeScript','Neon PostgreSQL','Odoo'] },
  { slug:'contract-generator', title:'Contract Generator', tag:'AUTOMATION',
    overview:'Turns party data from Google Sheets into filled DOCX templates and converts them to PDF, with a numbered history.',
    role:'Developer and repository owner. Migrated it from a Python/Tkinter desktop app to a web app.',
    built:['Brand contracts and employee contracts','Letters of recommendation and certificates','Proforma invoices','DOCX to PDF conversion with numbered history'],
    stack:['Next.js 16','React 19','TypeScript','Gotenberg'] },
  { slug:'zz-barcode', title:'ZZ Barcode', tag:'TOOLING',
    overview:'A browser-based A4 label-sheet editor for barcode labels.',
    role:'Developer and repository owner.',
    built:['Assign products to labels on an A4 sheet','Multi-select, undo and redo','Print-ready output','Optional Odoo product search','English and Spanish interface'],
    stack:['Next.js 16','jsbarcode','next-intl'] },
  { slug:'website-contact-scraper', title:'Website Contact Scraper', tag:'PYTHON',
    overview:'Takes many website URLs, finds contact and about pages, and extracts contact details.',
    role:'Developer and repository owner.',
    built:['Extracts email, phone, address and social links','Exports to PostgreSQL and a styled Excel file','Retries with backoff, logging and tests'],
    stack:['Python','BeautifulSoup','pandas','PostgreSQL'] },
  { slug:'folder-inventory-scanner', title:'Folder Inventory Scanner', tag:'PYTHON',
    overview:'Scans a folder or .zip file and reports what is inside.',
    role:'Developer and repository owner.',
    built:['Filters by extension and size','Writes output.csv, report.txt and a log','Native folder-picker dialog'],
    stack:['Python standard library','Tkinter'] },
];
/* Real screenshots: put files in assets/projects/<slug>/shot-1.webp etc. and add the slug here */
const SHOTS = { 'website-contact-scraper': 3 }; // e.g. { 'website-contact-scraper': 3 }

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const doc = document.documentElement;

/* ---------- theme ---------- */
const themeBtn = $('#theme');
function setTheme(t, save){
  doc.dataset.theme = t;
  themeBtn.setAttribute('aria-pressed', t === 'light');
  themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  if (save) { try { localStorage.setItem('gs-theme', t); } catch(e){} }
}
setTheme(doc.dataset.theme, false);
themeBtn.addEventListener('click', () => setTheme(doc.dataset.theme === 'light' ? 'dark' : 'light', true));

/* ---------- config wiring ---------- */
$('#mail').textContent = CONFIG.email; $('#mail').href = 'mailto:' + CONFIG.email;
$('#ph').textContent = CONFIG.phone; $('#ph').href = 'tel:' + CONFIG.phone.replace(/\s+/g, '');
$('#dc').textContent = CONFIG.discord;
$('#li').href = CONFIG.linkedin;
$('#year').textContent = new Date().getFullYear();
if (!CONFIG.hasResume){ const r=$('#resume'); r.textContent='Resume coming soon'; r.setAttribute('aria-disabled','true'); r.removeAttribute('href'); r.removeAttribute('download'); }
if (document.body.dataset.status){ const s=$('#status'); s.textContent=document.body.dataset.status; s.hidden=false; }

/* ---------- mobile menu ---------- */
const menu = $('#menu'), ml = $('#mlinks');
menu.addEventListener('click', () => { const o = ml.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
$$('a', ml).forEach(a => a.addEventListener('click', () => { ml.classList.remove('open'); menu.setAttribute('aria-expanded', false); }));

/* ---------- barcode labels (cover 03) ---------- */
(function(){
  const g = $('#lbls'); let h = '';
  for (let r=0;r<5;r++) for (let c=0;c<3;c++){
    if (r===1 && c===1) continue;
    h += `<rect x="${44+c*26}" y="${8+r*17}" width="24" height="15" class="art-line"/><rect x="${46+c*26}" y="${10+r*17}" width="20" height="8" fill="url(#bc)"/>`;
  }
  g.innerHTML = h;
})();

/* ---------- ticker ---------- */
const tk = $('#ticker');
const words = ['AI ENGINEERING','FULL-STACK','CREATIVE CODING','NEXT.JS','PYTHON','AUTOMATION'];
const unit = words.map(w => `<span>${w}</span><em>✦</em>`).join('');
tk.innerHTML = unit + unit + unit + unit;

/* ---------- hero scramble ---------- */
const SYM = 'ΦπØ†—⁄_#%&';
function scramble(el, delay=0, dur=700){
  const final = el.dataset.t || el.textContent; el.dataset.t = final;
  if (reduce){ el.textContent = final; return; }
  el.innerHTML = [...final].map(c => `<span class="ch">${c}</span>`).join('');
  const chars = $$('.ch', el);
  chars.forEach((s,i) => {
    const real = final[i], start = performance.now() + delay + i*45;
    const tick = now => {
      if (now < start) return requestAnimationFrame(tick);
      if (now - start > dur){ s.textContent = real; return; }
      s.textContent = SYM[Math.floor(Math.random()*SYM.length)];
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    s.addEventListener('mouseenter', () => { let n=0; const t=setInterval(()=>{ s.textContent = SYM[Math.floor(Math.random()*SYM.length)]; if(++n>6){clearInterval(t); s.textContent=real;} },40); });
  });
}
$$('.scr').forEach(el => el.dataset.t = el.textContent);

/* ---------- intro (session-gated) ---------- */
const curtain = $('#curtain');
function runIntro(){
  let seen = false; try { seen = sessionStorage.getItem('gs-intro'); sessionStorage.setItem('gs-intro','1'); } catch(e){}
  if (reduce || seen){ curtain.classList.add('off'); $$('.scr').forEach(e => scramble(e)); return; }
  gsap.timeline()
    .to(curtain, { yPercent:-100, duration:.9, delay:.35, ease:'power3.inOut' })
    .add(() => { curtain.classList.add('off'); $$('.scr').forEach((e,i) => scramble(e, i*250)); }, '-=.45');
}

/* ---------- main ---------- */
let lenis;
function init(){
  gsap.registerPlugin(ScrollTrigger);

  if (!reduce){
    lenis = new Lenis({ duration:1.2, easing:t => Math.min(1, 1.001 - Math.pow(2, -10*t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length<2) return;
      const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset:-60 });
    }));
  }

  runIntro();

  /* progress bar */
  gsap.to('#progress', { scaleX:1, ease:'none', scrollTrigger:{ trigger:document.body, start:'top top', end:'bottom bottom', scrub:.2 } });

  /* nav active state */
  ['intro','work','experience','contact'].forEach(id => {
    ScrollTrigger.create({ trigger:'#'+id, start:'top 50%', end:'bottom 50%',
      onToggle:s => { const a=$(`.nav a[href="#${id}"]`); if(a) a.classList.toggle('active', s.isActive); } });
  });

  /* drifting outlined words */
  $$('[data-drift]').forEach((el,i) => {
    if (reduce) return;
    gsap.fromTo(el, { x:'-8%' }, { x:'18%', ease:'none', scrollTrigger:{ trigger:el.parentElement, start:'top bottom', end:'bottom top', scrub:true } });
  });

  /* scrubbed intro text */
  const sc = $('#scrub'); const keys = ['messy','spreadsheets','software','Next.js','Python','real','team'];
  sc.innerHTML = sc.textContent.split(' ').map(w => { const k = keys.some(x => w.replace(/[.,]/g,'')===x); return `<span class="w${k?' k':''}">${w}</span>`; }).join(' ');
  /* word-by-word light-up: pinned on desktop, plain scrub on mobile */
  const lightUp = (desk) => {
    const words = $$('.scrub .w');
    gsap.set(words, { opacity:.12, y:18 });
    const tl = gsap.timeline({ scrollTrigger:{ trigger:'.intro-grid', start: desk ? 'center center' : 'top 80%', end: desk ? '+=150%' : 'bottom 55%', pin: desk, scrub:.5, anticipatePin:1 } });
    tl.to(words, { opacity:1, y:0, stagger:.1, duration:.6, ease:'power2.out' });
    words.forEach((w,i) => { if (w.classList.contains('k')) tl.fromTo(w, { scale:1 }, { scale:1.12, duration:.2, yoyo:true, repeat:1, transformOrigin:'left center', ease:'power2.inOut' }, i*.1 + .25); });
    if (desk) tl.fromTo('#portrait', { clipPath:'inset(100% 0 0 0)' }, { clipPath:'inset(0% 0 0 0)', duration:3, ease:'power3.out' }, 0);
    return () => { gsap.set(words, { clearProps:'all' }); };
  };
  gsap.matchMedia()
    .add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => lightUp(true))
    .add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => lightUp(false));

  /* ticker velocity */
  let x = 0, dir = 1, vel = 0, tkOn = true;
  const half = () => tk.scrollWidth / 4;
  if (lenis) lenis.on('scroll', e => { vel = e.velocity; if (Math.abs(vel) > .2) dir = vel > 0 ? 1 : -1; });
  new IntersectionObserver(e => tkOn = e[0].isIntersecting).observe(tk.parentElement);
  gsap.ticker.add(() => {
    if (!tkOn || reduce || document.hidden) return;
    x -= dir * (1 + Math.min(Math.abs(vel) * .6, 14)); vel *= .92;
    const h = half(); if (x <= -h) x += h; if (x > 0) x -= h;
    tk.style.transform = `translate3d(${x}px,0,0)`;
  });

  /* media-query-gated effects */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    /* red wipe */
    gsap.timeline({ scrollTrigger:{ trigger:'#wipe', start:'top top', end:'+=100%', pin:true, scrub:true } })
      .fromTo('#wipe-panel', { clipPath:'inset(100% 0% 0% 0%)' }, { clipPath:'inset(0% 0% 0% 0%)', ease:'none' })
      .to('#wipe-panel', { clipPath:'inset(0% 0% 100% 0%)', ease:'none' }, '+=.6');
    /* pinned horizontal work */
    const track = $('#track'), cnum = $('#cnum');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, { x:() => -dist(), ease:'none', scrollTrigger:{ trigger:'#work-pin', start:'top top', end:() => '+=' + dist(), pin:true, scrub:.6, invalidateOnRefresh:true,
      onUpdate:s => { cnum.textContent = String(Math.min(5, Math.floor(s.progress*5)+1)).padStart(2,'0'); } } });
  });
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    /* cover clip reveal + parallax */
    $$('.cover').forEach(c => {
      gsap.fromTo(c, { clipPath:'inset(100% 0 0 0)' }, { clipPath:'inset(0% 0 0 0)', duration:.9, ease:'power3.out', scrollTrigger:{ trigger:c, start:'top 88%', toggleActions:'play none none none' } });
    });
    /* timeline draw + dots */
    gsap.to('#exp-fill', { scaleY:1, ease:'none', scrollTrigger:{ trigger:'#exp-list', start:'top 70%', end:'bottom 70%', scrub:true } });
    $$('.exp').forEach(e => gsap.to(e, { '--s':1, duration:.5, ease:'back.out(3)', scrollTrigger:{ trigger:e, start:'top 70%' } }));
    /* section title mask-ish reveal */
    $$('h2').forEach(h => gsap.from(h, { yPercent:30, opacity:0, duration:.9, ease:'power3.out', scrollTrigger:{ trigger:h, start:'top 88%' } }));
  });
  if (reduce){ $$('.exp').forEach(e => e.style.setProperty('--s',1)); $('#exp-fill').style.transform='scaleY(1)'; }

  /* cover draw-in when visible */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); } }), { threshold:.2 });
  $$('.cover').forEach(c => io.observe(c));
  if (reduce) $$('.cover').forEach(c => c.classList.add('in'));

  /* contact: split letters */
  const tl = $('[data-letters]');
  tl.innerHTML = [...tl.textContent].map(c => c===' ' ? ' ' : `<span class="l">${c}</span>`).join('');

  /* refresh once fonts and images load */
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- cursor + glow ---------- */
if (fine && !reduce){
  document.body.classList.add('has-cursor');
  const cur = $('#cursor'), glow = $('#glow');
  let mx=innerWidth/2, my=innerHeight/2, cx=mx, cy=my, gx=mx, gy=my;
  addEventListener('pointermove', e => { mx=e.clientX; my=e.clientY; });
  gsap.ticker.add(() => {
    if (document.hidden) return;
    cx += (mx-cx)*.2; cy += (my-cy)*.2; gx += (mx-gx)*.05; gy += (my-gy)*.05;
    cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    glow.style.transform = `translate3d(${gx}px,${gy}px,0)`;
  });
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('.panel')));
}

/* ---------- drawer ---------- */
const drawer = $('#drawer'), scrim = $('#scrim');
let cur = -1, lastFocus = null, gi = 0;
function renderDrawer(i){
  const p = PROJECTS[i]; cur = i; gi = 0;
  $('#d-count').textContent = `0${i+1} / 05`;
  $('#d-tag').textContent = p.tag; $('#d-title').textContent = p.title;
  const n = SHOTS[p.slug] || 0, gal = $('#d-gal');
  const cover = $(`#cv-${p.slug}`).cloneNode(true); cover.removeAttribute('id'); cover.classList.add('in'); cover.style.clipPath = 'none';
  gal.innerHTML = ''; gal.appendChild(cover);
  if (n){
    const show = k => { gal.innerHTML = `<div class="cover"><img src="assets/projects/${p.slug}/shot-${k+1}.webp" width="1600" height="1000" alt="${p.title} screenshot ${k+1}" style="width:100%;height:100%;object-fit:cover"></div><div class="gnav"><button data-g="-1">PREV</button><button data-g="1">NEXT</button></div>`; };
    show(0);
    gal.onclick = e => { const b = e.target.closest('[data-g]'); if (b){ gi = (gi + +b.dataset.g + n) % n; show(gi); } };
  }
  if (!n) gal.insertAdjacentHTML('beforeend','<p class="mono note">Illustration of what it does · real screenshot coming</p>');
  const sec = (h, c) => c ? `<div class="sect"><h4>${h}</h4>${c}</div>` : '';
  $('#d-body').innerHTML =
    sec('Overview', p.overview && `<p>${p.overview}</p>`) +
    sec('My role', p.role && `<p>${p.role}</p>`) +
    sec('What I built', p.built.length && `<ul>${p.built.map(b=>`<li>${b}</li>`).join('')}</ul>`) +
    sec('Stack', `<ul class="stackl">${p.stack.map(s=>`<li>${s}</li>`).join('')}</ul>`);
  const pr = PROJECTS[(i+4)%5], nx = PROJECTS[(i+1)%5];
  $('#d-prev').innerHTML = `<small>← Previous</small>${pr.title}`; $('#d-next').innerHTML = `<small>Next →</small>${nx.title}`;
  $('#d-prev').onclick = () => openProject((i+4)%5); $('#d-next').onclick = () => openProject((i+1)%5);
}
function openProject(i, fromHash){
  const wasOpen = drawer.classList.contains('on');
  if (!wasOpen) lastFocus = document.activeElement;
  renderDrawer(i);
  drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden','false'); drawer.scrollTop = 0;
  if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';
  if (!fromHash) history.replaceState(null,'','#work/' + PROJECTS[i].slug);
  setTimeout(() => $('#close').focus(), 50);
}
function closeDrawer(){
  drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden','true');
  if (lenis) lenis.start(); else document.body.style.overflow = '';
  history.replaceState(null,'','#work');
  if (lastFocus) lastFocus.focus();
}
$$('.panel').forEach(p => p.addEventListener('click', () => openProject(PROJECTS.findIndex(x => x.slug === p.dataset.slug))));
$('#close').addEventListener('click', closeDrawer); scrim.addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => {
  if (!drawer.classList.contains('on')) return;
  if (e.key === 'Escape') closeDrawer();
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ const b = $('[data-g="' + (e.key==='ArrowRight'?1:-1) + '"]', drawer); if (b) b.click(); }
  if (e.key === 'Tab'){
    const f = $$('button, [href], [tabindex]:not([tabindex="-1"])', drawer).filter(x => !x.disabled);
    if (!f.length) return; const a = f[0], z = f[f.length-1];
    if (e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); }
  }
});
function fromHash(){
  const m = location.hash.match(/^#work\/([\w-]+)/); if (!m) return;
  const i = PROJECTS.findIndex(p => p.slug === m[1]); if (i > -1) openProject(i, true);
}

/* ---------- skills physics ---------- */
(function(){
  const arena = $('#arena'), chips = $$('.chip', arena), floorEl = $('#floor');
  if (reduce || !fine) { floorEl.textContent = String(chips.length).padStart(2,'0'); return; }
  let started = false, on = false, bodies = [], W, H, drag = null;
  const G = .55, R = .55;
  function start(){
    arena.classList.remove('static'); W = arena.clientWidth; H = arena.clientHeight;
    bodies = chips.map((el,i) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const cols = Math.max(2, Math.floor((W - 24) / 140));
      const colX = ((i % cols) + 0.5) * ((W - 24) / cols) - w / 2 + (Math.random() - .5) * 24;
      return { el, w, h, x: Math.max(4, Math.min(W - w - 4, colX)), y: -50 - Math.floor(i / cols) * 62 - (i % 2) * 18, vx:(Math.random()-.5)*2.5, vy:0, resting:false };
    });
    started = true;
  }
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on && !started) start(); }).observe(arena);
  gsap.ticker.add(() => {
    if (!started || !on || document.hidden) return;
    bodies.forEach(b => {
      b.resting = false;
      if (b === drag) return;
      b.vy += G; b.x += b.vx; b.y += b.vy;
      if (b.x < 0){ b.x = 0; b.vx *= -R; } if (b.x + b.w > W){ b.x = W - b.w; b.vx *= -R; }
      if (b.y + b.h > H){ b.y = H - b.h; b.vy *= -R; b.vx *= .92; if (Math.abs(b.vy) < 1.2) b.vy = 0; b.resting = true; }
    });
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i], b = bodies[j];
          const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
          if (ox <= 0 || oy <= 0) continue;
          if (oy <= ox) {
            const top = (a.y + a.h * .5 < b.y + b.h * .5) ? a : b;
            const bot = top === a ? b : a;
            if (top === drag) { bot.y += oy; bot.vy = Math.max(bot.vy, 1); }
            else if (bot === drag || bot.resting || bot.y + bot.h >= H - 2) {
              top.y -= oy;
              if (top.vy > 0) top.vy = Math.abs(top.vy) < 1.4 ? 0 : -top.vy * .35;
              top.vx *= .88;
              top.resting = true;
            } else {
              top.y -= oy * .5; bot.y += oy * .5;
              const avgVy = (top.vy + bot.vy) * .5;
              top.vy = avgVy - Math.abs(top.vy - bot.vy) * .2;
              bot.vy = avgVy + Math.abs(top.vy - bot.vy) * .2;
            }
          } else {
            const left = (a.x + a.w * .5 < b.x + b.w * .5) ? a : b;
            const right = left === a ? b : a;
            if (left === drag) { right.x = Math.min(W - right.w, right.x + ox); right.vx = Math.max(right.vx, 2); }
            else if (right === drag) { left.x = Math.max(0, left.x - ox); left.vx = Math.min(left.vx, -2); }
            else {
              left.x = Math.max(0, left.x - ox * .5);
              right.x = Math.min(W - right.w, right.x + ox * .5);
              const tmp = left.vx; left.vx = right.vx * R; right.vx = tmp * R;
            }
          }
        }
      }
      bodies.forEach(b => {
        if (b.x < 0) b.x = 0; if (b.x + b.w > W) b.x = W - b.w;
        if (b.y + b.h > H){ b.y = H - b.h; b.resting = true; }
      });
    }
    let down = 0;
    bodies.forEach(b => {
      if (b.resting || b.y + b.h >= H - 2) down++;
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px,0)`;
    });
    floorEl.textContent = String(down).padStart(2,'0');
  });
  arena.addEventListener('pointerdown', e => {
    const b = bodies.find(x => x.el === e.target.closest('.chip')); if (!b) return;
    drag = b; b.vx = b.vy = 0; b.px = e.clientX; b.py = e.clientY; b.el.setPointerCapture(e.pointerId);
  });
  arena.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
    drag.x = Math.max(0, Math.min(W-drag.w, drag.x+dx)); drag.y = Math.max(0, Math.min(H-drag.h, drag.y+dy));
    drag.vx = dx; drag.vy = dy; drag.px = e.clientX; drag.py = e.clientY;
  });
  const up = () => { drag = null; }; arena.addEventListener('pointerup', up); arena.addEventListener('pointercancel', up);
  addEventListener('resize', () => { if (started){ W = arena.clientWidth; H = arena.clientHeight; } });
})();

/* ---------- receipt ---------- */
const toast = $('#toast');
function showToast(){ gsap.fromTo(toast, { opacity:0, y:40 }, { opacity:1, y:0, duration:.4, ease:'power3.out' }); gsap.to(toast, { opacity:0, y:40, delay:1.4, duration:.4 }); }
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const map = { email: CONFIG.email, phone: CONFIG.phone, discord: CONFIG.discord };
  const v = map[b.dataset.copy] || '';
  try { await navigator.clipboard.writeText(v); } catch(e){}
  showToast();
}));
function printReceipt(){
  if (reduce) return;
  gsap.fromTo('#receipt .rh, #receipt .rl, #receipt .rbtn', { clipPath:'inset(0 0 100% 0)', y:-10, opacity:0 }, { clipPath:'inset(0 0 0% 0)', y:0, opacity:1, stagger:.14, duration:.5, ease:'power3.out' });
}
$('#reprint').addEventListener('click', printReceipt);
if (!reduce && window.ScrollTrigger) ScrollTrigger_safe(() => ScrollTrigger.create({ trigger:'#receipt', start:'top 80%', once:true, onEnter:printReceipt }));
function ScrollTrigger_safe(fn){ addEventListener('DOMContentLoaded', () => setTimeout(fn, 0)); }

/* ---------- mascot ---------- */
(function(){
  const m = $('#mascot'); let ox=0, oy=0, x=0, y=0, d=false;
  m.addEventListener('pointerdown', e => { d=true; ox=e.clientX-x; oy=e.clientY-y; m.setPointerCapture(e.pointerId); });
  m.addEventListener('pointermove', e => { if(!d) return; x=e.clientX-ox; y=e.clientY-oy; m.style.transform=`translate(${x}px,${y}px)`; });
  m.addEventListener('pointerup', () => { d=false; if(!reduce) gsap.to(m, { x:0, y:0, duration:.9, ease:'elastic.out(1,.5)', onUpdate(){ x=gsap.getProperty(m,'x'); y=gsap.getProperty(m,'y'); } }); });
  m.setAttribute('tabindex','-1');
})();

/* ---------- boot ---------- */
if (window.gsap && window.ScrollTrigger){ init(); fromHash(); }
else { $('#curtain').classList.add('off'); $$('.scr').forEach(e => e.textContent = e.dataset.t); $$('.cover').forEach(c => c.classList.add('in')); $$('.scrub .w').forEach(w => w.style.opacity = 1); }
