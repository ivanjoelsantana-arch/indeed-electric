/* indeed.js — Indeed Electric page behaviour. Runs after premium2.js (engine), so Lenis, CCC.scrub,
   the reveal observer and the footer FX already exist. */
(function () {
  const D = document, root = D.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 821px)');
  const lenis = window.__lenis || null;
  const $ = (s, el = D) => el.querySelector(s), $$ = (s, el = D) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  /* ---------------- LOADER ---------------- */
  const ld = $('#ld');
  const start = performance.now();
  let pageLoaded = D.readyState === 'complete';
  addEventListener('load', () => { pageLoaded = true; });
  setTimeout(() => { pageLoaded = true; }, 4800);               // never hold the page hostage
  function revealPage() {
    D.body.classList.add('ready');
    root.classList.remove('is-loading', 'lock');
    if (lenis) lenis.start();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  if (ld && !reduce) {
    root.classList.add('lock');
    if (lenis) lenis.stop();
    // the split seam is a lightning bolt drawn in real pixels so the dash maths stays exact
    const seam = $('#ldseam'), W = innerWidth, H = innerHeight;
    if (seam) {
      seam.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      seam.firstElementChild.setAttribute('points', [[.6, 0], [.45, .47], [.57, .47], [.38, 1]].map(([x, y]) => (x * W).toFixed(1) + ',' + (y * H).toFixed(1)).join(' '));
    }
    const v = $('#ldv'), w = $('#ldw'), MIN = 2300;
    (function meter(t) {
      let p = clamp((t - start) / MIN, 0, 1);
      p = 1 - Math.pow(1 - p, 3);
      if (!pageLoaded) p = Math.min(p, 0.94);
      v.textContent = String(Math.round(p * 240)).padStart(3, '0');
      w.style.transform = 'scaleX(' + p + ')';
      if (p >= 1) {
        ld.classList.add('strike');
        setTimeout(() => { ld.classList.add('open'); revealPage(); }, 900);
        setTimeout(() => ld.remove(), 2200);
        return;
      }
      requestAnimationFrame(meter);
    })(start);
  } else {
    if (ld) ld.remove();
    revealPage();
  }

  /* ---------------- NAV + mobile bar ---------------- */
  const nav = $('#nav'), mbar = $('#mbar'), quote = $('#quote');
  function onScrollUI() {
    nav.classList.toggle('solid', scrollY > 60);
    if (mbar) {
      const q = quote.getBoundingClientRect();
      mbar.classList.toggle('show', scrollY > innerHeight * 0.6 && !(q.top < innerHeight * 0.8 && q.bottom > 0));
    }
  }
  addEventListener('scroll', onScrollUI, { passive: true }); onScrollUI();

  // anchor links glide with Lenis
  D.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const el = id === '#top' ? D.body : $(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : el, { offset: id === '#quote' ? -60 : -20, duration: 1.6 });
    else el.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------- HERO: room powers on as you scroll ---------------- */
  const stage = $('#top');
  if (stage && window.CCC) {
    const copy = $('#hcopy'), rate = $('#hrate'), hint = $('#hint'), hud = $('#top .hud'), caps = $$('#top .hcap');
    CCC.scrub(stage, 'assets/frames', {
      idle: true, amp: 2.2,
      onProgress: p => {
        const o = p < 0.08 ? 1 : clamp(1 - (p - 0.08) / 0.1, 0, 1);
        copy.style.opacity = o;
        copy.style.transform = 'translateY(' + (-p * 90).toFixed(1) + 'px)';
        copy.style.pointerEvents = o < 0.4 ? 'none' : '';
        if (rate) { rate.style.opacity = o; rate.style.pointerEvents = o < 0.4 ? 'none' : ''; }
        if (hint) hint.style.opacity = p > 0.03 ? 0 : '';
        if (hud) hud.style.setProperty('--hud', (1 - 0.62 * clamp((p - 0.1) / 0.3, 0, 1)).toFixed(3));
        caps.forEach(c => c.classList.toggle('in', p >= +c.dataset.from && p <= +c.dataset.to));
      },
    });
  }

  /* ---------------- headings: line-by-line reveal once fonts are in ---------------- */
  const lineIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('.split-line', e.target).forEach((l, i) => setTimeout(() => l.classList.add('in'), i * 95));
    lineIO.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  (D.fonts ? D.fonts.ready : Promise.resolve()).then(() => {
    if (window.SplitType && !reduce) {
      $$('.sx').forEach(node => {
        const s = new SplitType(node, { types: 'lines', lineClass: 'split-line' });
        (s.lines || []).forEach(l => { const sp = D.createElement('span'); while (l.firstChild) sp.appendChild(l.firstChild); l.appendChild(sp); });
        lineIO.observe(node);
      });
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  /* ---------------- OBJECTIONS: the wire charges as you read ---------------- */
  const wl = $('#wlist'), objs = $$('.obj');
  function wire() {
    if (!wl) return;
    const r = wl.getBoundingClientRect(), mid = innerHeight * 0.55;
    wl.style.setProperty('--p', clamp((mid - r.top) / r.height, 0, 1).toFixed(4));
    objs.forEach(o => o.classList.toggle('on', o.getBoundingClientRect().top < mid));
  }
  addEventListener('scroll', wire, { passive: true }); addEventListener('resize', wire); wire();

  /* ---------------- BAND parallax ---------------- */
  const band = $('#band'), bandImg = band && $('img', band);
  function para() {
    if (!band || reduce) return;
    const r = band.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (r.top + r.height) / (innerHeight + r.height);            // 1 -> 0 as it passes
    bandImg.style.transform = 'translate3d(0,' + ((p - 0.5) * 14).toFixed(2) + '%,0)';
  }
  addEventListener('scroll', para, { passive: true }); para();

  /* ---------------- ON THE JOB: pinned horizontal pan (desktop) ---------------- */
  /* on phones the heading sits above a swipeable row of cards */
  const pan = $('#pan'), panHead = $('#pan .pan-head'), ptrack = $('#ptrack');
  const placeHead = () => {
    if (!pan || !panHead || !ptrack) return;
    const label = panHead.querySelector('.pan-hint span');
    if (desktop.matches) { if (panHead.parentNode !== ptrack) ptrack.prepend(panHead); if (label) label.textContent = 'Keep scrolling'; }
    else { if (panHead.parentNode !== pan) pan.insertBefore(panHead, ptrack); if (label) label.textContent = 'Swipe the jobs'; }
  };
  placeHead();
  if (desktop.addEventListener) desktop.addEventListener('change', placeHead);
  if (window.gsap && window.ScrollTrigger && desktop.matches && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    const track = $('#ptrack');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#pan', start: 'top top', end: () => '+=' + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------------- FIND US: map stays scroll-safe until clicked ---------------- */
  const map = $('#map');
  if (map) {
    const shield = $('.map-shield', map);
    if (matchMedia('(hover: none)').matches) $('span', shield).textContent = 'Tap to explore map';
    shield.addEventListener('click', () => { map.classList.add('live'); $('iframe', map).removeAttribute('tabindex'); });
    map.addEventListener('mouseleave', () => map.classList.remove('live'));
  }

  /* ---------------- SERVICES: a click pre-fills the quote form ---------------- */
  const form = $('#qf');
  D.addEventListener('click', e => {
    const a = e.target.closest('a[data-item]');
    if (!a || !form) return;
    const sel = form.elements.type, msg = form.elements.msg;
    if (sel) [...sel.options].forEach(o => { if (o.value === a.dataset.svc) sel.value = o.value; });
    if (msg && !msg.value) msg.value = 'I need help with: ' + a.dataset.item + '. ';
  });

  /* ---------------- REVIEWS: auto-rotating, draggable, infinite ---------------- */
  const rc = $('#rc'), tr = $('#rct');
  if (rc && tr) {
    [...tr.children].forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tr.appendChild(c); });
    let x = 0, v = 0, pend = 0, setW = 0, dragging = false, hover = false, visible = false;
    let sx = 0, sPos = 0, lx = 0, lt = 0, moved = 0;
    const SPEED = reduce ? 0 : 0.42;
    const measure = () => { setW = tr.scrollWidth / 2; };
    const stepW = () => { const c = tr.children[0]; return c ? c.getBoundingClientRect().width + 20 : 400; };
    measure(); addEventListener('resize', measure); addEventListener('load', measure);
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(rc);
    (function loop() {
      if (visible && !dragging) {
        if (Math.abs(pend) > 0.3) { const d = pend * 0.1; x += d; pend -= d; } else pend = 0;
        x += v; v *= 0.94; if (Math.abs(v) < 0.04) v = 0;
        if (!hover && !pend && !v) x -= SPEED;
      }
      if (setW) { while (x <= -setW) x += setW; while (x > 0) x -= setW; }
      tr.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      requestAnimationFrame(loop);
    })();
    tr.addEventListener('pointerdown', e => {
      dragging = true; moved = 0; sx = lx = e.clientX; sPos = x; lt = performance.now(); v = 0; pend = 0;
      tr.setPointerCapture(e.pointerId); tr.classList.add('drag');
    });
    tr.addEventListener('pointermove', e => {
      if (!dragging) return;
      const now = performance.now();
      x = sPos + (e.clientX - sx); moved = Math.max(moved, Math.abs(e.clientX - sx));
      const dt = Math.max(1, now - lt); v = (e.clientX - lx) / dt * 16; lx = e.clientX; lt = now;
    });
    const end = () => { if (!dragging) return; dragging = false; tr.classList.remove('drag'); v = clamp(v, -40, 40); };
    tr.addEventListener('pointerup', end); tr.addEventListener('pointercancel', end);
    tr.addEventListener('lostpointercapture', end);
    if (matchMedia('(hover:hover)').matches) {
      rc.addEventListener('mouseenter', () => { hover = true; });
      rc.addEventListener('mouseleave', () => { hover = false; });
    }
    $('#rcn').addEventListener('click', () => { pend -= stepW(); });
    $('#rcp').addEventListener('click', () => { pend += stepW(); });
    rc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') pend -= stepW(); if (e.key === 'ArrowLeft') pend += stepW(); });
    rc.tabIndex = 0;
  }

  /* ---------------- QUOTE FORM (front-end only: wire to Formspree / Netlify / CRM before launch) ---------------- */
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(f => {
        const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle('bad', bad); if (bad && ok) { ok = false; f.focus(); }
      });
      if (!ok) return;
      const n = form.elements.first.value.trim();
      $('#okn').textContent = n ? ', ' + n : '';
      form.classList.add('done');
    });
    form.addEventListener('input', e => { if (e.target.classList.contains('bad') && e.target.value.trim()) e.target.classList.remove('bad'); });
  }

  /* ---------------- FOOTER: second aurora + rising sparks on top of the engine's FX ---------------- */
  $$('footer .footfx').forEach(fx => {
    const a2 = D.createElement('div'); a2.className = 'aurora2'; fx.insertBefore(a2, fx.firstChild.nextSibling);
    if (reduce) return;
    for (let i = 0; i < 38; i++) {
      const s = D.createElement('i');
      s.className = 'spark' + (i % 4 === 0 ? ' n' : '');
      s.style.left = (Math.random() * 100).toFixed(1) + '%';
      s.style.setProperty('--s', (1.2 + Math.random() * 2.8).toFixed(2) + 'px');
      s.style.setProperty('--d', (7 + Math.random() * 10).toFixed(1) + 's');
      s.style.setProperty('--dl', (-Math.random() * 16).toFixed(1) + 's');
      s.style.setProperty('--x', (Math.random() * 80 - 40).toFixed(0) + 'px');
      s.style.setProperty('--h', (220 + Math.random() * 420).toFixed(0) + 'px');
      fx.appendChild(s);
    }
  });
})();
