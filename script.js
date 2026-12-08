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
      slug: 'zenzebra-sales-crm', shots: 0, title: 'ZenZebra Sales CRM', kicker: 'CRM Dashboard', url: 'sales-crm', tags: ['CRM', 'Dashboard'],
      cap: 'Nothing hidden: inspect the live login screen inside.',
      quoteLabel: 'Built with Next.js & Postgres',
      quote: '\u201cReconciles store sales totals across Excel uploads and Odoo webhooks.\u201d',
      lines: [
        'Ingests daily store sales from Excel workbooks and Odoo sync.',
        'Writes reconciled metrics into a Neon Postgres database.',
        'Exposes protected audit pages to match source totals.'
      ],
      wm: '<rect x="10" y="14" width="60" height="52" rx="8" stroke="currentColor" stroke-width="1.35"/><path d="M22 48V36M35 48V28M48 48V38M61 48V24" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>',
      overview: 'A sales dashboard for ZenZebra\u2019s stores. Sales data comes in from Excel uploads and from Odoo, is stored in a Neon Postgres database, and is shown through filters, comparisons and analytics pages.',
      role: '',
      built: [
        'Two data paths feeding one analytics layer: Excel uploads through a staging table, and an Odoo sync with webhooks plus an always-on worker.',
        'Data-truth audits that compare Excel, Odoo and database totals.',
        'Dashboard areas for sales, inventory, customer retention, finance and CRM.'
      ],
      stack: ['Next.js', 'TypeScript', 'Neon Postgres', 'Odoo', 'TanStack Query', 'Zustand']
    },
    {
      slug: 'contract-generator', shots: 2, title: 'Contract Generator', kicker: 'Document Pipeline', url: 'contract-tool', tags: ['Automation', 'Documents'],
      cap: 'Real workspace & certificate template screenshots inside.',
      quoteLabel: 'Built with Next.js & Sheets',
      quote: '\u201cFills DOCX contract templates and keeps sequential PDF numbering.\u201d',
      lines: [
        'Reads vendor and employee fields straight from Google Sheets.',
        'Fills DOCX agreement templates and exports ready PDFs.',
        'Keeps sequential reference numbering and full history.'
      ],
      wm: '<path d="M20 12h28l14 14v42H20V12Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M48 12v14h14M28 38h24M28 48h16" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>',
      overview: 'An internal ZenZebra tool that generates contracts and documents. It reads party details from Google Sheets, fills DOCX templates, converts them to PDF and keeps a numbered history of everything generated.',
      role: '',
      built: [
        'Modules for brand contracts, employee contracts, certificates, letters of recommendation and proforma invoices.',
        'A template engine that replaces placeholders inside DOCX files, including pronouns by gender.',
        'PF and CTC salary breakup that matches the reference Excel sheet to the rupee.',
        'Sequential contract numbers and a JSON history, with no database and no login.',
        'Moved over from an earlier Python desktop app.'
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'Google Sheets']
    },
    {
      slug: 'zz-barcode', shots: 1, title: 'ZZ Barcode', kicker: 'Label Tooling', url: 'label-editor', tags: ['Tooling', 'Print'],
      cap: 'Local browser label editor screenshots inside.',
      quoteLabel: 'Built with jsbarcode & Odoo',
      quote: '\u201cComposes calibrated A4 SKU sticker sheets on ordinary printers.\u201d',
      lines: [
        'Loads store SKUs manually, via Excel upload, or live Odoo query.',
        'Draws sharp EAN barcodes on calibrated A4 print sheets.',
        'Supports multi-select batch fill, undo/redo, and print checks.'
      ],
      wm: '<rect x="10" y="18" width="60" height="44" rx="6" stroke="currentColor" stroke-width="1.35"/><path d="M20 30v20M26 30v20M31 30v20M39 30v20M44 30v20M51 30v20M58 30v20" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>',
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
      slug: 'website-contact-scraper', shots: 2, title: 'Contact Scraper', kicker: 'Python Automation', url: 'scraper.py', tags: ['Python', 'Data'],
      cap: 'Real terminal & export run screenshots inside.',
      quoteLabel: 'Built with Python & PostgreSQL',
      quote: '\u201cExtracts company contacts cleanly into PostgreSQL and Excel tables.\u201d',
      lines: [
        'Accepts target company websites and crawls public contact pages.',
        'Extracts emails, phones, addresses, and JSON-LD company metadata.',
        'Saves cleaned records into PostgreSQL and styled Excel files.'
      ],
      wm: '<circle cx="40" cy="40" r="24" stroke="currentColor" stroke-width="1.35"/><ellipse cx="40" cy="40" rx="11" ry="24" stroke="currentColor" stroke-width="1.35"/><path d="M16 40h48" stroke="currentColor" stroke-width="1.35"/>',
      overview: 'A Python scraper that takes one or many websites and collects publicly listed contact and company details. Results go into a PostgreSQL table and a styled Excel file.',
      role: 'Built for the Athens Python task.',
      built: [
        'Finds contact, about and similar pages when the homepage has no details.',
        'Extracts emails, phone numbers, addresses and social links with structured parsing, regex and JSON-LD.',
        'Retries failed requests with backoff, logs every run, and keeps going if the database is down.',
        'Unit tests for the extractors.'
      ],
      stack: ['Python', 'pandas', 'PostgreSQL', 'openpyxl']
    },
    {
      slug: 'folder-inventory-scanner', shots: 0, title: 'Folder Scanner', kicker: 'File Utility CLI', url: 'folder_scanner.py', tags: ['Python', 'Utility'],
      cap: 'Terminal inventory run against repository sample files.',
      quoteLabel: 'Built with Python CLI',
      quote: '\u201cIndexes local directories and zip archives into CSV manifests.\u201d',
      lines: [
        'Walks local folders or compressed zip archives without unpacking.',
        'Applies optional filters by file extension and minimum size.',
        'Writes structured CSV inventories, text reports, and run logs.'
      ],
      wm: '<path d="M12 22h22l6 8h28v30H12V22Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M24 44h32M24 52h20" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>',
      overview: 'Scans a folder, or the contents of a zip file without extracting it, and writes an inventory of the files it finds: path, extension and size.',
      role: 'Author. Written for the Athens Python task, June 2026.',
      built: [
        'Optional filters by extension and minimum size.',
        'Writes output.csv, report.txt and a log file for every run.',
        'Prints a summary by folder, category and extension.',
        'Runs from the command line with --path or interactive selection.'
      ],
      stack: ['Python', 'Standard library', 'CSV']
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

  /* mobile menu */
  const menuBtn = $('#menu-btn'), links = $('#links');
  const setMenu = (open) => { links.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  document.addEventListener('click', (e) => { if (links.classList.contains('open') && !e.target.closest('#nav')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('open')) setMenu(false); });

  let lenis = null;
  let scrollVelocity = 0;
  let scrollDirection = -1;
  if (hasGSAP && window.Lenis && !RM && FINE) {
    lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on('scroll', (e) => {
      scrollVelocity = e.velocity || 0;
      if (e.direction) scrollDirection = e.direction > 0 ? -1 : 1;
      ScrollTrigger.update();
    });
    gsap.ticker.add((t) => { if (!document.hidden) lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    let lastNativeY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const dy = y - lastNativeY;
      if (Math.abs(dy) > 1) scrollDirection = dy > 0 ? -1 : 1;
      scrollVelocity = Math.min(Math.abs(dy) * 0.35, 18);
      lastNativeY = y;
    }, { passive: true });
  }
  $$('a[data-nav]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const el = id && id.startsWith('#') && $(id);
    if (!el) return;
    e.preventDefault(); setMenu(false);
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 }); else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }));

  /* ---------- scoped #work left-edge stipple clouds ---------- */
  const workCanvas = $('#work-stipple');
  if (workCanvas && !RM) {
    const ctx = workCanvas.getContext('2d');
    const lobes = [
      { cx: 18, cy: 0.24, rx: 46, ry: 0.09, n: 190 },
      { cx: 34, cy: 0.42, rx: 64, ry: 0.12, n: 260 },
      { cx: 14, cy: 0.60, rx: 44, ry: 0.09, n: 160 }
    ];
    const pts = [];
    lobes.forEach((lobe) => {
      for (let i = 0; i < lobe.n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.pow(Math.random(), 0.72);
        const dx = Math.cos(ang) * rad * lobe.rx + lobe.cx;
        const dy = Math.sin(ang) * rad * lobe.ry + lobe.cy;
        if (dx < -4) continue;
        const isRed = i % 10 === 0;
        const isWine = i % 6 === 0 && !isRed;
        pts.push({
          x: dx,
          y: dy,
          r: isRed ? 1.45 : 0.75 + Math.random() * 1.15,
          ph: Math.random() * Math.PI * 2,
          sp: 0.25 + Math.random() * 0.45,
          col: isRed ? '255,31,45' : isWine ? '114,47,55' : '236,211,181',
          a: (1 - rad * 0.56) * (isRed ? 0.75 : 0.72)
        });
      }
    });
    let cw = 0, ch = 0, wOn = true, wRaf = null;
    const resizeWorkCanvas = () => {
      const sticky = $('.work-sticky') || $('#work');
      const box = sticky.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = 230; ch = Math.max(box.height, 440);
      workCanvas.width = cw * dpr;
      workCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const drawStipple = (t) => {
      if (document.hidden || !wOn) { wRaf = null; return; }
      const s = t * 0.001;
      ctx.clearRect(0, 0, cw, ch);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const x = p.x + Math.sin(s * p.sp + p.ph) * 4.5;
        const y = p.y * ch + Math.cos(s * p.sp + p.ph) * 3.5;
        const alpha = Math.max(0.06, p.a * (0.7 + 0.3 * Math.sin(s * p.sp * 1.4 + p.ph)));
        ctx.fillStyle = `rgba(${p.col},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      wRaf = requestAnimationFrame(drawStipple);
    };
    const startWorkStipple = () => { if (!wRaf && wOn && !document.hidden) wRaf = requestAnimationFrame(drawStipple); };
    resizeWorkCanvas();
    startWorkStipple();
    window.addEventListener('resize', resizeWorkCanvas, { passive: true });
    new IntersectionObserver((es) => { wOn = es[0].isIntersecting; if (wOn) startWorkStipple(); }, { rootMargin: '240px' }).observe($('#work'));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startWorkStipple(); });
  }

  /* ---------- specular light sheen tracking cursor on #fpanel ---------- */
  const fpanelEl = $('#fpanel');
  if (fpanelEl && !RM && FINE) {
    fpanelEl.addEventListener('mousemove', (e) => {
      const r = fpanelEl.getBoundingClientRect();
      fpanelEl.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      fpanelEl.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    }, { passive: true });
    fpanelEl.addEventListener('mouseleave', () => {
      fpanelEl.style.setProperty('--mx', '68%');
      fpanelEl.style.setProperty('--my', '8%');
    });
  }

  /* ---------- fanned project deck (Projects 1-5) + right detail card ---------- */
  const fcards = $$('.fcard');
  const desktopMq = matchMedia('(min-width: 1025px)');
  let sel = 0;
  let isDeckHovered = false;
  let swapTimer = null;

  function applyCardContent(i) {
    const p = PROJECTS[i];
    if (!p) return;

    const wm = $('#fp-wm');
    const lines = $('#fp-lines');
    const stackLabel = $('#fp-stack-label');
    const img = $('#fp-img');
    const sub = $('.fp-sub');
    const pips = $$('#fp-pips button');
    const fitCover = p.slug === 'website-contact-scraper' || p.slug === 'folder-inventory-scanner';

    $('#fp-kicker').textContent = `Project ${String(i + 1).padStart(2, '0')} \u00b7 ${p.kicker}`;
    $('#fp-title').textContent = p.title;
    if (lines) lines.innerHTML = p.lines.map((line) => `<p>${line}</p>`).join('');
    if (wm) wm.innerHTML = p.wm;
    if (stackLabel) stackLabel.textContent = p.quoteLabel;
    $('#fp-stack').textContent = p.quote;
    if (img) {
      img.src = `assets/projects/${p.slug}/cover.webp`;
      img.alt = `${p.title} screenshot`;
      img.classList.toggle('fit', fitCover);
    }
    $('#fp-cap').textContent = p.cap;
    $('#fp-open').dataset.slug = p.slug;
    if (sub) sub.textContent = `${String(i + 1).padStart(2, '0')} of ${String(PROJECTS.length).padStart(2, '0')} \u00b7 case study & gallery`;
    pips.forEach((dot, k) => dot.classList.toggle('on', k === i));
  }

  function selectCard(i, animate = false) {
    if (!fcards.length) return;
    const next = ((i % fcards.length) + fcards.length) % fcards.length;
    const changed = next !== sel;
    sel = next;

    fcards.forEach((c, k) => {
      const on = k === sel;
      c.classList.toggle('on', on);
      c.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    const swapEl = $('#fp-swap');
    if (animate && changed && swapEl && !RM) {
      clearTimeout(swapTimer);
      swapEl.classList.add('is-changing');
      swapTimer = setTimeout(() => {
        applyCardContent(sel);
        swapEl.classList.remove('is-changing');
      }, 120);
    } else {
      applyCardContent(sel);
    }
  }

  const fanEl = $('#fan');
  if (fanEl) {
    fanEl.addEventListener('mouseenter', () => { isDeckHovered = true; });
    fanEl.addEventListener('mouseleave', () => { isDeckHovered = false; });
  }

  function applyCardDeals(progress) {
    if (!fcards.length) return;
    if (!desktopMq.matches || RM || !hasGSAP) {
      fcards.forEach((c) => {
        c.style.setProperty('--deal', '1');
        c.classList.remove('is-hidden');
      });
      return;
    }
    const ranges = [
      [0, 0],
      [0.06, 0.24],
      [0.28, 0.46],
      [0.50, 0.68],
      [0.72, 0.90]
    ];
    let topVisible = 0;
    fcards.forEach((c, k) => {
      if (k === 0) {
        c.style.setProperty('--deal', '1');
        c.classList.remove('is-hidden');
        return;
      }
      const [s, e] = ranges[k];
      const raw = Math.max(0, Math.min(1, (progress - s) / (e - s)));
      const eased = 1 - Math.pow(1 - raw, 3);
      c.style.setProperty('--deal', eased.toFixed(4));
      c.classList.toggle('is-hidden', eased < 0.08);
      if (raw >= 0.35) topVisible = k;
    });
    if (!isDeckHovered && topVisible !== sel) selectCard(topVisible, true);
  }

  function jumpToProject(idx) {
    const track = $('#work-track');
    if (hasGSAP && desktopMq.matches && !RM && track) {
      const stops = [0.02, 0.25, 0.47, 0.69, 0.93];
      const top = track.getBoundingClientRect().top + window.scrollY;
      const dist = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetY = top + dist * (stops[idx] || 0);
      if (lenis) lenis.scrollTo(targetY, { duration: 0.9 });
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }
    selectCard(idx, true);
  }

  $$('#fp-pips button').forEach((btn) => {
    btn.addEventListener('click', () => jumpToProject(Number(btn.dataset.pip)));
  });

  if (hasGSAP && desktopMq.matches && !RM) applyCardDeals(0);
  desktopMq.addEventListener('change', () => {
    applyCardDeals(desktopMq.matches ? 0 : 1);
    if (hasGSAP) ScrollTrigger.refresh();
  });

  fcards.forEach((card, i) => {
    card.addEventListener('mouseenter', () => { if (desktopMq.matches && FINE) selectCard(i, true); });
    card.addEventListener('focus', () => selectCard(i, true));
    card.addEventListener('click', () => {
      if (desktopMq.matches && FINE) {
        if (sel === i) openProject(card.dataset.slug);
        else selectCard(i, true);
      } else {
        selectCard(i, false);
        openProject(card.dataset.slug);
      }
    });
  });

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
  function renderStage() {
    const s = slides[slide]; if (!s) return;
    const p = PROJECTS[cur];
    $('#d-stage').innerHTML = `<img src="${s.src}" alt="${p.title}, screenshot ${slide + 1}" width="1600" height="1000" class="${s.fit ? 'fit' : ''}">`;
    renderDots();
  }
  function renderProject(i) {
    cur = i; slide = 0;
    const p = PROJECTS[i];
    selectCard(i);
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
  function setPageLock(locked) {
    document.documentElement.classList.toggle('lock', locked);
    document.body.classList.toggle('lock', locked);
  }
  function openProject(slug, push = true) {
    const i = PROJECTS.findIndex((p) => p.slug === slug); if (i < 0) return;
    const wasOpen = drawer.classList.contains('open');
    renderProject(i);
    if (!wasOpen) {
      lastFocus = document.activeElement;
      overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add('show'));
      drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
      setPageLock(true); if (lenis) lenis.stop();
      setTimeout(() => $('#d-close').focus(), 50);
    }
    if (push) history.replaceState(null, '', '#work/' + slug);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); overlay.classList.remove('show');
    setTimeout(() => { overlay.hidden = true; }, 450);
    setPageLock(false); if (lenis) lenis.start();
    history.replaceState(null, '', '#work');
    if (lastFocus) lastFocus.focus();
  }
  const dStageEl = $('#d-stage');
  if (dStageEl) {
    let sx = 0, sy = 0;
    dStageEl.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    dStageEl.addEventListener('touchend', (e) => {
      if (slides.length < 2 || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        slide = (slide + (dx < 0 ? 1 : -1) + slides.length) % slides.length;
        renderStage();
      }
    }, { passive: true });
  }
  if ($('#fp-open')) $('#fp-open').addEventListener('click', (e) => openProject(e.currentTarget.dataset.slug));
  if ($('#fp-expand')) $('#fp-expand').addEventListener('click', () => openProject(PROJECTS[sel].slug));
  if ($('#fp-shot-btn')) $('#fp-shot-btn').addEventListener('click', () => openProject(PROJECTS[sel].slug));
  $('#d-close').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  $('#d-prev').addEventListener('click', () => openProject(PROJECTS[(cur - 1 + PROJECTS.length) % PROJECTS.length].slug));
  $('#d-next').addEventListener('click', () => openProject(PROJECTS[(cur + 1) % PROJECTS.length].slug));
  /* ---------- clickable experience & college badge modal ---------- */
  const EXP_DATA = [
    {
      id: 'white-athens',
      kicker: 'Company & Internship',
      title: 'White Athens Software',
      sub: 'AI Intern \u00b7 1 June \u2013 31 July 2026 \u00b7 Remote',
      photo: 'assets/badges/white-athens.png',
      facts: [['Role', 'AI Intern'], ['Dates', '1 June \u2013 31 July 2026'], ['Mode', 'Remote'], ['Official Site', 'whiteathens.com']],
      about: 'White Athens Software is an enterprise AI consulting and engineering company building agentic automation workflows, hybrid retrieval pipelines, and intelligent document processing systems.',
      work: [
        'Worked on Artificial Intelligence, Generative AI, and Intelligent Automation tasks.',
        'Built Python contact scraping scripts writing structured output to PostgreSQL and Excel.',
        'Created directory and ZIP archive inventory utilities generating CSV manifests and logs.'
      ],
      url: 'https://whiteathens.com',
      urlLabel: 'Visit whiteathens.com'
    },
    {
      id: 'zenzebra',
      kicker: 'Company & Internship',
      title: 'ZenZebra (Bohemian Curations Pvt. Ltd.)',
      sub: 'AI Intern \u00b7 29 June \u2013 1 October \u00b7 Okhla, New Delhi',
      photo: 'assets/badges/zenzebra.png',
      facts: [['Role', 'AI Intern'], ['Dates', '29 June \u2013 1 October'], ['Head Office', 'A-11, Okhla Phase I, New Delhi'], ['Official Site', 'zenzebra.in']],
      about: 'ZenZebra runs curated \u201cBreakSpots\u201d micro-stores inside corporate offices, coworking hubs, and fitness venues across India, bringing D2C snack, wellness, and lifestyle brands to physical spaces.',
      work: [
        'Built the ZenZebra Sales CRM dashboard syncing store Excel spreadsheets and Odoo records into Neon Postgres with audit views.',
        'Developed Contract Generator reading Google Sheets rows to fill DOCX agreements and output sequentially numbered PDFs.',
        'Built ZZ Barcode to compose printable A4 barcode label sheets manually, from Excel sheets, or from Odoo.'
      ],
      url: 'https://www.zenzebra.in',
      urlLabel: 'Visit zenzebra.in'
    },
    {
      id: 'overview',
      kicker: 'Developer Profile',
      title: 'Gautam Sharma',
      sub: 'Full-Stack Developer & AI Automation Builder \u00b7 New Delhi',
      photo: 'assets/portrait.webp',
      facts: [['Degree', 'B.Tech CSE (2024\u20132028)'], ['College', 'BMIET, Sonipat'], ['Core Stack', 'Next.js, TypeScript, Python'], ['Code', 'GitHub Repositories']],
      about: 'Most of my hands-on engineering experience comes from replacing repetitive manual tasks\u2014spreadsheet reporting, barcode sheet layout, contract preparation, and site scraping\u2014with reliable internal web tools and CLI scripts.',
      work: [
        'Two internship tracks at White Athens and ZenZebra alongside B.Tech Computer Science studies.',
        'Five documented software builds inspectable directly in the Projects section above.'
      ],
      url: 'https://github.com/gautam18032007-sudo',
      urlLabel: 'View GitHub profile'
    },
    {
      id: 'hireox',
      kicker: 'Company & Role',
      title: 'HireOX.AI',
      sub: 'Frontend Developer \u00b7 2025 \u00b7 Frontend Engineering',
      photo: 'assets/badges/hireox.png',
      facts: [['Role', 'Frontend Developer'], ['Year', '2025'], ['Focus', 'Frontend Engineering'], ['Official Site', 'hireox.in']],
      about: 'AI interview preparation and career tooling platform built around structured mock interview practice, role-tailored prompts, and candidate feedback.',
      work: [
        'Implemented responsive frontend components and interactive UI flows for interview product screens.'
      ],
      url: 'https://hireox.in/',
      urlLabel: 'Visit hireox.in'
    },
    {
      id: 'bmiet',
      kicker: 'College & Degree',
      title: 'B.M. Institute of Engineering & Technology (BMIET)',
      sub: 'B.Tech, Computer Science & Engineering \u00b7 2024 \u2013 2028',
      photo: 'assets/badges/bmiet.png',
      facts: [['Program', 'B.Tech CSE'], ['Duration', '2024 \u2013 2028'], ['Affiliation', 'GGSIPU, Delhi (AICTE Approved)'], ['Campus', 'Sonipat, Haryana (Delhi-NCR)']],
      about: 'Established in 1999, Bhagwan Mahaveer Institute of Engineering & Technology (BMIET) is an AICTE-approved engineering institute in Sonipat affiliated with Guru Gobind Singh Indraprastha University (GGSIPU), Delhi.',
      work: [
        'Pursuing B.Tech in Computer Science & Engineering across computing labs and technical curriculum.',
        'Campus academic alliances include AWS Educate, IBM SkillBuild, and Dell EMC alongside practical software internships.'
      ],
      url: 'https://bmiet.in',
      urlLabel: 'Visit bmiet.in'
    },
    {
      id: 'certificates',
      kicker: 'Credentials',
      title: 'Internship Certificates',
      sub: 'Verification Queue',
      photo: 'assets/badges/certificates.png',
      contain: true,
      facts: [['Status', 'Pending repository upload'], ['Internships', 'White Athens, ZenZebra'], ['Format', 'PDF Documents'], ['Verification', 'LinkedIn Profile']],
      about: 'Certificate documents will be linked here directly once verified files are added to the repository.',
      work: [
        'Full role timelines and profile credentials remain up to date on LinkedIn and available upon email request.'
      ],
      url: 'https://www.linkedin.com/in/gautam-sharma-188516330',
      urlLabel: 'View LinkedIn profile'
    }
  ];

  const expModal = $('#exp-modal');
  const expOverlay = $('#exp-overlay');
  let expCur = -1;
  let expLastFocus = null;

  function renderExpModal(i) {
    const item = EXP_DATA[i];
    if (!item || !expModal) return;
    expCur = i;

    const av = $('#em-avatar');
    if (av) {
      av.classList.toggle('badge-contain', !!item.contain);
      av.innerHTML = item.photo
        ? `<img src="${item.photo}" width="120" height="120" alt="${item.title}">`
        : `<span>${item.crest || 'ID'}</span>`;
    }
    $('#em-kicker').textContent = item.kicker;
    $('#em-title').textContent = item.title;
    $('#em-sub').textContent = item.sub;

    $('#em-body').innerHTML = [
      `<dl class="em-facts">${item.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
      `<div class="em-sec"><h4>Overview</h4><p>${item.about}</p></div>`,
      `<div class="em-sec"><h4>Work &amp; Highlights</h4><ul>${item.work.map((w) => `<li>${w}</li>`).join('')}</ul></div>`
    ].join('');

    const visitBtn = $('#em-visit');
    if (visitBtn) {
      if (item.url) {
        visitBtn.hidden = false;
        visitBtn.href = item.url;
        $('#em-visit-label').textContent = item.urlLabel;
      } else {
        visitBtn.hidden = true;
      }
    }
    $('#em-body').scrollTop = 0;
  }

  function openExpModal(id) {
    const i = EXP_DATA.findIndex((x) => x.id === id);
    if (i < 0 || !expModal || !expOverlay) return;
    const wasOpen = expModal.classList.contains('open');
    renderExpModal(i);
    if (!wasOpen) {
      expLastFocus = document.activeElement;
      expOverlay.hidden = false;
      requestAnimationFrame(() => expOverlay.classList.add('show'));
      expModal.classList.add('open');
      expModal.setAttribute('aria-hidden', 'false');
      setPageLock(true);
      if (lenis) lenis.stop();
      setTimeout(() => { const c = $('#em-close'); if (c) c.focus(); }, 50);
    }
  }

  function closeExpModal() {
    if (!expModal || !expModal.classList.contains('open')) return;
    expModal.classList.remove('open');
    expModal.setAttribute('aria-hidden', 'true');
    if (expOverlay) {
      expOverlay.classList.remove('show');
      setTimeout(() => { expOverlay.hidden = true; }, 320);
    }
    setPageLock(false);
    if (lenis) lenis.start();
    if (expLastFocus && typeof expLastFocus.focus === 'function') expLastFocus.focus();
  }

  $$('[data-exp]').forEach((btn) => btn.addEventListener('click', () => openExpModal(btn.dataset.exp)));
  if ($('#em-close')) $('#em-close').addEventListener('click', closeExpModal);
  if (expOverlay) expOverlay.addEventListener('click', closeExpModal);
  if ($('#em-prev')) $('#em-prev').addEventListener('click', () => renderExpModal((expCur - 1 + EXP_DATA.length) % EXP_DATA.length));
  if ($('#em-next')) $('#em-next').addEventListener('click', () => renderExpModal((expCur + 1) % EXP_DATA.length));

  document.addEventListener('keydown', (e) => {
    if (expModal && expModal.classList.contains('open')) {
      if (e.key === 'Escape') closeExpModal();
      else if (e.key === 'ArrowRight') renderExpModal((expCur + 1) % EXP_DATA.length);
      else if (e.key === 'ArrowLeft') renderExpModal((expCur - 1 + EXP_DATA.length) % EXP_DATA.length);
      else if (e.key === 'Tab') {
        const f = $$('button:not([hidden]), a[href]:not([hidden])', expModal).filter((el) => !el.disabled && el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }

    if (!drawer.classList.contains('open')) {
      const workBox = $('#work').getBoundingClientRect();
      const inWork = $('#work').contains(document.activeElement) || (workBox.top <= 120 && workBox.bottom >= window.innerHeight * 0.5);
      if (inWork) {
        if (e.key === 'ArrowRight') jumpToProject((sel + 1) % PROJECTS.length);
        else if (e.key === 'ArrowLeft') jumpToProject((sel - 1 + PROJECTS.length) % PROJECTS.length);
      }
      return;
    }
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
  selectCard(0);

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

  /* ---------- paw click ring effect (1st image on non-opening areas) + magnetic controls ---------- */
  if (!RM) {
    ['assets/cursor/paw-ring-dark.png', 'assets/cursor/paw-ring-light.png', 'assets/cursor/paw-arrow.png'].forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || (!e.clientX && !e.clientY)) return;
      const t = e.target.closest ? e.target : document.body;
      const opener = t.closest('a, button, [role="option"], [data-open], [data-exp], [data-nav], .copy, .shot, .fp-peek, .badge-card, input, textarea, select');
      if (opener) return;

      const fx = document.createElement('span');
      fx.className = 'paw-click-ring';
      if (t.closest('.hero, .ticker, .work, .experience, .contact, .foot, .exp-modal, .exp-overlay, .overlay, .ct-panel')) {
        fx.classList.add('on-dark');
      }
      fx.style.left = `${e.clientX}px`;
      fx.style.top = `${e.clientY}px`;
      document.body.appendChild(fx);
      const cleanup = () => { if (fx.parentNode) fx.remove(); };
      fx.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, 900);
    }, { passive: true });
  }

  if (!RM && FINE) {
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

  // work (Projects 1-5) deal cards 1 -> 5 one by one as user scrolls down
  gsap.from('.work-head > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.work-head', start: 'top 86%', once: true } });
  if ($('#fan') && $('#work-track')) {
    ScrollTrigger.create({
      trigger: '#work-track',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => applyCardDeals(self.progress)
    });
  }
  if ($('#fpanel')) {
    gsap.from('#fpanel', { y: 26, opacity: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: '#fpanel', start: 'top 88%', once: true } });
  }

  // section titles + red bar draw (About, Experience, Contact)
  $$('.sec-title').forEach((t) => {
    gsap.from(t, { y: 30, opacity: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
    gsap.fromTo(t, { '--bar': 0 }, { '--bar': 1, duration: 0.85, delay: 0.2, ease: 'power2.out', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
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

  // experience: fade badges cleanly while preserving continuous CSS lanyard float
  if ($('.exp-head')) {
    gsap.from('.exp-head > *', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.exp-head', start: 'top 88%', once: true } });
  }
  if ($('#badge-rail')) {
    gsap.from('#experience .id-badge', { opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '#badge-rail', start: 'top 84%', once: true } });
  }

  // contact framed card items
  if ($('#contact .ct-frame')) {
    gsap.from('#contact .ct-item, #contact .ct-hello-slot', { y: 18, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power2.out', scrollTrigger: { trigger: '#contact .ct-grid', start: 'top 94%', once: true } });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
