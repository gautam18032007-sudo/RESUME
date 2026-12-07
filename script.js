(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);

  /* ---------- project content (facts only, taken from the repos) ---------- */
  // shots: how many extra images exist as assets/projects/<slug>/shot-N.webp. Raise it after you add more.
  // role: leave '' to hide "My role" until you confirm it. See TO CONFIRM note in index.html.
  const PROJECTS = [
    {
      slug: 'zenzebra-sales-crm', shots: 0, title: 'ZenZebra Sales CRM', url: 'sales-crm', tags: ['CRM', 'Dashboard'],
      cap: 'The app is login-protected, so this is the sign-in screen. Add a dashboard screenshot as shot-1.webp.',
      overview: 'A sales dashboard for ZenZebra’s stores. Sales data comes in from Excel uploads and from Odoo, is stored in a Neon Postgres database, and is shown through filters, comparisons and analytics pages.',
      role: '',
      built: [
        'Two data paths feeding one analytics layer: Excel uploads through a staging table, and an Odoo sync with webhooks plus an always-on worker.',
        'Data-truth audits that compare Excel, Odoo and database totals.',
        'Dashboard areas for sales, inventory, customer retention, finance and CRM.'
      ],
      stack: ['Next.js', 'TypeScript', 'Neon Postgres', 'Odoo', 'TanStack Query', 'Zustand']
    },
    {
      slug: 'contract-generator', shots: 2, title: 'Contract Generator', url: 'contract-tool', tags: ['Automation', 'Documents'],
      cap: 'Proforma invoice module and dashboard, running locally. The last image is the certificate template the tool fills in.',
      overview: 'An internal ZenZebra tool that generates contracts and documents. It reads party details from Google Sheets, fills DOCX templates, converts them to PDF and keeps a numbered history of everything generated.',
      role: '',
      built: [
        'Modules for brand contracts, employee contracts, certificates, letters of recommendation and proforma invoices.',
        'A template engine that replaces placeholders inside DOCX files, including pronouns by gender.',
        'PF and CTC salary breakup that matches the reference Excel sheet to the rupee.',
        'Sequential contract numbers and a JSON history, with no database and no login.',
        'Moved over from an earlier Python and Tkinter desktop app.'
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'Google Sheets', 'Gotenberg']
    },
    {
      slug: 'zz-barcode', shots: 1, title: 'ZZ Barcode', url: 'label-editor', tags: ['Tooling', 'Print'],
      cap: 'The label editor running locally with sample products I added by hand.',
      overview: 'A web-based barcode label generator. You build a print-ready A4 label sheet in the browser, put products on the labels and print on an ordinary printer.',
      role: '',
      built: [
        'Manual mode (name, barcode, SKU), Excel import, and an optional Odoo 17 product search.',
        'A label sheet editor with multi-select, fill actions, undo and redo.',
        'Barcodes drawn with jsbarcode, with A4 presets and a print-risk check.',
        'English and Spanish pages with localized SEO metadata.'
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'jsbarcode', 'next-intl', 'Odoo']
    },
    {
      slug: 'website-contact-scraper', shots: 2, title: 'Contact Scraper', url: 'scraper.py', tags: ['Python', 'Data'],
      cap: 'Terminal run and code screenshots from the Athens Python task.',
      overview: 'A Python scraper that takes one or many websites and collects publicly listed contact and company details. Results go into a PostgreSQL table and a styled Excel file.',
      role: 'Built for the Athens Python task.',
      built: [
        'Finds contact, about and similar pages when the homepage has no details.',
        'Extracts emails, phone numbers, addresses and social links with BeautifulSoup, regex and JSON-LD.',
        'Retries failed requests with backoff, logs every run, and keeps going if the database is down.',
        'Unit tests for the extractors.'
      ],
      stack: ['Python', 'BeautifulSoup', 'pandas', 'PostgreSQL', 'openpyxl']
    },
    {
      slug: 'folder-inventory-scanner', shots: 0, title: 'Folder Scanner', url: 'folder_scanner.py', tags: ['Python', 'Utility'],
      cap: 'Real output from running the script on the sample data in the repo.',
      overview: 'Scans a folder, or the contents of a zip file without extracting it, and writes an inventory of the files it finds: path, extension and size.',
      role: 'Author. Written for the Athens Python task, June 2026.',
      built: [
        'Optional filters by extension and minimum size.',
        'Writes output.csv, report.txt and a log file for every run.',
        'Prints a summary by folder, category and extension.',
        'Opens a native folder picker, or runs from the command line with --path.'
      ],
      stack: ['Python', 'Standard library', 'Tkinter']
    }
  ];

  /* ---------- small helpers ---------- */
  const toast = $('#toast');
  let toastT;
  const showToast = (msg) => {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 1600);
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove(); }
    showToast('Copied');
  }));
  $('#yr').textContent = new Date().getFullYear();

  const status = document.body.dataset.status;
  if (status) { const s = $('#status'); s.textContent = status; s.hidden = false; }

  const resume = $('#resume-btn');
  if (resume.dataset.resumeAvailable !== 'true') {
    resume.removeAttribute('href'); resume.removeAttribute('download');
    resume.setAttribute('aria-disabled', 'true'); resume.textContent = 'Resume coming soon';
  }

  /* mobile menu */
  const menuBtn = $('#menu-btn'), links = $('#links');
  const setMenu = (open) => { links.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));

  let lenis = null;
  let scrollVelocity = 0;
  let scrollDirection = -1;
  if (hasGSAP && window.Lenis && !RM) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
    lenis.on('scroll', (e) => {
      scrollVelocity = e.velocity || 0;
      if (e.direction) scrollDirection = e.direction > 0 ? -1 : 1;
      ScrollTrigger.update();
    });
    gsap.ticker.add((t) => { if (!document.hidden) lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[data-nav]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const el = id && id.startsWith('#') && $(id);
    if (!el) return;
    e.preventDefault(); setMenu(false);
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 }); else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }));

  /* ---------- case-study drawer ---------- */
  const drawer = $('#drawer'), overlay = $('#overlay');
  let cur = -1, slide = 0, slides = [], lastFocus = null;
  const imgBase = (slug) => `assets/projects/${slug}/`;

  function buildSlides(p) {
    slides = [{ src: imgBase(p.slug) + 'cover.webp' }];
    const fitCover = p.slug === 'website-contact-scraper' || p.slug === 'folder-inventory-scanner';
    slides[0].fit = fitCover;
    for (let n = 1; n <= p.shots; n++) slides.push({ src: imgBase(p.slug) + `shot-${n}.webp`, fit: fitCover });
  }
  function renderStage() {
    const s = slides[slide]; if (!s) return;
    const p = PROJECTS[cur];
    $('#d-stage').innerHTML = `<img src="${s.src}" alt="${p.title}, screenshot ${slide + 1}" width="1600" height="1000" class="${s.fit ? 'fit' : ''}">`;
    renderDots();
  }
  function renderDots() {
    const box = $('#d-dots'); box.innerHTML = '';
    if (slides.length < 2) return;
    slides.forEach((_, i) => {
      const b = document.createElement('button'); b.setAttribute('aria-label', `Image ${i + 1}`);
      if (i === slide) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', () => { slide = i; renderStage(); });
      box.appendChild(b);
    });
  }
  function renderProject(i) {
    cur = i; slide = 0;
    const p = PROJECTS[i];
    $('#d-count').textContent = `${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    $('#d-title').textContent = p.title;
    $('#d-cap').textContent = p.cap;
    $('#d-tags').innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');
    const sec = [];
    sec.push(`<div class="d-sec"><h4>Overview</h4><p>${p.overview}</p></div>`);
    if (p.role) sec.push(`<div class="d-sec"><h4>My role</h4><p>${p.role}</p></div>`);
    if (p.built.length) sec.push(`<div class="d-sec"><h4>What it does</h4><ul>${p.built.map((b) => `<li>${b}</li>`).join('')}</ul></div>`);
    sec.push(`<div class="d-sec"><h4>Stack</h4><div class="d-chips">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div></div>`);
    $('#d-sections').innerHTML = sec.join('');
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
    $('#d-prev-t').textContent = prev.title; $('#d-next-t').textContent = next.title;
    buildSlides(p); renderStage();
    $('.d-body').scrollTop = 0;
  }
  function openProject(slug, push = true) {
    const i = PROJECTS.findIndex((p) => p.slug === slug); if (i < 0) return;
    const wasOpen = drawer.classList.contains('open');
    renderProject(i);
    if (!wasOpen) {
      lastFocus = document.activeElement;
      overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add('show'));
      drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lock'); if (lenis) lenis.stop();
      setTimeout(() => $('#d-close').focus(), 50);
    }
    if (push) history.replaceState(null, '', '#work/' + slug);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); overlay.classList.remove('show');
    setTimeout(() => { overlay.hidden = true; }, 450);
    document.body.classList.remove('lock'); if (lenis) lenis.start();
    history.replaceState(null, '', '#work');
    if (lastFocus) lastFocus.focus();
  }
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => openProject(b.dataset.open)));
  $('#d-close').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  $('#d-prev').addEventListener('click', () => openProject(PROJECTS[(cur - 1 + PROJECTS.length) % PROJECTS.length].slug));
  $('#d-next').addEventListener('click', () => openProject(PROJECTS[(cur + 1) % PROJECTS.length].slug));
  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') closeDrawer();
    else if (e.key === 'ArrowRight' && slides.length > 1) { slide = (slide + 1) % slides.length; renderStage(); }
    else if (e.key === 'ArrowLeft' && slides.length > 1) { slide = (slide - 1 + slides.length) % slides.length; renderStage(); }
    else if (e.key === 'Tab') {
      const f = $$('button, a[href]', drawer).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  const fromHash = () => { const m = location.hash.match(/^#work\/([\w-]+)/); if (m) openProject(m[1], false); };
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- nav shadow & active link ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const ids = ['work', 'about', 'experience', 'contact'];
  const mark = () => {
    const y = window.scrollY + window.innerHeight * 0.4; let c = '';
    ids.forEach((id) => { const el = $('#' + id); if (el && el.offsetTop <= y) c = id; });
    ids.forEach((id) => $(`.links a[href="#${id}"]`).classList.toggle('active', id === c));
  };
  window.addEventListener('scroll', mark, { passive: true }); mark();

  /* ---------- mouse pointer ring + magnetic controls ---------- */
  const ring = $('#cursor');
  if (ring && !RM && FINE) {
    const dot = $('span', ring);
    let x = -100, y = -100, cx = x, cy = y, cursorRaf = null;
    window.addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY; ring.classList.add('on');
      const t = e.target.closest ? e.target : document.body;
      const onShot = t.closest('.shot');
      const onLink = t.closest('a, button, .copy');
      ring.classList.toggle('view', !!onShot);
      ring.classList.toggle('link', !!onLink && !onShot);
      dot.textContent = onShot ? 'View' : '';
    }, { passive: true });
    document.addEventListener('mouseleave', () => ring.classList.remove('on'));

    const loop = () => {
      if (document.hidden) { cursorRaf = null; return; }
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      ring.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      cursorRaf = requestAnimationFrame(loop);
    };
    const startCursor = () => { if (!cursorRaf && !document.hidden) cursorRaf = requestAnimationFrame(loop); };
    startCursor();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startCursor(); });

    document.addEventListener('click', (e) => {
      const shot = e.target.closest && e.target.closest('.shot');
      if (shot) { const b = shot.closest('.pcard').querySelector('[data-open]'); if (b) b.click(); }
    });

    $$('.magnetic').forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic || '0.14');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const ox = (e.clientX - (r.left + r.width / 2)) * strength;
        const oy = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate3d(${ox.toFixed(1)}px,${oy.toFixed(1)}px,0)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- velocity ticker (pauses when offscreen or hidden) ---------- */
  const tickerWrap = $('#ticker-wrap'), ticker = $('#ticker');
  if (tickerWrap && ticker && !RM) {
    let tx = 0, tickOn = false, tickRaf = null;
    const runTicker = () => {
      if (document.hidden || !tickOn) { tickRaf = null; return; }
      const half = ticker.scrollWidth / 2;
      if (half > 0) {
        const boost = Math.min(Math.abs(scrollVelocity) * 0.25, 10);
        tx += scrollDirection * (1.1 + boost);
        if (tx <= -half) tx += half;
        if (tx > 0) tx -= half;
        ticker.style.transform = `translate3d(${tx.toFixed(1)}px,0,0)`;
      }
      tickRaf = requestAnimationFrame(runTicker);
    };
    const startTicker = () => { if (!tickRaf && tickOn && !document.hidden) tickRaf = requestAnimationFrame(runTicker); };
    new IntersectionObserver((es) => { tickOn = es[0].isIntersecting; if (tickOn) startTicker(); }, { threshold: 0 }).observe(tickerWrap);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startTicker(); });
  }

  /* ---------- details drawer: progress line and reveal while scrolling ---------- */
  const dBody = $('.d-body'), dProg = $('#d-prog'), dSecs = $('#d-sections');
  if (dBody && dProg) {
    dBody.addEventListener('scroll', () => {
      const m = dBody.scrollHeight - dBody.clientHeight;
      dProg.style.transform = `scaleX(${m > 0 ? dBody.scrollTop / m : 0})`;
    }, { passive: true });
  }
  if (!RM && 'IntersectionObserver' in window && dBody && dSecs) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: dBody, threshold: 0.12 });
    new MutationObserver(() => {
      dBody.scrollTop = 0; if (dProg) dProg.style.transform = 'scaleX(0)';
      $$('.d-sec', dSecs).forEach((el) => { if (!el.classList.contains('js-rv')) { el.classList.add('js-rv'); io.observe(el); } });
    }).observe(dSecs, { childList: true });
  }

  /* ---------- scroll effects ---------- */
  if (!hasGSAP || RM) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  // hero entrance & subtle scroll parallax
  gsap.from('.hero-text > *', { y: 24, opacity: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out', delay: 0.1 });
  gsap.from('.hero-bg', { scale: 1.08, duration: 1.6, ease: 'power2.out' });
  gsap.to('.hero-bg', { yPercent: 10, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-text', { y: -56, opacity: 0.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: '52% top', end: 'bottom top', scrub: true } });

  // section titles + red bar draw
  $$('.sec-title').forEach((t) => {
    gsap.from(t, { y: 30, opacity: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
    gsap.fromTo(t, { '--bar': 0 }, { '--bar': 1, duration: 0.85, delay: 0.2, ease: 'power2.out', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
  });

  // projects: clip-path reveal + text stagger
  $$('.pcard').forEach((c) => {
    const shot = $('.shot', c);
    gsap.fromTo(shot, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.inOut', scrollTrigger: { trigger: c, start: 'top 82%', once: true } });
    gsap.from([...$$('.pc-text > *', c), $('figcaption', c)], { y: 24, opacity: 0, duration: 0.75, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 78%', once: true } });
  });

  // about: scrubbed word-by-word highlight + skill boxes & portrait card
  const fill = $('#fill');
  if (fill) {
    const words = fill.textContent.trim().split(/\s+/);
    fill.innerHTML = words.map((w) => `<span class="fw">${w}</span>`).join(' ');
    gsap.fromTo('.fw', { opacity: 0.25 }, { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: fill, start: 'top 82%', end: 'bottom 52%', scrub: true } });
  }
  gsap.from('.skill-box', { y: 20, opacity: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.skill-groups', start: 'top 86%', once: true } });
  gsap.from('.about-card', { y: 24, opacity: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '.about-card', start: 'top 84%', once: true } });

  // experience: red timeline draws itself + popping dots + info cards
  gsap.to('#tl-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 76%', end: 'bottom 62%', scrub: 0.35 } });
  $$('.tl-dot').forEach((d) => gsap.from(d, { scale: 0, duration: 0.45, ease: 'back.out(2)', scrollTrigger: { trigger: d, start: 'top 80%', once: true } }));
  gsap.from('.jobs li', { x: -24, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.jobs', start: 'top 82%', once: true } });
  gsap.from('.info-card', { y: 24, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.exp-cards', start: 'top 84%', once: true } });

  // contact rows
  gsap.from('.c-list li', { y: 20, opacity: 0, duration: 0.65, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '.c-list', start: 'top 88%', once: true } });

  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
