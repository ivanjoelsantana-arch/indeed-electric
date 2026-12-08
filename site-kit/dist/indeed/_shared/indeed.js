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
    setTimeout(() => D.body.classList.add('settled'), 1700);   // headline has slid in: let its glow breathe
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
  /* Hero scrub, built for smoothness on every device (incl. iPad/iPhone Safari):
     - frames hold ONLY the lighting; the camera push-in is a GPU transform on the canvas,
       computed from continuous (eased) scroll progress, so motion never steps between frames
     - neighbouring lighting frames are crossfaded, so the light change is continuous too
     - the canvas repaints only when the lighting blend changes; idle = transform only
     - frames are decoded off the main thread; the loop sleeps while the hero is off screen */
  if (stage) {
    const copy = $('#hcopy'), rate = $('#hrate'), hint = $('#hint'), hud = $('#top .hud'), caps = $$('#top .hcap');
    const canvas = $('canvas', stage), ctx = canvas.getContext('2d', { alpha: false });
    const coarse = matchMedia('(pointer: coarse)').matches;
    const DPR = Math.min(devicePixelRatio || 1, coarse ? 1.75 : 2);
    let frames = [], N = 0, SPAN = 99, iw = 1920, ih = 1080, cam = null;
    let cw = 0, ch = 0, top = 0, span = 1, s0 = 1;
    let sp = 0, lastUI = -1, painted = -1, inView = true, running = false, last = 0, lastT = '';
    canvas.style.transformOrigin = '50% 50%';
    canvas.style.willChange = 'transform';
    const onProgress = p => {
      const o = p < 0.08 ? 1 : clamp(1 - (p - 0.08) / 0.1, 0, 1);
      copy.style.opacity = o;
      copy.style.transform = 'translate3d(0,' + (-p * 90).toFixed(1) + 'px,0)';
      copy.style.pointerEvents = o < 0.4 ? 'none' : '';
      if (rate) { rate.style.opacity = o; rate.style.pointerEvents = o < 0.4 ? 'none' : ''; }
      if (hint) hint.style.opacity = p > 0.03 ? 0 : '';
      if (hud) hud.style.setProperty('--hud', (1 - 0.62 * clamp((p - 0.1) / 0.3, 0, 1)).toFixed(3));
      caps.forEach(c => c.classList.toggle('in', p >= +c.dataset.from && p <= +c.dataset.to));
    };
    const measure = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      top = stage.offsetTop; span = Math.max(1, stage.offsetHeight - h);
      if (w !== cw || h !== ch) {
        cw = w; ch = h; s0 = Math.max(cw / iw, ch / ih);
        const B = DPR * 1.14;                                     // headroom so the GPU zoom stays sharp
        canvas.width = Math.round(cw * B); canvas.height = Math.round(ch * B);
        ctx.setTransform(B, 0, 0, B, 0, 0); ctx.imageSmoothingQuality = 'high';
        painted = -1; lastT = '';
      }
    };
    const nearest = i => { let f = frames[i]; for (let d = 1; !f && d < N; d++) f = frames[i - d] || frames[i + d]; return f; };
    const paint = q => {                                        // q = lighting position in frames (1/16 steps)
      const i0 = Math.floor(q), i1 = Math.min(N - 1, i0 + 1), a = q - i0;
      const f0 = nearest(i0); if (!f0) return false;
      const w = iw * s0, h = ih * s0, x = (cw - w) / 2, y = (ch - h) / 2;
      ctx.globalAlpha = 1; ctx.drawImage(f0, x, y, w, h);
      if (a > 0 && frames[i1]) { ctx.globalAlpha = a; ctx.drawImage(frames[i1], x, y, w, h); ctx.globalAlpha = 1; }
      return frames[i0] === f0 && (a === 0 || !!frames[i1]);
    };
    const camera = (p, t) => {                                  // continuous push-in, applied on the GPU
      if (!cam) return;
      const breathe = reduce ? 0 : 0.006 * Math.sin(t / 2300);
      const z = (cam.z0 + (cam.z1 - cam.z0) * p) * (1 + breathe);
      let tx = -((cam.x0 + (cam.x1 - cam.x0) * p) - iw / 2) * s0;
      let ty = -((cam.y0 + (cam.y1 - cam.y0) * p) - ih / 2) * s0;
      const mx = cw * (z - 1) / (2 * z), my = ch * (z - 1) / (2 * z);   // canvas holds only the viewport
      tx = clamp(tx, -mx, mx); ty = clamp(ty, -my, my);          // never expose an edge
      const T = 'scale(' + z.toFixed(5) + ') translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)';
      if (T !== lastT) { canvas.style.transform = T; lastT = T; }
    };
    const tick = t => {
      if (!inView) { running = false; return; }
      const dt = last ? Math.min(64, t - last) : 16.7; last = t;
      const p = clamp((scrollY - top) / span, 0, 1);
      sp += (p - sp) * (1 - Math.pow(0.82, dt / 16.7));           // eased progress soaks up uneven scroll steps
      if (Math.abs(p - sp) < 0.0002) sp = p;
      if (Math.abs(sp - lastUI) > 0.0004) { lastUI = sp; onProgress(sp); }
      camera(sp, t);
      if (N) {
        const q = Math.round(clamp(sp * SPAN, 0, N - 1) * 16) / 16;
        if (q !== painted && paint(q)) painted = q;
      }
      requestAnimationFrame(tick);
    };
    const wake = () => { if (!running && inView) { running = true; last = 0; requestAnimationFrame(tick); } };
    new IntersectionObserver(es => { inView = es[0].isIntersecting; wake(); }).observe(stage);
    addEventListener('resize', () => { measure(); wake(); });
    addEventListener('load', measure);
    measure(); onProgress(0); wake();

    const decode = src => fetch(src).then(r => r.blob())
      .then(b => (window.createImageBitmap ? createImageBitmap(b) : Promise.reject()))
      .catch(() => new Promise((res, rej) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im)); im.onerror = rej; im.src = src; }));
    fetch('assets/frames/manifest.json').then(r => r.json()).then(m => {
      iw = m.w || iw; ih = m.h || ih; SPAN = m.span || (m.count - 1); cam = m.cam || null;
      cw = 0; measure();
      N = m.count; frames = new Array(N);
      const order = [0, N - 1, 42, 50], seen = new Set(order);
      for (let i = 0; i < N; i++) if (!seen.has(i)) order.push(i);
      let k = 0;
      const next = () => {                                   // 4 at a time keeps the network and decoder busy without flooding
        if (k >= order.length) return;
        const idx = order[k++];
        decode('assets/frames/' + String(idx + 1).padStart(4, '0') + '.jpg')
          .then(img => { frames[idx] = img; painted = -1; })
          .catch(() => {}).then(next);
      };
      for (let j = 0; j < 4; j++) next();
    }).catch(() => {});
  }

  /* ---------------- headings: line-by-line reveal once fonts are in ---------------- */
  const lineIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('.split-line', e.target).forEach((l, i) => {
      setTimeout(() => l.classList.add('in'), i * 95);
      setTimeout(() => l.classList.add('done'), i * 95 + 1100);   // slid in: unclip so the accent glow isn't boxed (Safari)
    });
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
  let wireQ = false;
  const wireSoon = () => { if (!wireQ) { wireQ = true; requestAnimationFrame(() => { wireQ = false; wire(); }); } };
  function wire() {
    if (!wl) return;
    const r = wl.getBoundingClientRect(), mid = innerHeight * 0.55;
    wl.style.setProperty('--p', clamp((mid - r.top) / r.height, 0, 1).toFixed(4));
    objs.forEach(o => o.classList.toggle('on', o.getBoundingClientRect().top < mid));
  }
  addEventListener('scroll', wireSoon, { passive: true }); addEventListener('resize', wireSoon); wire();

  /* ---------------- BAND parallax ---------------- */
  const band = $('#band'), bandImg = band && $('img', band);
  function para() {
    if (!band || reduce) return;
    const r = band.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (r.top + r.height) / (innerHeight + r.height);            // 1 -> 0 as it passes
    bandImg.style.transform = 'translate3d(0,' + ((p - 0.5) * 14).toFixed(2) + '%,0)';
  }
  let paraQ = false;
  addEventListener('scroll', () => { if (!paraQ) { paraQ = true; requestAnimationFrame(() => { paraQ = false; para(); }); } }, { passive: true }); para();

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
    /* Auto-rotation is a Web Animation on the transform, so the GPU compositor runs it:
       it stays perfectly even even while the page is busy scrolling. Drags, flicks and the
       arrows pause it, move the track by hand, then hand the position back to the animation. */
    const SPEED = 26;                                      // px per second
    let setW = 0, dur = 1, anim = null, x = 0, v = 0, pend = 0, manual = false, raf = 0, last = 0;
    let dragging = false, hover = false, visible = false, armed = false, pid = null, sx = 0, sy = 0, sPos = 0, lx = 0, lt = 0;
    const wrap = p => { if (!setW) return p; p %= setW; return p > 0 ? p - setW : p; };   // keep in (-setW, 0]
    const put = p => { tr.style.transform = 'translate3d(' + p.toFixed(2) + 'px,0,0)'; };
    const build = () => {
      const keep = anim ? pos() : x;
      setW = tr.scrollWidth / 2; dur = setW / SPEED * 1000;
      if (anim) anim.cancel();
      anim = tr.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (-setW) + 'px,0,0)' }],
        { duration: dur, iterations: Infinity, easing: 'linear' });
      anim.pause(); seek(keep); sync();
    };
    const pos = () => { if (!anim) return x; const t = (anim.currentTime || 0) % dur; return -t / dur * setW; };
    const seek = p => { x = wrap(p); if (anim) anim.currentTime = -x / setW * dur; };
    const sync = () => {                                   // run the compositor animation only when nothing else is driving
      if (!anim) return;
      const auto = !reduce && visible && !hover && !manual && !dragging;
      if (auto && anim.playState !== 'running') anim.play();
      else if (!auto && anim.playState === 'running') { anim.pause(); x = pos(); }
    };
    const glide = t => {                                   // flick momentum + arrow steps, then back to auto
      const dt = last ? Math.min(50, t - last) : 16.7, k = dt / 16.7; last = t;
      if (!dragging) {
        if (Math.abs(pend) > 0.3) { const d = pend * (1 - Math.pow(0.88, k)); x += d; pend -= d; } else pend = 0;
        x += v * k; v *= Math.pow(0.94, k); if (Math.abs(v) < 0.05) v = 0;
      }
      seek(x);
      if (dragging || pend || v) { raf = requestAnimationFrame(glide); return; }
      raf = 0; manual = false; sync();
    };
    const drive = () => { manual = true; sync(); x = pos(); if (!raf) { last = 0; raf = requestAnimationFrame(glide); } };
    const stepW = () => { const c = tr.children[0]; return c ? c.getBoundingClientRect().width + 20 : 400; };
    if (tr.animate) {
      build();
      let rw = 0; addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(build, 150); });
      addEventListener('load', build);
      if (D.fonts) D.fonts.ready.then(build);
    } else { put(0); }
    new IntersectionObserver(es => { visible = es[0].isIntersecting; sync(); }, { rootMargin: '120px 0px' }).observe(rc);
    // a press only becomes a drag once it moves sideways; vertical swipes stay page scrolls
    tr.addEventListener('pointerdown', e => {
      armed = true; pid = e.pointerId; sx = lx = e.clientX; sy = e.clientY; lt = performance.now();
      if (e.pointerType === 'mouse') startDrag(e);
    });
    const startDrag = e => {
      drive(); dragging = true; v = 0; pend = 0; sPos = x - (e.clientX - sx);
      try { tr.setPointerCapture(pid); } catch (_) {}
      tr.classList.add('drag');
    };
    tr.addEventListener('pointermove', e => {
      if (!dragging) {
        if (!armed) return;
        const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy);
        if (dy > 8 && dy > dx) { armed = false; return; }
        if (dx > 8 && dx > dy) startDrag(e); else return;
      }
      const now = performance.now();
      x = sPos + (e.clientX - sx);
      const dt = Math.max(1, now - lt); v = (e.clientX - lx) / dt * 16.7; lx = e.clientX; lt = now;
    });
    const end = () => {
      armed = false; if (!dragging) return; dragging = false; tr.classList.remove('drag');
      if (performance.now() - lt > 90) v = 0;              // finger rested before lifting: no flick
      v = clamp(v, -40, 40);
    };
    tr.addEventListener('pointerup', end); tr.addEventListener('pointercancel', end);
    tr.addEventListener('lostpointercapture', end);
    if (matchMedia('(hover:hover)').matches) {
      rc.addEventListener('mouseenter', () => { hover = true; sync(); });
      rc.addEventListener('mouseleave', () => { hover = false; sync(); });
    }
    D.addEventListener('visibilitychange', sync);
    $('#rcn').addEventListener('click', () => { drive(); pend -= stepW(); });
    $('#rcp').addEventListener('click', () => { drive(); pend += stepW(); });
    rc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { drive(); pend -= stepW(); } if (e.key === 'ArrowLeft') { drive(); pend += stepW(); } });
    rc.tabIndex = 0;
  }

  /* ---------------- SIX-WORRY INDEX: charge the wire once it's on screen ---------------- */
  const wx = $('#wx');
  if (wx) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { wx.classList.add('on'); o.disconnect(); } }, { threshold: 0.5 }).observe(wx);

  /* ---------------- TOWN TICKER ----------------
     One long strip (thousands of px wide) is more than Safari will keep painted while it moves,
     which showed as cut-off words and blank gaps on iPad. Instead each town+mark is its own small
     element on a shared loop of length L, each running the same compositor animation with its own
     phase. Every item wraps off-screen, so the band is seamless at any width. */
  const tk = $('.ticker'), tt = tk && $('.tk-track', tk);
  if (tt && !reduce && tt.animate) {
    const SPEED = 46;                                      // px per second
    const kids = [...tt.children], per = kids.length / 4, base = [];
    for (let i = 0; i + 1 < per; i += 2) {
      const d = D.createElement('div'); d.className = 'tk-item';
      d.append(kids[i].cloneNode(true), kids[i + 1].cloneNode(true)); base.push(d);
    }
    let anims = [], lastW = -1, seen = false;
    const lay = () => {
      const vw = tk.clientWidth; if (!vw || vw === lastW) return; lastW = vw;
      anims.forEach(a => a.cancel()); anims = [];
      tt.textContent = ''; tt.classList.add('js');
      base.forEach(d => tt.appendChild(d));
      let ws = base.map(d => d.offsetWidth), wmax = Math.max(...ws), one = ws.reduce((a, b) => a + b, 0);
      for (let k = 1; one * k < vw + wmax; k++)               // enough copies to cover the screen
        base.forEach(d => { const c = d.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tt.appendChild(c); });
      const els = [...tt.children]; ws = els.map(e => e.offsetWidth);
      const L = ws.reduce((a, b) => a + b, 0), dur = L / SPEED * 1000, start = L - wmax;
      tt.style.height = Math.max(...els.map(e => e.offsetHeight)) + 'px';
      let off = 0;
      els.forEach((e, i) => {
        const el = (((start - off) % L) + L) % L;           // how far into the loop this item already is
        anims.push(e.animate([{ transform: 'translate3d(' + start + 'px,0,0)' }, { transform: 'translate3d(' + (-wmax) + 'px,0,0)' }],
          { duration: dur, iterations: Infinity, easing: 'linear', delay: -el / SPEED * 1000 }));
        off += ws[i];
      });
      if (!seen) anims.forEach(a => a.pause());
    };
    new IntersectionObserver(es => { seen = es[0].isIntersecting; anims.forEach(a => seen ? a.play() : a.pause()); }, { rootMargin: '100px 0px' }).observe(tk);
    (D.fonts ? D.fonts.ready : Promise.resolve()).then(() => { lastW = -1; lay(); });
    let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(lay, 150); });
    lay();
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
    const count = matchMedia('(pointer: coarse)').matches ? 18 : 38;   // lighter on phones and tablets
    for (let i = 0; i < count; i++) {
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
