// site.config.mjs — Indeed Electric (Winkler, MB). All copy, palette and data live here.
// Template: templates/indeed.mjs · Assets: node prep-indeed.mjs (real photos, no AI renders) · Build: ./build.sh
// Reviews are verbatim from Google (pulled 2026-12-08). See ../research/google-reviews.md.

const G = 'https://www.google.com/maps?cid=6482712150536831739';

export default {
  slug: 'indeed',
  template: 'indeed',
  style: 'B',                       // scroll-scrub hero: the room "powers on" as you scroll
  wm: 'Indeed Electric',
  concept: 'Electricians in the Pembina Valley',
  title: 'Indeed Electric | Winkler Electricians · Pembina Valley, Manitoba',
  description: 'Residential, commercial and agricultural electricians in Winkler, Manitoba. 5.0 stars on Google, every review five stars. On call 24/7. Free written quotes.',

  phone: '(204) 312-7188', tel: '+12043127188',
  address: '947 Adora Ave', city: 'Winkler, MB R6W 0N6',
  towns: ['Winkler', 'Morden', 'Altona', 'Carman', 'Morris', 'Pembina Valley'],
  googleUrl: G,
  rating: { score: '5.0', count: 14 },

  // ---- design (OKLCH, brand amber #FAA819 + navy #164058 + night #010310) ----
  // Scene: 9:40 pm in January, the panel is dead, and a work light comes on in the dark.
  font: 'Archivo:wdth,wght@62..125,300..700&family=Teko:wght@400;500;600',
  disp: "'Teko',sans-serif", sans: "'Archivo',sans-serif",
  bg: 'oklch(0.155 0.028 252)', bg2: 'oklch(0.195 0.034 248)', bg3: 'oklch(0.235 0.04 246)',
  ink: 'oklch(0.955 0.008 85)', muted: 'oklch(0.72 0.018 250)',
  accent: 'oklch(0.8 0.158 72)', navy: 'oklch(0.38 0.07 236)',

  // ---- hero ----
  eye: 'Pembina Valley electricians · On call 24/7',
  h1: ['Calls back.', 'Shows up.', '<em>Cleans up.</em>'],
  lede: 'Homes, shops, farms and restaurants from Winkler to Morris. Fourteen Google reviews, fourteen five-stars, and one written price before we touch a wire.',
  cap1: { k: '9:40 pm, mid-January', h: 'Breaker’s gone.<br>House is <em>dark.</em>' },
  cap2: { k: 'Same-day call-out', h: 'One call.<br>Lights <em>on.</em>' },

  // ---- the four things their current site leads with ----
  pillars: [
    { icon: 'pin', h: 'Local & proud', p: 'Based on Adora Ave in Winkler, serving the whole Pembina Valley.' },
    { icon: 'bolt', h: '24/7 response', p: 'Accidents don’t follow the 9 to 5, so neither do we.' },
    { icon: 'tag', h: 'Fair prices', p: 'Every reviewer who rated our price called it great or reasonable.' },
    { icon: 'check', h: 'High quality', p: 'Done properly, to professional standards, the first time.' },
  ],

  // ---- agitation ----
  pain: {
    k: 'Let’s be honest',
    h: 'You’re not worried we can’t do the work. You’re worried we’ll <em>waste your day.</em>',
    p: [
      'You’ve been here before. The voicemail nobody returned. The morning you took off while the driveway stayed empty. The quote that read like a typo. The drywall dust you were still finding a week later.',
      'Every one of those is a promise somebody broke. So we wrote down the six worries we hear most, and handed the microphone to our customers. <b>Not our words. Theirs.</b>',
    ],
  },

  // ---- objections: the centrepiece. Max 2 real reviews each, no review reused. ----
  worriesHead: {
    k: 'Six worries · Real answers',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
  },
  worries: [
    {
      q: 'Will you actually call me back, or am I going to have to chase you?',
      short: 'Calls you back',
      promise: 'We answer. Or we call you back the same day.',
      p: 'No phone tag. No “someone will get back to you.” Call during the day and you get a straight answer. Call at 2 a.m. with a dead panel and you still get one, because we’re on call 24/7. Breakers don’t trip on a schedule, so we don’t keep one.',
      proof: 'Response time reported on Google: <b>0 to 1 hour</b>',
      reviews: [
        { n: 'henry ekk', d: 'Oct 2026', t: 'Furnace repair', q: 'My furnace stopped working during the winter, and I was really worried about how quickly it could be fixed. I called Indeed Electric, and <mark>they came out the very same day</mark> to take a look. … I really appreciated their prompt response, professionalism, and dedication to getting the job done.' },
        { n: 'Jeremy Lacke', d: 'Sep 2026', t: 'Outdoor sauna hookup', q: 'Hooked up our outdoor electric sauna quickly and efficiently! <mark>Great service and communication!</mark>' },
      ],
    },
    {
      q: 'Are you actually going to show up, or did I take the morning off for nothing?',
      short: 'Shows up on time',
      promise: 'We give you a time. We’re in your driveway at that time.',
      p: 'Your morning off is worth something. You get a real arrival window, a heads-up if anything changes, and a truck stocked well enough to finish in one visit, not three. If we say Tuesday at nine, it’s Tuesday at nine.',
      reviews: [
        { n: 'Jonas Peters', d: 'Sep 2026', t: 'Level 2 EV charger', q: 'Communication was clear, <mark>they arrived when promised</mark>, and their pricing was very reasonable. The installation was completed professionally and everything went smoothly.' },
        { n: 'Fix Pal', d: 'Sep 2026', t: '220V outlets + LED sign', q: 'Every project has been <mark>completed quickly, efficiently, and with quality workmanship.</mark> They’re reliable, professional, and easy to work with, and everything is always done right.' },
      ],
    },
    {
      q: 'Will you explain what’s wrong, or just bury me in jargon?',
      short: 'Explains it plainly',
      promise: 'Plain English. Before we touch a wire.',
      p: 'We show you what we found, explain what it means for your home in words you’d use at the kitchen table, and lay out your options, cheapest first. You’ll know exactly what you’re paying for and why. No upsell dressed up as a code requirement.',
      reviews: [
        { n: 'Eugen Schulz', d: 'Sep 2026', t: 'Residential', q: 'He was professional, reliable, knowledgeable, and did an excellent job. He <mark>took the time to explain everything clearly</mark> and made sure the work was done properly.' },
        { n: 'DBRailing', d: 'Sep 2026', t: 'Workshop subpanel', q: 'I had Pascal install a subpanel in my workshop, run the wiring from the main panel, and take care of all the electrical work. … very friendly, <mark>knowledgeable, and clearly knows what he’s doing.</mark>' },
      ],
    },
    {
      q: 'Are you going to throw out a crazy-high quote and see if it sticks?',
      short: 'Prices it fairly',
      promise: 'One honest price. In writing. Before work starts.',
      p: 'No “we’ll see once we open it up.” No mystery line items on the invoice. You get a clear written quote, and if something unexpected turns up behind the drywall, you hear about it and approve it before a single extra dollar is spent.',
      proof: '<b>5 of 5</b> Google reviewers who rated our price chose “Great” or “Reasonable”',
      reviews: [
        { n: 'Josef Werner', d: 'Aug 2026', t: 'Restaurant build-out', tag: 'Price: Reasonable', q: 'Even when we made last-minute changes during the renovation, the team responded quickly, found great solutions, and made the entire process stress-free. <mark>They were honest, reliable, hardworking</mark>, and always willing to go the extra mile.' },
        { n: 'Jonas Scheling', d: 'Sep 2026', t: 'Installation', tag: 'Price: Great', q: '<mark>Great to deal with.</mark> Good work' },
      ],
    },
    {
      q: 'Am I going to be cleaning up dust and wire scraps after you leave?',
      short: 'Leaves it clean',
      promise: 'We leave it cleaner than we found it.',
      p: 'Drop sheets go down before the tools come out. Offcuts, wire clippings, boxes and drywall dust leave in our truck, not your garbage can. Then we walk the job with you before we pack up, so the only sign we were there is the thing that finally works.',
      reviews: [
        { n: 'S G', d: 'Sep 2026', t: 'Panel upgrade + kitchen', q: 'Hired Indeed Electric for some residential electrical work like panel upgrades, lights and outlets as well as kitchen appliances. … The team was professional and <mark>took the time to ensure everything was done right.</mark> They take pride in the quality of their work' },
        { n: 'JG', d: 'Sep 2026', t: 'Home upgrades', q: 'I hired Indeed Electric to do some upgrades in my house. They were <mark>professional, efficient and had great workmanship.</mark>' },
      ],
    },
    {
      q: 'It’s only a small job. Will you even bother quoting it?',
      short: 'Quotes small jobs',
      promise: 'One outlet. One light. One breaker. We’ll come.',
      p: 'Some of our favourite calls are the small ones: a yard light, a hot tub hookup, a breaker that keeps tripping. No “we’re booked till spring,” no inflated minimum to make it worth our while. If it matters to you, it’s worth the drive.',
      proof: 'Job size reported on Google: <b>CA$1 to 500</b>',
      reviews: [
        { n: 'Andreas Block', d: 'Nov 2026', t: 'Evening call + yard light', tag: 'Price: Great', q: 'Called them out to a service on a evening, they showed up and finished the work on same evening and professionally. Also had <mark>a outside yard light installed</mark> amazing experience.' },
        { n: 'kevin felski', d: 'Sep 2026', t: 'Hot tub + 220V', tag: 'Price: Great', q: 'Needed my hot tub wired up, aswell as my kitchen needed 220v. <mark>Indeed did an incredible job.</mark> Would hire them again.' },
      ],
    },
  ],

  // ---- wide band (the restaurant job, from the client's own Google review photos) ----
  band: { k: 'Same crew, any size', h: 'From one yard light to a <em>full restaurant</em> build-out.', cap: 'Restaurant build-out wired by Indeed. Photo from the owner’s Google review.' },

  // ---- services (verbatim from indeedelectric.ca) ----
  servicesHead: { k: 'What we wire', h: 'Homes. Shops. Farms. <em>Restaurants.</em>' },
  services: [
    { k: 'Residential', img: 'residential.jpg', alt: 'Kitchen with pendant lighting', items: ['New construction', 'Panel upgrades', 'Hydro service upgrades', 'Renovations & additions', 'Troubleshooting', 'Furnace repair', 'EV charger installs', 'Hot tub installs', 'Lighting upgrades'] },
    { k: 'Commercial & agricultural', img: 'commercial.jpg', alt: 'Open control panel with PLC wiring', items: ['New construction', 'Control panel & PLC troubleshooting', 'Equipment electrical installation', 'Service upgrades', 'Machine maintenance', 'CNC troubleshooting', 'Crane troubleshooting', 'Bin fan & dryer installs', 'Conveyor controls'] },
  ],

  // ---- job-site strip (real photos) ----
  workHead: { k: 'On the job', h: 'Real jobs. Real crew. <em>Across the valley.</em>' },
  work: [
    { img: 'job-roof.jpg', c: 'Up on the roof', tall: true },
    { img: 'job-mast.jpg', c: 'Service mast & meter base' },
    { img: 'job-storefront.jpg', c: 'Storefront fit-out' },
    { img: 'job-install.jpg', c: 'Feature wall rough-in' },
    { img: 'job-counter.jpg', c: 'Under-counter LED lighting' },
    { img: 'job-shop.jpg', c: 'Home base · 947 Adora Ave', tall: true },
  ],

  // ---- review carousel: all 14 Google reviews + the one testimonial on their site ----
  reviewsHead: { k: 'Google reviews', h: 'Fourteen reviews. <em>Fourteen five-stars.</em>' },
  reviews: [
    { n: 'Josef Werner', d: 'Aug 2026', t: 'Restaurant build-out', q: 'What an incredible experience! Working with Indeed Electric on our new restaurant was one of the best decisions we made. They exceeded every single expectation we had! … Their workmanship is outstanding, and the quality of their work speaks for itself.' },
    { n: 'Andreas Block', d: 'Nov 2026', t: 'Evening service call', q: 'Absolutely amazing and hardworking guys! Called them out to a service on a evening, they showed up and finished the work on same evening and professionally. … HIGHLY RECOMMEND!!' },
    { n: 'Jonas Peters', d: 'Sep 2026', t: 'Level 2 EV charger', q: 'Communication was clear, they arrived when promised, and their pricing was very reasonable. … Our family trusts Indeed Electric, and they’ll be our first call for any future electrical projects.' },
    { n: 'DBRailing', d: 'Sep 2026', t: 'Workshop subpanel', q: 'I had Pascal install a subpanel in my workshop, run the wiring from the main panel, and take care of all the electrical work. Everything was done professionally and properly.' },
    { n: 'Eugen Schulz', d: 'Sep 2026', t: 'Residential', q: 'He took the time to explain everything clearly and made sure the work was done properly. … Would definitely recommend him to anyone looking for a trustworthy electrician.' },
    { n: 'henry ekk', d: 'Oct 2026', t: 'Furnace repair', q: 'My furnace stopped working during the winter … they came out the very same day to take a look. They went above and beyond, putting in extra hours to make sure my furnace was up and running again.' },
    { n: 'S G', d: 'Sep 2026', t: 'Panel upgrade + kitchen', q: 'Their service was excellent and reliable from start to finish. The team was professional and took the time to ensure everything was done right.' },
    { n: 'Fix Pal', d: 'Sep 2026', t: '220V outlets + LED sign', q: 'We’ve had Indeed Electric complete several electrical projects at our workplace … Every project has been completed quickly, efficiently, and with quality workmanship.' },
    { n: 'kevin felski', d: 'Sep 2026', t: 'Hot tub + 220V', q: 'Needed my hot tub wired up, aswell as my kitchen needed 220v. Indeed did an incredible job. Would hire them again.' },
    { n: 'Jeremy Lacke', d: 'Sep 2026', t: 'Outdoor sauna', q: 'Hooked up our outdoor electric sauna quickly and efficiently! Great service and communication!' },
    { n: 'JG', d: 'Sep 2026', t: 'Home upgrades', q: 'I hired Indeed Electric to do some upgrades in my house. They were professional, efficient and had great workmanship. I highly recommend Indeed Electric.' },
    { n: 'Justin felski', d: 'Mar 2026', t: 'Shop wiring', q: 'Wired up my shop, best electrical company in winkler💪' },
    { n: 'Daniel Brauer', d: 'Oct 2026', t: 'Service', q: 'Amazing service and Amazing quality work' },
    { n: 'Jonas Scheling', d: 'Sep 2026', t: 'Installation', q: 'Great to deal with. Good work' },
    { n: 'Andy', d: '', t: 'Testimonial', src: 'site', q: 'Never had any issues with previous electricians, but also never had an outstanding service like Indeed provided. Already recommended them to all our friends' },
  ],

  // ---- quote / close ----
  quote: {
    k: 'Free quote · No pressure',
    h: 'Tell us what’s not working. <em>We’ll tell you what it costs.</em>',
    steps: [
      { h: 'We call you back today.', p: 'A real person, the same day. Emergencies, any hour.' },
      { h: 'We show up on time.', p: 'A real arrival window, not “sometime Thursday.”' },
      { h: 'You get one written price.', p: 'Plain English. Approved by you before work starts.' },
      { h: 'We do it right, then clean up.', p: 'Walked through with you before we leave.' },
    ],
    ps: '<b>P.S.</b> Only a small job? Call anyway. A yard light is worth our drive.',
    options: ['Residential', 'Commercial', 'Agricultural', 'EV charger', 'Panel / service upgrade', 'Emergency', 'Small job', 'Something else'],
  },
};
