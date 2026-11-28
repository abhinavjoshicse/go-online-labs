/* ==========================================================================
   DATA
   ========================================================================== */
const PROJECTS = [
  { id: 'p01', title: 'Suraksha Cement — 50kg bag redesign', category: 'packaging', size: 'lg', image: 'https://picsum.photos/seed/p01-suraksha-cement/900/900', client: 'Suraksha Cement Ltd.', year: '2024', description: 'A redesign of the 50kg HDPE sack, built for legibility on a dealer shelf and at highway speed, holding registration on high-speed rotogravure printing.' },
  { id: 'p02', title: 'Anna Agro Foods — PP sack & pouch system', category: 'packaging', size: 'wide', image: 'https://picsum.photos/seed/p02-anna-agro/900/600', client: 'Anna Agro Foods', year: '2023', description: 'A shared system across woven PP sacks, pouches and cartons, scaling from 25kg sacks to 500g retail pouches without redrawing artwork.' },
  { id: 'p03', title: 'Rootcamp — logo & identity system', category: 'branding', size: 'wide', image: 'https://picsum.photos/seed/p03-rootcamp/900/600', client: 'Rootcamp Outdoor Co.', year: '2024', description: 'Identity for a trekking gear startup, built around a wordmark referencing contour lines and a flexible badge system for tags and social content.' },
  { id: 'p04', title: 'Nimbus Textiles — brand refresh', category: 'branding', size: 'tall', image: 'https://picsum.photos/seed/p04-nimbus/700/900', client: 'Nimbus Textiles', year: '2022', description: 'A refresh of a thirty-year-old textile export brand, keeping its equity while modernising the mark, palette and stationery for international buyers.' },
  { id: 'p05', title: 'Kavya Living — ecommerce website', category: 'web', size: 'sm', image: 'https://picsum.photos/seed/p05-kavya-living/800/600', client: 'Kavya Living', year: '2024', description: 'An image-led storefront for a home decor label, with a product configurator and a checkout flow tuned for mobile shoppers.' },
  { id: 'p06', title: 'Trailhead Outdoors — website redesign', category: 'web', size: 'sm', image: 'https://picsum.photos/seed/p06-trailhead/800/600', client: 'Trailhead Outdoors', year: '2023', description: 'A content-first rebuild replacing a slow template site with a light, editorial layout that loads well on patchy trekking-route connections.' },
  { id: 'p07', title: 'Anand Traders — annual report', category: 'print', size: 'wide', image: 'https://picsum.photos/seed/p07-anand-traders/900/600', client: 'Anand Traders', year: '2023', description: 'A sixty-page annual report structured on a strict grid so finance, operations and leadership could contribute copy without breaking layout.' },
  { id: 'p08', title: 'Basera Spices — catalogue & collateral', category: 'print', size: 'lg', image: 'https://picsum.photos/seed/p08-basera-catalogue/900/900', client: 'Basera Spices', year: '2022', description: 'A trade catalogue and collateral system for a spice exporter, handed off print-ready with consistent bleed and dieline conventions.' },
  { id: 'p09', title: 'Sundar Furnishings — social campaign', category: 'social', size: 'wide', image: 'https://picsum.photos/seed/p09-sundar-social/900/600', client: 'Sundar Furnishings', year: '2024', description: 'A festive-season content system of reusable templates, letting an in-house team publish on-brand creative daily without a studio brief.' },
  { id: 'p10', title: 'Little Sprouts — launch content system', category: 'social', size: 'tall', image: 'https://picsum.photos/seed/p10-little-sprouts/700/900', client: 'Little Sprouts', year: '2023', description: 'Launch-week social identity for a children’s nutrition brand, pairing playful illustration with a strict grid from day one.' },
  { id: 'p11', title: 'Metro Bites — signage & wayfinding', category: 'signage', size: 'sm', image: 'https://picsum.photos/seed/p11-metro-bites/800/600', client: 'Metro Bites', year: '2022', description: 'A wayfinding kit for a food court chain covering menu boards, directional signs and washable floor graphics for high traffic.' },
  { id: 'p12', title: 'Green Leaf Café — storefront signage', category: 'signage', size: 'sm', image: 'https://picsum.photos/seed/p12-green-leaf/800/600', client: 'Green Leaf Café', year: '2024', description: 'Storefront and window signage designed to be fabricated locally by any vendor from one clear production file.' }
];

const SERVICES = [
  { id: 'branding', tone: 'branding', title: 'Branding', copy: 'Logo, identity systems and the guidelines that keep them consistent.', icon: 'pen' },
  { id: 'packaging', tone: 'packaging', title: 'Packaging', copy: 'Cement bags, sacks, cartons, labels and pouches, print-ready.', icon: 'box' },
  { id: 'web', tone: 'web', title: 'Web & UI', copy: 'Websites and product interfaces designed and built to launch fast.', icon: 'monitor' },
  { id: 'print', tone: 'print', title: 'Print', copy: 'Reports, catalogues and marketing collateral, built on a grid.', icon: 'printer' },
  { id: 'social', tone: 'social', title: 'Social', copy: 'Content systems and creative templates for in-house teams.', icon: 'chat' },
  { id: 'signage', tone: 'signage', title: 'Signage', copy: 'Environmental graphics and wayfinding, ready for fabrication.', icon: 'sign' }
];

const TESTIMONIALS = [
  { quote: 'They redrew our cement bag in a way our own dealers noticed on day one. Recognition on the highway matters more than most studios realise.', author: 'Operations Head, Suraksha Cement Ltd.' },
  { quote: 'Our old site looked like every other decor brand online. What we got back felt like us, and it converts noticeably better on mobile.', author: 'Founder, Kavya Living' },
  { quote: 'We handed them one campaign brief and got back a system our own team could keep running for months. Most studios skip that handoff.', author: 'Marketing Lead, Sundar Furnishings' }
];

const TEAM = [
  { name: 'Akshay Kumar Sutariya', role: 'CEO', bio: 'Runs the studio and client partnerships, and keeps every brief tied to a business outcome.', instagram: '[INSTAGRAM URL]', linkedin: '[LINKEDIN URL]' },
  { name: 'Abhinav Joshi', role: 'Chief Technology Officer', bio: 'Leads web and product builds, tooling and anything that ships as code.', instagram: '[INSTAGRAM URL]', linkedin: '[LINKEDIN URL]' },
  { name: 'Megha Sharma', role: 'Senior Designer', bio: 'Leads identity and packaging design, from first sketch to press-ready file.', instagram: '[INSTAGRAM URL]', linkedin: '[LINKEDIN URL]' }
];

const TIMELINE = [
  { year: '2016', text: 'Studio founded in a one-room office in Surat, taking on logo and stationery work for local retailers.' },
  { year: '2018', text: 'First industrial client: a full packaging redesign for a regional cement brand.' },
  { year: '2020', text: 'Digital team formed. First website and product UI projects delivered.' },
  { year: '2022', text: 'Crossed 150 projects delivered across branding, packaging and print.' },
  { year: '2025', text: 'A growing studio serving consumer and industrial clients across India.' }
];

const FAQS_SERVICES = [
  { q: 'How long does a typical project take?', a: 'Logo and identity work usually runs four to six weeks. Packaging and websites run six to ten weeks depending on scope, confirmed once the brief is locked.' },
  { q: 'How many revision rounds are included?', a: 'Two structured revision rounds at each major milestone. Extra rounds are billed at an hourly rate agreed upfront, so there are no surprises.' },
  { q: 'Can you print-ready our cement bag or sack artwork?', a: 'Yes. We hand off dielines, bleed and Pantone-matched separations for rotogravure or flexo printing, and can liaise directly with your printer.' },
  { q: 'Do you work with clients outside India?', a: 'Yes, roughly a third of our clients are export-facing manufacturers shipping internationally. All calls and reviews happen over video.' },
  { q: 'What files do we receive at the end?', a: 'Editable source files, print-ready exports, a brand guideline PDF where applicable, and a short usage walkthrough with your team.' },
  { q: 'How does payment work?', a: 'Fifty percent upfront, the remainder split across milestones or due on delivery for smaller projects. Custom quotes for ongoing retainers.' }
];

/* Work page samples. PLACEHOLDERS: swap `src` / `image` for the studio's own files. */
const VIDEOS = [
  { title: 'Product reel — 10s social cut', type: 'Social reel', duration: '0:10', src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_5MB.mp4', description: 'A fast vertical-first cut with punch-in zooms, beat-matched transitions and burned-in captions for silent autoplay.', tags: ['Edit', 'Captions', 'Sound'] },
  { title: 'Brand film — mood teaser', type: 'Brand film', duration: '0:10', src: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_5MB.mp4', description: 'A cinematic teaser built around one emotional beat: graded warm, scored, and cut to hold attention before the logo lands.', tags: ['Colour grade', 'Score', 'Titles'] },
  { title: 'Ambient loop — retail screen', type: 'Motion loop', duration: '0:10', src: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_5MB.mp4', description: 'A seamless loop for in-store displays, colour-matched to the brand palette and exported for 4K signage players.', tags: ['Loop', 'Colour', '4K export'] }
];

/* `before` names the CSS filter that simulates the unedited photo (see .compare-before--*) */
const PHOTO_EDITS = [
  { title: 'Colour grade — interior campaign', type: 'Colour grading', image: 'https://picsum.photos/seed/goonline-interior/1200/800', before: 'flat', note: 'Flat camera profile graded to a warm, consistent campaign look.' },
  { title: 'Exposure recovery — outdoor shoot', type: 'Retouching', image: 'https://picsum.photos/seed/goonline-landscape/1200/800', before: 'dark', note: 'Underexposed RAW lifted, shadows recovered and highlights held.' },
  { title: 'Restoration — archive photo', type: 'Restoration', image: 'https://picsum.photos/seed/goonline-archive/1200/800', before: 'faded', note: 'A faded print scan with its contrast and colour rebuilt.' }
];

const GRAPHICS = [
  { title: 'Festive sale poster', type: 'Campaign', tone: 'social', image: 'assets/img/festive-poster.svg', width: 600, height: 800 },
  { title: 'Logo marks', type: 'Branding', tone: 'branding', image: 'assets/img/logo-marks.svg', width: 800, height: 800 },
  { title: 'Cement bag front panel', type: 'Packaging', tone: 'packaging', image: 'assets/img/cement-bag.svg', width: 600, height: 800 },
  { title: 'Business cards', type: 'Stationery', tone: 'print', image: 'assets/img/business-cards.svg', width: 800, height: 560 },
  { title: 'Event poster', type: 'Print', tone: 'print', image: 'assets/img/event-poster.svg', width: 600, height: 800 },
  { title: 'Launch post', type: 'Social', tone: 'social', image: 'assets/img/social-post.svg', width: 800, height: 800 },
  { title: 'Spice pouch', type: 'Packaging', tone: 'packaging', image: 'assets/img/spice-pouch.svg', width: 600, height: 800 }
];

const ICONS = {
  pen: '<path d="M4 20l1-5 11-11 4 4-11 11-5 1z"/><path d="M14 5l4 4" fill="none"/>',
  box: '<path d="M4 8l8-4 8 4-8 4-8-4z"/><path d="M4 8v9l8 4 8-4V8" fill="none"/><path d="M12 12v9" />',
  monitor: '<rect x="3" y="5" width="18" height="12" rx="1" fill="none"/><path d="M8 21h8M12 17v4"/>',
  printer: '<path d="M6 9V3h12v6" fill="none"/><rect x="4" y="9" width="16" height="8" rx="1" fill="none"/><rect x="7" y="14" width="10" height="7"/>',
  chat: '<path d="M4 5h16v10H9l-5 4V5z" fill="none"/>',
  sign: '<path d="M12 3v18" /><path d="M12 6h8l-2 3 2 3h-8z"/>'
};

const TONES = ['branding', 'packaging', 'web', 'print', 'social', 'signage'];
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', init);

function init() {
  document.documentElement.classList.add('js');
  initActiveNav();
  initThemeToggle();
  initHeaderScroll();
  initMobileMenu();
  initPageTransition();
  initServicesTeaser();
  initMarquee();
  initWordSwap();
  initHeroParallax();
  initPortfolio();
  initLightbox();
  initProcessSteps();
  initStats();
  initTestimonialSlider();
  initAccordion();
  initTeam();
  initTimeline();
  initVideoReel();
  initCompare();
  initGallery();
  initUnderlines();
  initContactForm();
  initScrollReveal();
}

/* marks the current page's nav link so header markup can stay byte-identical across pages */
function initActiveNav() {
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-page-link]').forEach(link => {
    const href = link.getAttribute('href');
    if (href.includes('#')) return;
    if (href === here) link.setAttribute('aria-current', 'page');
  });
}

/* theme: persisted light/dark toggle; colours cross-fade briefly on switch */
function initThemeToggle() {
  const btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;
  const root = document.documentElement;
  const apply = (theme) => {
    root.setAttribute('data-theme', theme);
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  };
  apply(root.getAttribute('data-theme') || 'light');
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
    root.classList.add('theme-anim');
    btn.classList.remove('is-spinning');
    void btn.offsetWidth;
    btn.classList.add('is-spinning');
    apply(next);
    setTimeout(() => root.classList.remove('theme-anim'), 450);
  });
}

/* shrinks the nav pill after 80px and drives the pastel scroll-progress bar */
function initHeaderScroll() {
  const pill = document.querySelector('[data-nav-pill]');
  if (!pill) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    pill.classList.toggle('scrolled', window.scrollY > 80);
    pill.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* full-screen mobile menu with staggered rows, focus trap and Escape-to-close */
function initMobileMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const close = document.querySelector('[data-menu-close]');
  if (!toggle || !menu || !close) return;

  const open = () => {
    menu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    toggle.setAttribute('aria-expanded', 'true');
    close.focus();
    document.body.style.overflow = 'hidden';
  };
  const shut = () => {
    menu.classList.remove('is-open');
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    toggle.focus();
  };

  toggle.addEventListener('click', open);
  close.addEventListener('click', shut);
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { shut(); return; }
    if (e.key === 'Tab') trapFocus(e, menu.querySelectorAll('a, button'));
  });
  menu.querySelectorAll('[data-page-link]').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('is-open');
    document.body.style.overflow = '';
  }));
}

function trapFocus(e, nodeList) {
  const items = Array.from(nodeList);
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* pastel wipe between pages. The exit-on-load is pure CSS, so a JS failure
   can never leave the panel covering the page. */
function initPageTransition() {
  const panel = document.querySelector('[data-page-wipe]');
  if (!panel || REDUCED) return;
  const colors = { 'index.html': 'blue', '': 'blue', 'work.html': 'butter', 'services.html': 'mint', 'about.html': 'peach', 'contact.html': 'lilac' };
  const here = location.pathname.split('/').pop() || 'index.html';

  // returning via the back button restores a covered page from cache
  window.addEventListener('pageshow', (e) => { if (e.persisted) panel.classList.remove('is-leaving'); });

  document.querySelectorAll('[data-page-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || /^(#|mailto:|tel:|https?:)/.test(href) || link.target === '_blank') return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const [file, hash] = href.split('#');
      if (file === here && hash) return; // same-page anchor: let it smooth-scroll
      e.preventDefault();
      panel.style.background = `var(--p-${colors[file] || 'blue'})`;
      panel.classList.add('is-leaving');
      let gone = false;
      const go = () => { if (!gone) { gone = true; window.location.href = href; } };
      panel.addEventListener('animationend', go, { once: true });
      setTimeout(go, 900);
    });
  });
}

/* one shared IntersectionObserver drives reveal fades and SVG draw-ins */
let revealObserver = null;
function initScrollReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in-view');
        obs.unobserve(el);
        // drop the stagger once revealed so hover transitions respond instantly
        if (el.style.transitionDelay) {
          el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
        }
      });
    }, { threshold: 0.15 });
  }
  document.querySelectorAll('[data-reveal-group]').forEach(group => {
    Array.from(group.children).forEach((child, i) => {
      if (!child.style.transitionDelay) child.style.transitionDelay = `${i * 60}ms`;
    });
  });
  document.querySelectorAll('[data-reveal]:not(.in-view)').forEach(t => revealObserver.observe(t));
}

/* normalises every hand-drawn underline to pathLength 1 and gives untoned ones a pastel */
function initUnderlines() {
  document.querySelectorAll('.underline-svg').forEach((svg, i) => {
    const path = svg.querySelector('.underline-path');
    if (path) path.setAttribute('pathLength', '1');
    if (!svg.closest('[class*="tone-"]')) svg.classList.add(`tone-${TONES[i % TONES.length]}`);
  });
}

/* renders the six service teaser cards on index.html from SERVICES */
function initServicesTeaser() {
  const grid = document.querySelector('[data-services-grid]');
  if (!grid) return;
  grid.innerHTML = SERVICES.map(s => `
    <article class="service-card tone-${s.tone}" data-reveal>
      <div class="service-card-icon"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${ICONS[s.icon]}</svg></div>
      <h3>${s.title}</h3>
      <p>${s.copy}</p>
      <a class="link-underline link-arrow" href="services.html#${s.id}" data-page-link>Explore ${s.title.toLowerCase()}<span aria-hidden="true">→</span></a>
    </article>`).join('');
  grid.setAttribute('data-reveal-group', '');
}

/* duplicates the marquee content once so the 50% loop is seamless */
function initMarquee() {
  const track = document.querySelector('[data-marquee]');
  if (track) track.innerHTML += track.innerHTML;
}

/* hero word-swap: block width eases to fit the next word, text slides up through a clip */
function initWordSwap() {
  const el = document.querySelector('[data-word-swap]');
  if (!el) return;
  const words = ['logos', 'cement bags', 'packaging', 'websites', 'brand systems', 'signage', 'anything'];
  const tones = ['branding', 'packaging', 'packaging', 'web', 'print', 'signage', 'social'];
  const track = el.querySelector('.word-swap-track');
  const measurer = el.querySelector('[data-word-measure]');
  let current = el.querySelector('[data-word-current]');
  const setTone = (t) => { TONES.forEach(c => el.classList.remove(`tone-${c}`)); el.classList.add(`tone-${t}`); };

  if (REDUCED) { current.textContent = 'anything'; setTone('social'); return; }

  const cs = getComputedStyle(el);
  const fit = (word) => {
    measurer.textContent = word;
    const extra = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
    el.style.width = `${Math.ceil(measurer.getBoundingClientRect().width + extra)}px`;
  };

  let i = 0;
  let paused = false;
  document.addEventListener('visibilitychange', () => { paused = document.hidden; });
  el.addEventListener('mouseenter', () => { paused = true; });
  el.addEventListener('mouseleave', () => { paused = false; });

  const schedule = () => setTimeout(swap, i === words.length - 1 ? 4000 : 2200);
  function swap() {
    if (paused) { schedule(); return; }
    i = (i + 1) % words.length;
    const next = document.createElement('span');
    next.className = 'word-swap-next';
    next.textContent = words[i];
    track.appendChild(next);
    fit(words[i]);
    setTone(tones[i]);
    void next.offsetWidth;
    el.classList.add('is-swapping');
    setTimeout(() => {
      el.classList.add('no-anim');
      current.remove();
      next.className = 'word-swap-current';
      current = next;
      el.classList.remove('is-swapping');
      void el.offsetWidth;
      el.classList.remove('no-anim');
      schedule();
    }, 420);
  }

  setTone(tones[0]);
  fit(words[0]);
  // the display font changes the word width once it loads
  if (document.fonts) document.fonts.ready.then(() => fit(words[i]));
  window.addEventListener('resize', () => fit(words[i]));
  schedule();
}

/* hero blocks lean gently toward the pointer, on precise pointers only */
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero || REDUCED || !window.matchMedia('(pointer: fine)').matches) return;
  let frame = null;
  hero.addEventListener('pointermove', (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      frame = null;
    });
  });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
}

/* portfolio bento grid: renders tiles, drives filter chips with a FLIP transition */
function initPortfolio() {
  const grid = document.querySelector('[data-bento]');
  const chipRow = document.querySelector('[data-filters]');
  if (!grid || !chipRow) return;

  grid.innerHTML = PROJECTS.map(p => `
    <div class="bento-tile tile-${p.size} tone-${p.category}" data-category="${p.category}" data-id="${p.id}">
      <button class="bento-tile-btn" data-open-lightbox="${p.id}" aria-label="View ${p.title}">
        <img src="${p.image}" alt="${p.title}" loading="lazy" width="800" height="600">
      </button>
      <span class="tag bento-tile-tag">${p.category}</span>
      <span class="bento-tile-title" aria-hidden="true">${p.title}</span>
    </div>`).join('');

  const tiles = Array.from(grid.querySelectorAll('.bento-tile'));
  let busy = null;

  const applyFilter = (category) => {
    chipRow.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.filter === category ? 'true' : 'false'));
    clearTimeout(busy);
    tiles.forEach(t => t.classList.remove('is-leaving')); // a rapid re-click cancels a pending exit

    const visible = tiles.filter(t => !t.classList.contains('is-hidden'));
    const first = new Map(visible.map(t => [t, t.getBoundingClientRect()]));
    const willShow = t => category === 'all' || t.dataset.category === category;
    const leaving = visible.filter(t => !willShow(t));
    const entering = tiles.filter(t => t.classList.contains('is-hidden') && willShow(t));

    leaving.forEach(t => t.classList.add('is-filtering', 'is-leaving'));

    busy = setTimeout(() => {
      leaving.forEach(t => { t.classList.add('is-hidden'); t.classList.remove('is-leaving', 'is-filtering'); });
      entering.forEach(t => { t.classList.remove('is-hidden'); t.classList.add('is-entering'); });

      // invert: put moved tiles back where they were, then let them glide
      tiles.filter(t => first.has(t) && willShow(t)).forEach(t => {
        const f = first.get(t), l = t.getBoundingClientRect();
        const dx = f.left - l.left, dy = f.top - l.top;
        if (dx || dy) t.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      void grid.offsetWidth;
      tiles.forEach(t => {
        if (t.classList.contains('is-hidden')) return;
        t.classList.add('is-filtering');
        t.classList.remove('is-entering');
        t.style.transform = '';
      });
      busy = setTimeout(() => tiles.forEach(t => t.classList.remove('is-filtering')), 450);
    }, 260);
  };

  chipRow.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (chip && chip.getAttribute('aria-pressed') !== 'true') applyFilter(chip.dataset.filter);
  });
}

/* accessible lightbox: fade/scale in, focus trap, Escape/backdrop close, arrow-key nav */
function initLightbox() {
  const modal = document.querySelector('[data-lightbox]');
  if (!modal) return;
  const img = modal.querySelector('[data-lightbox-img]');
  const titleEl = modal.querySelector('[data-lightbox-title]');
  const metaEl = modal.querySelector('[data-lightbox-meta]');
  const descEl = modal.querySelector('[data-lightbox-desc]');
  const closeBtn = modal.querySelector('[data-lightbox-close]');
  let triggerEl = null;

  const visibleIds = () => Array.from(document.querySelectorAll('.bento-tile:not(.is-hidden)')).map(t => t.dataset.id);

  const render = (id) => {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    modal.dataset.current = id;
    img.src = p.image; img.alt = p.title;
    titleEl.textContent = p.title;
    metaEl.innerHTML = `<span class="tag tone-${p.category}">${p.category}</span><span>${p.client}</span><span>${p.year}</span>`;
    descEl.textContent = p.description;
  };

  const open = (id, trigger) => {
    triggerEl = trigger;
    render(id);
    modal.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-open')));
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };
  const close = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, REDUCED ? 0 : 250);
    if (triggerEl) triggerEl.focus();
  };
  const step = (dir) => {
    const ids = visibleIds();
    const idx = ids.indexOf(modal.dataset.current);
    const nextId = ids[(idx + dir + ids.length) % ids.length];
    img.classList.add('is-swapping');
    setTimeout(() => {
      render(nextId);
      const done = () => img.classList.remove('is-swapping');
      if (img.complete) done(); else { img.addEventListener('load', done, { once: true }); setTimeout(done, 600); }
    }, 160);
  };

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-lightbox]');
    if (opener) open(opener.dataset.openLightbox, opener);
  });
  closeBtn.addEventListener('click', close);
  modal.querySelector('[data-lightbox-backdrop]').addEventListener('click', close);
  modal.querySelector('[data-lightbox-prev]').addEventListener('click', () => step(-1));
  modal.querySelector('[data-lightbox-next]').addEventListener('click', () => step(1));

  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Tab') trapFocus(e, modal.querySelectorAll('button'));
  });
}

/* the process connector line draws left-to-right when it enters view */
function initProcessSteps() {
  const wrap = document.querySelector('[data-process-line]');
  if (wrap) wrap.setAttribute('data-reveal', '');
}

/* counts each stat up from zero once, staggered; instant under reduced motion */
function initStats() {
  const section = document.querySelector('[data-stats]');
  if (!section) return;
  const nums = section.querySelectorAll('[data-count-to]');
  const run = () => {
    nums.forEach((el, i) => {
      const target = parseInt(el.dataset.countTo, 10);
      if (REDUCED) { el.textContent = target; return; }
      const dur = 1400;
      const begin = performance.now() + i * 120;
      const tick = (now) => {
        const t = Math.max(0, Math.min(1, (now - begin) / dur));
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 4)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => { if (e.isIntersecting) { run(); obs.disconnect(); } });
  }, { threshold: 0.3 });
  io.observe(section);
}

/* testimonial slider: autoplay, dots, arrows, and pointer-based swipe */
function initTestimonialSlider() {
  const root = document.querySelector('[data-slider]');
  if (!root) return;
  const track = root.querySelector('[data-slider-track]');
  const tones = ['branding', 'web', 'packaging'];
  track.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-slide" aria-roledescription="slide" aria-label="${i + 1} of ${TESTIMONIALS.length}">
      <figure class="pastel-block testimonial-card tone-${tones[i % tones.length]}">
        <blockquote class="testimonial-quote">“${t.quote}”</blockquote>
        <figcaption class="testimonial-author">${t.author}</figcaption>
      </figure>
    </div>`).join('');
  const dotsWrap = root.querySelector('[data-slider-dots]');
  dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<button class="testimonial-dot" aria-label="Go to testimonial ${i + 1}" data-dot="${i}"></button>`).join('');

  let index = 0;
  const slides = track.querySelectorAll('.testimonial-slide');
  const dots = dotsWrap.querySelectorAll('[data-dot]');

  const render = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    dots.forEach((d, i) => d.setAttribute('aria-current', i === index ? 'true' : 'false'));
  };
  const go = (dir) => { index = (index + dir + TESTIMONIALS.length) % TESTIMONIALS.length; render(); };

  root.querySelector('[data-slider-prev]').addEventListener('click', () => go(-1));
  root.querySelector('[data-slider-next]').addEventListener('click', () => go(1));
  dots.forEach(d => d.addEventListener('click', () => { index = parseInt(d.dataset.dot, 10); render(); }));

  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => { stop(); if (!REDUCED) timer = setInterval(() => go(1), 6000); };
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', () => { if (!root.contains(document.activeElement)) play(); });
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) play(); });

  let startX = null;
  track.addEventListener('pointerdown', e => { startX = e.clientX; });
  track.addEventListener('pointerup', e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    startX = null;
  });
  track.addEventListener('pointercancel', () => { startX = null; });

  render();
  play();
}

/* single-open FAQ accordion, height animated via a grid-rows trick */
function initAccordion() {
  const list = document.querySelector('[data-accordion]');
  if (!list) return;
  list.innerHTML = FAQS_SERVICES.map((f, i) => `
    <div class="accordion-item" data-accordion-item>
      <h3>
        <button class="accordion-trigger" id="faq-trigger-${i}" aria-expanded="false" aria-controls="faq-panel-${i}">
          <span>${f.q}</span>
          <svg class="accordion-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </h3>
      <div class="accordion-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-trigger-${i}"><div><p>${f.a}</p></div></div>
    </div>`).join('');

  const items = list.querySelectorAll('[data-accordion-item]');
  items.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      items.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* team cards: pastel initials avatar, name and role always visible, bio and links slide up on hover */
function initTeam() {
  const grid = document.querySelector('[data-team]');
  if (!grid) return;
  const tones = ['branding', 'packaging', 'signage'];
  const initials = name => name.split(' ').filter(Boolean).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('');
  grid.innerHTML = TEAM.map((m, i) => `
    <article class="team-card tone-${tones[i % tones.length]}" data-reveal>
      <div class="team-media">
        <div class="team-avatar" role="img" aria-label="Placeholder portrait of ${m.name}"><span>${initials(m.name)}</span></div>
        <div class="team-card-panel">
          <p>${m.bio}</p>
          <a class="link-underline" href="${m.instagram}" target="_blank" rel="noopener">Instagram</a>
          <a class="link-underline" href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </div>
      <div class="team-card-info">
        <h3>${m.name}</h3>
        <p class="text-muted">${m.role}</p>
      </div>
    </article>`).join('');
  grid.setAttribute('data-reveal-group', '');
}

/* renders the five-point studio timeline */
function initTimeline() {
  const el = document.querySelector('[data-timeline]');
  if (!el) return;
  const tones = ['branding', 'packaging', 'web', 'print', 'signage'];
  el.innerHTML = TIMELINE.map((t, i) => `
    <div class="timeline-item tone-${tones[i % tones.length]}" data-reveal>
      <span class="timeline-year">${t.year}</span>
      <p>${t.text}</p>
    </div>`).join('');
  el.setAttribute('data-reveal-group', '');
}

/* work page video reel: one main player, a clickable playlist of samples */
function initVideoReel() {
  const root = document.querySelector('[data-reel]');
  if (!root) return;
  const video = root.querySelector('[data-reel-video]');
  const playBtn = root.querySelector('[data-reel-play]');
  const list = root.querySelector('[data-reel-list]');

  list.innerHTML = VIDEOS.map((v, i) => `
    <li>
      <button class="reel-item" type="button" data-reel-index="${i}" aria-pressed="false">
        <span class="reel-thumb"><video src="${v.src}#t=1" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video><span class="reel-duration">${v.duration}</span></span>
        <span class="reel-item-text"><span class="tag tone-print">${v.type}</span><strong>${v.title}</strong></span>
      </button>
    </li>`).join('');
  const items = list.querySelectorAll('[data-reel-index]');

  const load = (i, autoplay) => {
    const v = VIDEOS[i];
    video.src = v.src;
    video.setAttribute('aria-label', v.title);
    root.querySelector('[data-reel-title]').textContent = v.title;
    root.querySelector('[data-reel-desc]').textContent = v.description;
    root.querySelector('[data-reel-tags]').innerHTML = v.tags.map(t => `<span class="chip-static">${t}</span>`).join('');
    items.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
    root.classList.remove('is-playing');
    if (autoplay) video.play().catch(() => {});
  };

  items.forEach(b => b.addEventListener('click', () => load(parseInt(b.dataset.reelIndex, 10), true)));
  playBtn.addEventListener('click', () => video.play().catch(() => {}));
  video.addEventListener('play', () => root.classList.add('is-playing'));
  video.addEventListener('pause', () => root.classList.remove('is-playing'));
  video.addEventListener('ended', () => root.classList.remove('is-playing'));

  // hovering a playlist thumbnail previews it silently
  list.querySelectorAll('.reel-item').forEach(b => {
    const thumb = b.querySelector('video');
    b.addEventListener('mouseenter', () => { if (!REDUCED) thumb.play().catch(() => {}); });
    b.addEventListener('mouseleave', () => { thumb.pause(); thumb.currentTime = 1; });
  });

  load(0, false);
}

/* before/after comparison sliders; the range input keeps them keyboard and screen-reader friendly */
function initCompare() {
  const grid = document.querySelector('[data-compare-grid]');
  if (!grid) return;
  const tones = ['web', 'social', 'signage'];
  grid.innerHTML = PHOTO_EDITS.map((p, i) => `
    <figure class="compare-card tone-${tones[i % tones.length]}" data-reveal>
      <div class="compare" data-compare>
        <img class="compare-after" src="${p.image}" alt="${p.title}, after editing" loading="lazy" width="1200" height="800">
        <img class="compare-before compare-before--${p.before}" src="${p.image}" alt="" aria-hidden="true" loading="lazy" width="1200" height="800">
        <span class="compare-label compare-label--before" aria-hidden="true">Before</span>
        <span class="compare-label compare-label--after" aria-hidden="true">After</span>
        <span class="compare-handle" aria-hidden="true"><span></span></span>
        <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Reveal before and after: ${p.title}">
      </div>
      <figcaption><span class="tag">${p.type}</span><strong>${p.title}</strong><span class="text-muted">${p.note}</span></figcaption>
    </figure>`).join('');
  grid.setAttribute('data-reveal-group', '');

  grid.querySelectorAll('[data-compare]').forEach(box => {
    const range = box.querySelector('.compare-range');
    const set = (v) => { box.style.setProperty('--pos', `${v}%`); range.value = v; };
    range.addEventListener('input', () => set(range.value));

    // a one-time sweep when it scrolls into view hints that the handle moves
    if (REDUCED) return;
    const io = new IntersectionObserver((entries, obs) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      const keys = [50, 28, 72, 50], dur = 1600, t0 = performance.now() + 500;
      const tick = (now) => {
        if (document.activeElement === range) return;
        const t = Math.max(0, Math.min(1, (now - t0) / dur));
        const seg = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1)));
        const local = t * (keys.length - 1) - seg;
        const ease = 0.5 - Math.cos(local * Math.PI) / 2;
        set(Math.round(keys[seg] + (keys[seg + 1] - keys[seg]) * ease));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(box);
  });
}

/* graphic design gallery rendered from GRAPHICS */
function initGallery() {
  const grid = document.querySelector('[data-gallery]');
  if (!grid) return;
  grid.innerHTML = GRAPHICS.map(g => `
    <figure class="gallery-item tone-${g.tone}" data-reveal>
      <div class="gallery-frame"><img src="${g.image}" alt="${g.title} — sample ${g.type.toLowerCase()} design" loading="lazy" width="${g.width}" height="${g.height}"></div>
      <figcaption><strong>${g.title}</strong><span class="tag">${g.type}</span></figcaption>
    </figure>`).join('');
  grid.setAttribute('data-reveal-group', '');
}

/* contact form: blur/submit validation, then a mailto: handoff with no backend */
function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const summary = document.querySelector('[data-form-summary]');
  const confirmation = document.querySelector('[data-confirmation]');

  const rules = {
    name: v => v.trim().length > 1 || 'Enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
    phone: v => v.trim() === '' || /^[0-9+\-\s()]{7,}$/.test(v.trim()) || 'Enter a valid phone number, or leave this blank.',
    project: v => v !== '' || 'Choose a project type.',
    budget: v => v !== '' || 'Choose a budget range.',
    message: v => v.trim().length > 9 || 'Tell us a little more about the project.'
  };

  const fieldEl = name => form.querySelector(`[name="${name}"]`);
  const validateField = (name) => {
    const el = fieldEl(name);
    const group = el.closest('.field-group');
    const result = rules[name](el.value);
    const errorEl = group.querySelector('.field-error');
    const ok = result === true;
    group.classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    errorEl.textContent = ok ? '' : result;
    return ok;
  };

  Object.keys(rules).forEach(name => {
    const el = fieldEl(name);
    el.addEventListener('blur', () => validateField(name));
    // once a field has shown an error, clear it as soon as it becomes valid
    el.addEventListener('input', () => { if (el.closest('.field-group').classList.contains('has-error')) validateField(name); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = Object.keys(rules).map(validateField);
    if (!results.every(Boolean)) {
      summary.textContent = 'Please fix the highlighted fields before sending.';
      const firstBad = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if (firstBad) firstBad.focus();
      return;
    }
    summary.textContent = '';

    const data = Object.fromEntries(Object.keys(rules).map(name => [name, fieldEl(name).value.trim()]));
    const subject = `New project enquiry — ${data.name} — ${data.project}`;
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Project type: ${data.project}`,
      `Budget: ${data.budget}`,
      `Message: ${data.message}`
    ].join('\n');
    window.location.href = `mailto:[EMAIL]?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });

  const again = document.querySelector('[data-send-another]');
  if (again) again.addEventListener('click', () => {
    form.reset();
    form.querySelectorAll('.field-group').forEach(g => g.classList.remove('has-error'));
    form.querySelectorAll('.field-error').forEach(e => { e.textContent = ''; });
    form.hidden = false;
    confirmation.hidden = true;
    fieldEl('name').focus();
  });
}
