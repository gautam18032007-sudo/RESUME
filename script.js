(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);

  /* ---------- project content (facts only, taken from the repos) ---------- */
  // role: leave '' to hide "My role" until you confirm it. See TO CONFIRM note in index.html.
  const PROJECTS = [
    {
      slug: 'zenzebra-sales-crm', title: 'ZenZebra Sales CRM', url: 'sales-crm', tags: ['CRM', 'Dashboard'],
      shots: ['cover.webp', 'shot-1.webp'],
      cap: 'Dashboard screenshot from the ZenZebra Sales CRM repository.',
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
      slug: 'contract-generator', title: 'Contract Generator', url: 'contract-tool', tags: ['Automation', 'Documents'],
      shots: ['cover.webp', 'shot-1.webp', 'shot-2.webp'],
      cap: 'Certificate templates from the Contract Generator repository.',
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
      slug: 'zz-barcode', title: 'ZZ Barcode', url: 'label-editor', tags: ['Tooling', 'Print'],
      shots: ['cover.webp', 'shot-1.webp'],
      cap: 'Label sheet editor mockup from the ZZ Barcode repository.',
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
      slug: 'website-contact-scraper', title: 'Contact Scraper', url: 'scraper.py', tags: ['Python', 'Data'],
      shots: ['cover.webp', 'shot-1.webp', 'shot-2.webp', 'shot-3.webp'],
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
      slug: 'folder-inventory-scanner', title: 'Folder Scanner', url: 'folder_scanner.py', tags: ['Python', 'Utility'],
      shots: ['cover.webp', 'shot-1.webp'],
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
    catch { const t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch { } t.remove(); }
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
  const portraitSlot = $('#portrait-slot'), portraitImg = $('#portrait-img');
  if (portraitSlot && portraitImg && portraitSlot.dataset.portraitAvailable === 'true') {
    portraitImg.src = portraitImg.dataset.src;
    portraitSlot.hidden = false;
  }

  /* mobile menu */
  const menuBtn = $('#menu-btn'), links = $('#links');
  const setMenu = (open) => { links.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !RM) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGSAP) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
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
    const fitCover = p.slug === 'website-contact-scraper';
    const list = (p.shots && p.shots.length) ? p.shots : ['cover.webp'];
    slides = list.map((file) => ({ src: imgBase(p.slug) + file, fit: fitCover }));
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
    $('#d-url').textContent = p.url;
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
    setTimeout(() => { overlay.hidden = true; }, 500);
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

  /* ---------- animation ---------- */
  if (!hasGSAP || RM) return;
  gsap.registerPlugin(ScrollTrigger);

  function wrapText(root, makeSpan) {
    const out = [];
    (function walk(node) {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            const { outer, inner } = makeSpan(t); frag.appendChild(outer); out.push(inner);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    })(root);
    return out;
  }
  const maskSpan = (t) => { const o = document.createElement('span'); o.className = 'ww'; const i = document.createElement('span'); i.className = 'wi'; i.textContent = t; o.appendChild(i); return { outer: o, inner: i }; };
  const plainSpan = (t) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; return { outer: s, inner: s }; };

  // progress bar
  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  // hero entrance + gentle exit
  gsap.from('.hero .mi', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 0.1 });
  gsap.from(['.eyebrow', '.hero-lede', '.glance', '.cta'], { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.5 });
  gsap.to('.hero-in', { yPercent: -8, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // headings: words rise out of a mask
  $$('.split').forEach((h) => {
    const words = wrapText(h, maskSpan);
    gsap.from(words, { yPercent: 115, duration: 0.9, ease: 'power3.out', stagger: 0.05, scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  // about paragraph lights up word by word
  const fill = $('#fill');
  const fw = wrapText(fill, plainSpan);
  gsap.fromTo(fw, { opacity: 0.18 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: fill, start: 'top 82%', end: 'bottom 50%', scrub: true } });
  gsap.from('.chips li', { y: 16, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out', scrollTrigger: { trigger: '.chips', start: 'top 90%' } });

  // ticker reacts to scroll speed and direction
  const tk = $('#ticker'); let tx = 0, dir = -1, last = window.scrollY;
  gsap.ticker.add(() => {
    const y = window.scrollY, v = y - last; last = y;
    if (Math.abs(v) > 0.5) dir = v > 0 ? -1 : 1;
    tx += dir * (1.1 + Math.min(Math.abs(v) * 0.35, 22));
    const half = tk.scrollWidth / 2; if (tx <= -half) tx += half; if (tx > 0) tx -= half;
    tk.style.transform = `translate3d(${tx}px,0,0)`;
  });

  // work: pinned horizontal scroll on desktop, plain stack on mobile
  const work = $('#work'), pin = $('#work-pin'), track = $('#track'), panels = $$('.panel');
  const wc = $('#wc'); let shown = 1;
  const setCount = (n) => { if (n !== shown) { shown = n; wc.textContent = String(n).padStart(2, '0'); } };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    work.classList.add('hs');
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: (self) => setCount(Math.min(panels.length, Math.round(self.progress * (panels.length - 1)) + 1))
      }
    });
    panels.forEach((p, i) => {
      if (i === 0) { gsap.delayedCall(0.2, () => p.classList.add('in')); return; }
      ScrollTrigger.create({ trigger: p, containerAnimation: tween, start: 'left 78%', once: true, onEnter: () => p.classList.add('in') });
    });
    return () => { work.classList.remove('hs'); panels.forEach((p) => p.classList.remove('in')); setCount(1); };
  });
  mm.add('(max-width: 899px)', () => {
    panels.forEach((p) => {
      gsap.from($('.frame', p), { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 80%' } });
    });
  });

  // experience: red line draws as you scroll
  gsap.to('#tl-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  $$('.tl-dot').forEach((d) => gsap.from(d, { scale: 0, duration: 0.5, ease: 'back.out(2)', scrollTrigger: { trigger: d, start: 'top 80%' } }));
  gsap.from('.card', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.side', start: 'top 85%' } });

  // contact rows slide in
  gsap.from('.c-list li', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.c-list', start: 'top 85%' } });

  // nav highlight
  ['about', 'work', 'experience', 'contact'].forEach((id) => {
    const a = $(`.links a[href="#${id}"]`);
    ScrollTrigger.create({ trigger: '#' + id, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => a.classList.toggle('active', s.isActive) });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();