# Indeed Electric website

Marketing site for Indeed Electric (Winkler, Manitoba).

- Live site: https://indeedelectric.vercel.app (Vercel project `indeed-electric`, connected to this repo: every push to `main` redeploys). Note: `indeed-electric.vercel.app` belongs to a different Vercel account, not this project.
- Built site: `site-kit/dist/indeed/` (static HTML, served as-is by Vercel via `vercel.json`).
- Copy and settings: `site-kit/site.config.mjs` (hero, the six worries with their Google review answers, services, reviews carousel, quote form).
- Page template: `site-kit/templates/indeed.mjs`, `indeed.css`, `indeed.js` (loader, hero "lights on" scrub, worries wire, pinned job pan, reviews carousel).
- Photos and hero frames: generated into `site-kit/work/indeed/` by `site-kit/prep-indeed.mjs` from `brand-assets/` (real photos only, no AI renders).
- Research notes: `research/google-reviews.md` (all 14 Google reviews verbatim, objection-to-review mapping, photo sources).

## Making changes

```bash
cd site-kit
./build.sh        # rebuilds dist/indeed from the config + template
```

Delete `site-kit/work/indeed/frames/manifest.json` first if you change the hero photo, so the frames are regenerated.

## Before launch

- The quote form is front-end only. Point it at Formspree, Netlify Forms or the CRM.
- Confirm the promises in the worries section with the owner (same-day callback, arrival window, written quote, cleanup).
- Get Josef Werner's OK to use his Google review photos of the restaurant job.
