// prep-indeed.mjs — turns Indeed Electric's REAL photos into site assets (no AI renders).
//  1. Hero "lights on" scrub: 100 frames from the restaurant job photo (dark room -> flicker -> lit, slow push-in).
//  2. Web-sized copies of the job photos, logo SVGs.
// Run: node prep-indeed.mjs   (then ./build.sh)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';

const SRC = '../brand-assets';
const OUT = 'work/indeed/img';
const FR = 'work/indeed/frames';
rmSync(FR, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true }); mkdirSync(FR, { recursive: true });
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);

// ---------- 1. hero frames ----------
const N = 100, W = 1440, H = 810;
const srcW = 2400, srcH = 1351;
const hero = `${SRC}/google-photos/j02.jpg`;
// light level per frame: dark breathing room -> fluorescent strike -> full light
// frames 0-41 dark (hero copy + caption 1), 42-49 strike, 50-62 warm up, 63-99 lit (caption 2)
const flick = { 42: .46, 43: .16, 44: .12, 45: .6, 46: .26, 47: .2, 48: .74, 49: .5 };
const L = i => {
  if (i < 42) return .08 + .04 * Math.sin(i / 41 * Math.PI);            // pendants glowing, room dark
  if (flick[i] != null) return flick[i];
  if (i < 63) { const t = (i - 50) / 13; return .6 + .4 * (1 - Math.pow(1 - t, 3)); } // ease to full
  return 1;
};
for (let i = 0; i < N; i++) {
  const p = i / (N - 1);
  const z = 1 + 0.13 * p;                                   // constant-velocity push-in
  const cw = Math.round(srcW / z), ch = Math.round(cw * 9 / 16);
  const cx = 1200 + 140 * p, cy = 690 - 30 * p;             // drift toward the booth + pendant
  const x = Math.round(Math.min(srcW - cw, Math.max(0, cx - cw / 2)));
  const y = Math.round(Math.min(srcH - ch, Math.max(0, cy - ch / 2)));
  const l = L(i), mid = Math.pow(l, 1.7), hi = Math.pow(l, .55);
  const curves = l >= .999 ? 'curves=master=0/0 0.5/0.53 1/1'
    : `curves=master=0/0 0.35/${(0.35 * mid).toFixed(4)} 0.72/${(0.72 * hi).toFixed(4)} 1/1`;
  const vig = l >= .999 ? 'vignette=PI/5' : `vignette=PI/${(3.2 + 1.8 * l).toFixed(2)}`;
  ff('-i', hero, '-vf', `crop=${cw}:${ch}:${x}:${y},scale=${W}:${H}:flags=lanczos,${curves},${vig}`,
     '-q:v', '5', `${FR}/${String(i + 1).padStart(4, '0')}.jpg`);
}
writeFileSync(`${FR}/manifest.json`, JSON.stringify({ count: N, w: W, h: H }));
console.log(`hero: ${N} frames`);

// ---------- 2. photos ----------
const photo = (src, out, long = 1800, q = 4) =>
  ff('-i', src, '-vf', `scale='if(gt(iw,ih),min(${long},iw),-2)':'if(gt(iw,ih),-2,min(${long},ih))':flags=lanczos`, '-q:v', String(q), `${OUT}/${out}`);
const G = `${SRC}/google-photos`;
photo(`${G}/j01.jpg`, 'band.jpg', 2200);          // wide restaurant: midband
photo(`${SRC}/kitchen-pendants.jpg`, 'residential.jpg', 1500);
photo(`${G}/j11.jpg`, 'commercial.jpg', 1500);    // PLC control panel
photo(`${G}/j08.jpg`, 'job-roof.jpg', 1400);      // crew on the roof
photo(`${G}/j07.jpg`, 'job-mast.jpg', 1500);      // service mast
photo(`${G}/j13.jpg`, 'job-storefront.jpg', 1500);
photo(`${G}/j16.jpg`, 'job-install.jpg', 1500);
photo(`${G}/j05.jpg`, 'job-counter.jpg', 1500);   // LED counter, finished
photo(`${SRC}/shop-door.jpg`, 'job-shop.jpg', 1400);
photo(`${SRC}/switchgear-hero.png`, 'switchgear.jpg', 1600, 5);
// social share card from the lit hero frame
ff('-i', `${FR}/0100.jpg`, '-vf', 'crop=1440:756:0:27,scale=1200:630', '-q:v', '4', `${OUT}/og.jpg`);
copyFileSync(`${SRC}/logo-horizontal.svg`, `${OUT}/logo-horizontal.svg`);
copyFileSync(`${SRC}/logomark.svg`, `${OUT}/logomark.svg`);
console.log('photos done');
