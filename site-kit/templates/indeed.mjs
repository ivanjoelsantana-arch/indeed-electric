// templates/indeed.mjs — Indeed Electric page. Pure HTML from site.config.mjs.
// Styling: templates/indeed.css · Behaviour: templates/indeed.js (both copied to _shared/ by stamp.mjs).
// Sits on top of the CCC engine (premium2.css/js): Lenis, reveals, grain, cursor, scrub, footer aurora.

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = s => String(s).replace(/<[^>]+>/g, '');
const pad = n => String(n).padStart(2, '0');

// ---- logo (paths pulled from indeedelectric.ca) ----
const MARK = [
  ['a', 'M78.072 22.719 64.929 44.922 16.62 44.92l9.646-22.205z'],
  ['a', 'M12.893 53.752h46.876l-9.153 15.394h35.53L3.422 137.818l26.19-54.53H0z'],
  ['w', 'M75.604 44.922h63.834l5.784-22.205h-56.25z'],
  ['w', 'M100.038 69.47h26.478l-5.239 20.725h-46.97z'],
  ['w', 'm16.231 138.558 48.58-39.898-4.201 18.424h61.876l-5.987 21.474z'],
];
const MARK_VB = '0 22.715 145.222 115.843';
const mark = (cls = 'mark') => `<svg class="${cls}" viewBox="${MARK_VB}" aria-hidden="true">${MARK.map(([c, d]) => `<path class="${c}" d="${d}"/>`).join('')}</svg>`;
const WORD = 'WM19.676 20.702h15.78L19.78 81.266H4z|WM46.797 20.702h15.306L76.4 56.262l9.183-35.56h15.306L85.214 81.266H71.429l-15.211-37.55-9.792 37.55H31.121z|WM132.696 68.806c1.426 0 1.836-.434 2.2-1.646l8.4-32.357c.276-1.296.016-1.642-1.316-1.642h-17.015l-9.19 35.645zm-20.317-48.103h37.455c8.651 0 11.822 3.805 9.769 11.94l-9.545 36.68c-2.05 8.048-7.249 11.94-15.9 11.94H96.703z|WM173.179 20.702h45.062l-3.197 12.458h-29.283l-2.811 10.989h23.385l-3.185 12.285h-23.384l-3.191 12.37h29.184l-3.194 12.462h-45.062z|WM227.057 20.702h45.063l-3.198 12.458h-29.279l-2.814 10.989h23.388l-3.188 12.285h-23.385l-3.191 12.37h29.185l-3.194 12.462h-45.063z|WM301.255 68.806c1.427 0 1.833-.434 2.2-1.646l8.403-32.357c.277-1.296.013-1.642-1.319-1.642h-17.018l-9.187 35.645zm-20.317-48.103h37.455c8.651 0 11.823 3.805 9.769 11.94l-9.544 36.68c-2.051 8.048-7.25 11.94-15.901 11.94h-37.455z|WM514.533 20.702h45.062l-3.197 12.458h-29.279l-2.815 10.99h23.388l-3.185 12.285H521.12l-3.191 12.37h29.184l-3.194 12.461h-45.062z|WM568.413 20.702h15.78l-12.372 47.933h26.807l-3.208 12.631h-42.684z|WM614.43 20.702h45.063l-3.198 12.458h-29.279l-2.814 10.99h23.384l-3.181 12.285h-23.388l-3.191 12.37h29.185l-3.194 12.461h-45.063z|Wm654.863 69.325 9.447-36.683c2.151-8.132 7.347-11.94 15.998-11.94h23.576c8.65 0 11.728 3.808 9.674 11.94l-2.788 10.555h-15.78l2.261-8.392c.277-1.297-.081-1.642-1.413-1.642h-14.162c-1.238 0-1.83.345-2.106 1.642l-8.403 32.357c-.364 1.212-.013 1.645 1.319 1.645h14.068c1.426 0 1.93-.433 2.294-1.645l2.174-8.477h15.783l-2.791 10.64c-2.051 8.047-7.344 11.94-15.901 11.94h-23.579c-8.65 0-11.815-3.893-9.671-11.94|WM732.249 33.247h-16.826l3.201-12.546h49.53l-3.201 12.546h-16.924l-12.475 48.018h-15.78z|WM796.06 48.475c1.329 0 1.83-.346 2.2-1.646l3.185-12.285c.37-1.297.013-1.642-1.222-1.642h-16.164l-4.065 15.573zM771.363 20.7h36.601c8.65 0 11.822 3.809 9.768 11.94l-3.945 15.143c-1.774 6.747-5.638 10.552-11.884 11.592l5.593 21.89H791.81l-5.567-20.851h-9.316l-5.46 20.85h-15.78z|WM830.861 20.702h15.78l-15.676 60.564h-15.78z|Wm844.534 69.325 9.447-36.683c2.154-8.132 7.347-11.94 15.998-11.94h23.576c8.65 0 11.727 3.808 9.67 11.94l-2.785 10.555h-15.78l2.265-8.392c.273-1.297-.084-1.642-1.413-1.642h-14.165c-1.238 0-1.83.345-2.106 1.642l-8.404 32.357c-.364 1.212-.013 1.645 1.32 1.645h14.067c1.427 0 1.931-.433 2.295-1.645l2.174-8.477h15.783l-2.791 10.64c-2.051 8.047-7.348 11.94-15.901 11.94h-23.576c-8.654 0-11.819-3.893-9.674-11.94|Am421.365.024-10.844 18.368-39.894-.021L378.584 0z|AM367.548 25.693h38.705l-7.558 12.74h29.337l-68.303 56.832 21.625-45.129h-24.452z|WM419.328 18.386h52.707L476.81.009h-46.445z|WM439.502 38.7h21.863l-4.326 17.153h-38.782z|Wm370.304 95.877 40.112-33.019-3.469 15.248h51.091l-4.944 17.771z';
const logo = (cls = 'logo', label = 'Indeed Electric') =>
  `<svg class="${cls}" viewBox="0 0 908 104" role="img" aria-label="${label}">${WORD.split('|').map(p => `<path class="${p[0] === 'A' ? 'a' : 'w'}" d="${p.slice(1)}"/>`).join('')}</svg>`;

// ---- icons ----
const I = {
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5 5 13.5h6l-1.5 8 8.5-11h-6l1.5-8Z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1l8 8a1.4 1.4 0 0 1 0 2l-7.1 7.1a1.4 1.4 0 0 1-2 0l-8-8Z"/><circle cx="8.2" cy="8.2" r="1.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 4.6 4.6L19.5 6.7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4.3-2 1.5a12 12 0 0 0 6.1 6.1l1.5-2 4.3 1.4v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6.5L19.5 12 13 18.5"/></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-6.5L4.5 12l6.5 6.5"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5m-6.5 6L12 4.5l6.5 6.5"/></svg>',
};
const G = '<svg class="gg" viewBox="0 0 48 48" aria-label="Google"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const stars = (cls = 'stars') => `<span class="${cls}" aria-label="5 out of 5 stars">${'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z"/></svg>'.repeat(5)}</span>`;
const initial = n => esc(n.trim()[0].toUpperCase());

// ---- pieces ----
const review = r => `<figure class="rv" data-reveal>
          <div class="rv-top"><span class="av">${initial(r.n)}</span><div class="who"><b>${esc(r.n)}</b><span>Google review · ${esc(r.d)}</span></div>${G}</div>
          ${stars()}
          <blockquote>“${r.q}”</blockquote>
          <figcaption><span class="chip">${esc(r.t)}</span>${r.tag ? `<span class="chip chip-a">${esc(r.tag)}</span>` : ''}</figcaption>
        </figure>`;

const worry = (w, i) => `<article class="obj" id="worry-${i + 1}">
      <div class="obj-node" aria-hidden="true"><span>${pad(i + 1)}</span></div>
      <div class="obj-q"><div class="obj-qi">
        <div class="kk">Worry ${pad(i + 1)}</div>
        <h3><span class="qm" aria-hidden="true">“</span>${esc(w.q)}”</h3>
      </div></div>
      <div class="obj-a">
        <div class="ans" data-reveal><div class="kk kk-a">Our answer</div><h4>${I.bolt}<span>${w.promise}</span></h4><p>${w.p}</p>${w.proof ? `<div class="proof">${G}<span>${w.proof}</span></div>` : ''}</div>
        <div class="obj-revs">${w.reviews.map(review).join('')}</div>
      </div>
    </article>`;

const rcard = r => `<div class="rcard">
        <div class="rc-q" aria-hidden="true">“</div>
        ${stars()}
        <p>${esc(r.q)}</p>
        <div class="rc-who"><span class="av">${initial(r.n)}</span><div><b>${esc(r.n)}</b><span>${r.src === 'site' ? 'Customer testimonial' : `Google review${r.d ? ' · ' + esc(r.d) : ''}`}</span></div>${r.src === 'site' ? '' : G}</div>
        <span class="chip">${esc(r.t)}</span>
      </div>`;

export const page = (s) => {
  const ticker = [...s.towns, ...s.towns].map((t, i) => `<span class="${i % 2 ? 'o' : ''}">${esc(t)}</span>${mark('tk-mark')}`).join('');
  const ld = {
    out: MARK.map(([, d]) => `<path pathLength="1" d="${d}"/>`).join(''),
    fill: MARK.map(([c, d]) => `<path class="${c}" d="${d}"/>`).join(''),
  };
  return `<!DOCTYPE html><html lang="en-CA" class="is-loading"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(s.title)}</title>
<meta name="description" content="${esc(s.description)}">
<meta name="theme-color" content="#0b1220">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(s.title)}"><meta property="og:description" content="${esc(s.description)}"><meta property="og:image" content="assets/og.jpg">
<link rel="icon" type="image/svg+xml" href="assets/logomark.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${s.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/frames/0001.jpg">
<link rel="stylesheet" href="_shared/premium2.css">
<link rel="stylesheet" href="_shared/indeed.css">
<style>:root{--bg:${s.bg};--bg2:${s.bg2};--bg3:${s.bg3};--ink:${s.ink};--muted:${s.muted};--accent:${s.accent};--navy:${s.navy};--disp:${s.disp};--sans:${s.sans}}</style>
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Electrician', name: s.wm, url: 'https://www.indeedelectric.ca/', telephone: s.tel, image: 'assets/og.jpg',
    address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: 'Winkler', addressRegion: 'MB', postalCode: 'R6W 0N6', addressCountry: 'CA' },
    areaServed: s.towns.filter(t => t !== 'Pembina Valley').map(t => ({ '@type': 'City', name: t + ', MB' })),
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
  })}</script>
</head><body>

<!-- ============ LOADER: the logo is traced like a live circuit, the meter climbs to 240V, the mark strikes on, and the screen splits along a lightning seam ============ -->
<div class="ld" id="ld" role="status" aria-label="Loading Indeed Electric">
  <div class="ld-half ld-a"></div><div class="ld-half ld-b"></div>
  <svg class="ld-seam" id="ldseam" viewBox="0 0 100 100" aria-hidden="true"><polyline pathLength="1" points="60,0 45,47 57,47 38,100"/></svg>
  <div class="ld-in">
    <div class="ld-core">
      <div class="ld-glow"></div>
      <svg class="ld-mark" viewBox="${MARK_VB}" aria-hidden="true">
        <g class="ld-fill">${ld.fill}</g>
        <g class="ld-out">${ld.out}</g>
        <path class="ld-spark" pathLength="1" d="${MARK[1][1]}"/>
        <path class="ld-spark s2" pathLength="1" d="${MARK[4][1]}"/>
      </svg>
    </div>
    <div class="ld-meter">
      <div class="ld-v"><span id="ldv">000</span><i>V</i></div>
      <div class="ld-wire"><b id="ldw"></b></div>
      <div class="ld-cap"><span class="c1">Energizing the Pembina Valley</span><span class="c2">Power on</span></div>
    </div>
  </div>
</div>

<nav id="nav" aria-label="Main">
  <a class="brand" href="#top" aria-label="Indeed Electric, back to top">${logo('logo')}</a>
  <div class="nl"><a href="#worries">Your worries</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#quote">Contact</a></div>
  <div class="nr">
    <a class="ncall" href="tel:${s.tel}" data-hot><span class="live" aria-hidden="true"></span><span class="t">24/7</span><span class="n">${esc(s.phone)}</span></a>
    <a class="btn btn-p btn-s" href="#quote" data-magnetic><span>Free quote</span></a>
  </div>
</nav>

<main>
<!-- ============ HERO: scroll powers the room on (100 frames from the real restaurant job) ============ -->
<section class="stage" id="top">
  <div class="pin">
    <canvas id="hero" aria-label="A restaurant dining room Indeed Electric wired, going from dark to fully lit as you scroll" role="img"></canvas>
    <div class="hud">
      <div class="h-copy" id="hcopy">
        <div class="kicker"><span class="live" aria-hidden="true"></span>${esc(s.eye)}</div>
        <h1>${s.h1.map(l => `<span class="ln"><span>${l}</span></span>`).join('')}</h1>
        <p class="lede">${s.lede}</p>
        <div class="ctas">
          <a class="btn btn-p" href="#quote" data-magnetic><span>Get my free quote</span>${I.arrow}</a>
          <a class="btn btn-g" href="tel:${s.tel}"><span>${I.phone}${esc(s.phone)}</span></a>
        </div>
      </div>
      <a class="h-rate" id="hrate" href="${s.googleUrl}" target="_blank" rel="noopener">
        ${G}<div><div class="hr-top"><b>${s.rating.score}</b>${stars()}</div><span>${s.rating.count} of ${s.rating.count} Google reviews are five stars</span></div>
      </a>
      <div class="hcap" data-from="0.24" data-to="0.42"><div class="kk">${s.cap1.k}</div><h2>${s.cap1.h}</h2></div>
      <div class="hcap" data-from="0.6" data-to="0.97"><div class="kk">${s.cap2.k}</div><h2>${s.cap2.h}</h2></div>
      <div class="hint" id="hint"><span>Scroll to power up</span><i></i></div>
    </div>
  </div>
</section>

<!-- ============ PILLARS + TOWN TICKER ============ -->
<section class="blk pillars-s">
  <div class="wrap pillars">
    ${s.pillars.map((p, i) => `<div class="pl" data-reveal style="transition-delay:${i * 90}ms">${I[p.icon]}<h3>${p.h}</h3><p>${p.p}</p></div>`).join('\n    ')}
  </div>
  <div class="ticker" aria-label="Service area: ${esc(s.towns.join(', '))}"><div class="tk-track">${ticker}${ticker}</div></div>
</section>

<!-- ============ AGITATION ============ -->
<section class="blk pain">
  <div class="wrap pain-g">
    <div><div class="kk" data-reveal>${s.pain.k}</div><h2 class="h2 sx">${s.pain.h}</h2></div>
    <div class="pain-p">${s.pain.p.map(p => `<p data-reveal>${p}</p>`).join('')}</div>
  </div>
  <div class="wrap wx" id="wx" role="navigation" aria-label="The six worries">
    <div class="wx-k">The six we hear most</div>
    <ol class="wx-l">
      ${s.worries.map((w, i) => `<li style="--i:${i}"><a href="#worry-${i + 1}"><i aria-hidden="true"></i><span class="wx-n">${pad(i + 1)}</span><span class="wx-t">${esc(w.short)}</span></a></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<!-- ============ OBJECTIONS (the centrepiece) ============ -->
<section class="blk worries" id="worries">
  <div class="wrap">
    <div class="w-head"><div class="kk" data-reveal>${s.worriesHead.k}</div><h2 class="h2 sx">${s.worriesHead.h}</h2></div>
    <div class="wlist" id="wlist">
      <div class="wire" aria-hidden="true"><i></i><b></b></div>
      ${s.worries.map(worry).join('\n    ')}
    </div>
  </div>
</section>

<!-- ============ BAND ============ -->
<section class="blk band" id="band">
  <img src="assets/band.jpg" alt="Finished restaurant dining room with copper pendant lights, wired by Indeed Electric" loading="lazy">
  <div class="band-cap wrap"><div class="kk" data-reveal>${s.band.k}</div><h2 class="h2 sx">${s.band.h}</h2></div>
  <div class="band-credit">${s.band.cap}</div>
</section>

<!-- ============ SERVICES ============ -->
<section class="blk services" id="services">
  <div class="wrap">
    <div class="sec-head"><div class="kk" data-reveal>${s.servicesHead.k}</div><h2 class="h2 sx">${s.servicesHead.h}</h2></div>
    <div class="svc-g">
      ${s.services.map((c, ci) => `<div class="svc">
        <div class="svc-img" data-reveal><img src="assets/${c.img}" alt="${esc(c.alt)}" loading="lazy"></div>
        <div class="svc-h" data-reveal><h3>${esc(c.k)}</h3><span>${pad(c.items.length)} services</span></div>
        <ul>${c.items.map(it => `<li><a href="#quote" data-svc="${esc(ci === 0 ? 'Residential' : 'Commercial')}" data-item="${esc(it)}"><span>${esc(it)}</span><i class="sw" aria-hidden="true"></i></a></li>`).join('')}</ul>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- ============ ON THE JOB (pinned horizontal pan) ============ -->
<section class="blk work" id="work">
  <div class="pan" id="pan">
    <div class="pan-track" id="ptrack">
      <div class="pan-head"><div class="kk">${s.workHead.k}</div><h2 class="h2">${s.workHead.h}</h2><p class="pan-hint">${I.arrow}<span>Keep scrolling</span></p></div>
      ${s.work.map((w, i) => `<figure class="pp${w.tall ? ' tall' : ''}"><img src="assets/${w.img}" alt="${esc(w.c)}" loading="lazy"><figcaption><span>${pad(i + 1)} / ${pad(s.work.length)}</span>${esc(w.c)}</figcaption></figure>`).join('\n      ')}
    </div>
  </div>
</section>

<!-- ============ REVIEWS CAROUSEL (auto-rotating + draggable) ============ -->
<section class="blk reviews" id="reviews">
  <div class="wrap rv-head">
    <div><div class="kk" data-reveal>${s.reviewsHead.k}</div><h2 class="h2 sx">${s.reviewsHead.h}</h2></div>
    <a class="score" href="${s.googleUrl}" target="_blank" rel="noopener" data-reveal>
      <div class="sc-n">${s.rating.score}</div>
      <div class="sc-r">${stars()}<span>${s.rating.count} Google reviews · 100% five-star</span><em>Read them on Google ${I.arrow}</em></div>
    </a>
  </div>
  <div class="rc" id="rc" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
    <div class="rc-track" id="rct">
      ${s.reviews.map(rcard).join('\n      ')}
    </div>
  </div>
  <div class="wrap rc-ctl">
    <span class="rc-hint">Drag, swipe, or use the arrows</span>
    <div><button class="rc-b" id="rcp" aria-label="Previous review">${I.left}</button><button class="rc-b" id="rcn" aria-label="Next review">${I.arrow}</button></div>
  </div>
</section>

<!-- ============ QUOTE ============ -->
<section class="blk quote" id="quote">
  <div class="q-bg" aria-hidden="true"><img src="assets/switchgear.jpg" alt="" loading="lazy"></div>
  <div class="wrap q-g">
    <div class="q-l">
      <div class="kk" data-reveal>${s.quote.k}</div>
      <h2 class="h2 sx">${s.quote.h}</h2>
      <ol class="steps">${s.quote.steps.map((st, i) => `<li data-reveal><span class="sn">${pad(i + 1)}</span><div><b>${st.h}</b><p>${st.p}</p></div></li>`).join('')}</ol>
      <a class="bigcall" href="tel:${s.tel}" data-reveal><span class="live" aria-hidden="true"></span><span><small>Call or text, 24/7 for emergencies</small>${esc(s.phone)}</span></a>
      <p class="ps" data-reveal>${s.quote.ps}</p>
    </div>
    <form class="qf" id="qf" novalidate data-reveal>
      <div class="qf-in">
        <div class="qf-h"><h3>Get my free quote</h3><span>Takes 60 seconds</span></div>
        <div class="fg">
          <label><span>First name*</span><input name="first" autocomplete="given-name" required></label>
          <label><span>Last name*</span><input name="last" autocomplete="family-name" required></label>
          <label><span>Phone*</span><input name="phone" type="tel" autocomplete="tel" required></label>
          <label><span>Email*</span><input name="email" type="email" autocomplete="email" required></label>
          <label class="full"><span>Street address*</span><input name="address" autocomplete="street-address" required></label>
          <label class="full"><span>What kind of job?</span><select name="type">${s.quote.options.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>
          <label class="full"><span>Tell us how we can help*</span><textarea name="msg" rows="4" required placeholder="e.g. Breaker keeps tripping when the dryer runs"></textarea></label>
        </div>
        <button class="btn btn-p btn-w" type="submit" data-magnetic><span>Send my request</span>${I.arrow}</button>
        <p class="fine">${I.check} Same-day call back. No obligation, no pressure.</p>
      </div>
      <div class="qf-ok" aria-live="polite"><div class="ok-mark">${I.check}</div><h3>Got it<span id="okn"></span>.</h3><p>Expect our call today. Can’t wait? <a href="tel:${s.tel}">${esc(s.phone)}</a></p></div>
    </form>
  </div>
</section>

<!-- ============ FIND US (Google map, tinted to the site palette) ============ -->
<section class="blk find" id="find">
  <div class="wrap find-g">
    <div class="find-l">
      <div class="kk" data-reveal>Find us</div>
      <h2 class="h2 sx">Right here <em>in Winkler.</em></h2>
      <p data-reveal>Our shop is on Adora Ave in Winkler. Most days the crew is out on calls across the Pembina Valley, so ring ahead and we’ll come to you.</p>
      <dl class="find-addr" data-reveal>
        <div><dt>Shop</dt><dd>${esc(s.address)}<br>${esc(s.city)}</dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${s.tel}">${esc(s.phone)}</a></dd></div>
        <div><dt>Hours</dt><dd>On call 24/7 for emergencies</dd></div>
      </dl>
      <div class="find-cta" data-reveal>
        <a class="btn btn-p" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent('Indeed Electric, ' + s.address + ', ' + s.city)}" target="_blank" rel="noopener" data-magnetic><span>Get directions</span>${I.arrow}</a>
        <a class="btn btn-g" href="${s.googleUrl}" target="_blank" rel="noopener"><span>View on Google</span></a>
      </div>
    </div>
    <div class="map" id="map" data-reveal>
      <iframe src="https://www.google.com/maps?q=${encodeURIComponent('Indeed Electric, ' + s.address + ', ' + s.city)}&amp;z=14&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map: Indeed Electric, ${esc(s.address)}, ${esc(s.city)}" tabindex="-1"></iframe>
      <div class="map-vig" aria-hidden="true"></div>
      <div class="map-pin" aria-hidden="true"></div>
      <div class="map-card" aria-hidden="true">${mark('map-mark')}<div><b>Indeed Electric</b><span>${esc(s.address)}, Winkler</span></div></div>
      <button class="map-shield" type="button" aria-label="Explore the map"><span>Click to explore map</span></button>
    </div>
  </div>
</section>
</main>

<!-- ============ FOOTER (engine adds the aurora + particles; indeed.js adds a second aurora and sparks) ============ -->
<footer class="blk">
  <div class="wrap ft">
    <div class="ft-cta">
      <p class="h2">Power out? Panel buzzing? <em>Call now.</em></p>
      <a class="btn btn-p" href="tel:${s.tel}" data-magnetic><span>${I.phone}${esc(s.phone)}</span></a>
    </div>
    <div class="ft-cols">
      <div class="ft-brand">${mark('ft-mark')}<p>Residential, commercial and agricultural electricians. Powering the Pembina Valley from Winkler, Manitoba.</p><a class="ft-rate" href="${s.googleUrl}" target="_blank" rel="noopener">${G}<b>${s.rating.score}</b>${stars()}<span>${s.rating.count} reviews</span></a></div>
      <div><h4>Contact</h4><a href="tel:${s.tel}">${esc(s.phone)}</a><span>${esc(s.address)}</span><span>${esc(s.city)}</span><span class="ft-live"><i class="live"></i>On call 24/7</span></div>
      <div><h4>Service area</h4>${s.towns.filter(t => t !== 'Pembina Valley').map(t => `<span>${esc(t)}</span>`).join('')}<span>and the Pembina Valley</span></div>
      <div><h4>Explore</h4><a href="#worries">Your worries, answered</a><a href="#services">Services</a><a href="#work">On the job</a><a href="#reviews">Reviews</a><a href="#quote">Free quote</a><a href="#find">Find us</a></div>
    </div>
    <div class="ft-word" aria-hidden="true">${logo('ft-logo', '')}</div>
    <div class="ft-bot"><span>© ${new Date().getFullYear()} Indeed Electric. All rights reserved.</span><span>Winkler, Manitoba</span><a href="#top" class="totop">Back to top ${I.up}</a></div>
  </div>
</footer>

<div class="mbar" id="mbar"><a class="btn btn-g" href="tel:${s.tel}"><span>${I.phone}Call</span></a><a class="btn btn-p" href="#quote"><span>Free quote</span>${I.arrow}</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js"></script>
<script src="_shared/indeed.js"></script>
</body></html>`;
};
