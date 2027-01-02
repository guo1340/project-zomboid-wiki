/* ============================================================
   Project Zomboid Wiki — App
   Path router, page renderers, search, filters, ad slots.
   No external dependencies.
   ============================================================ */

(function () {
  const D = window.WikiData;
  const main = document.getElementById('main');
  const leftNav = document.getElementById('leftNav');
  const rightNav = document.getElementById('rightNav');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const menuToggle = document.getElementById('menuToggle');

  /* -------------------- helpers -------------------- */
  const $ = (s, p = document) => p.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const byId = (arr, id) => (arr || []).find((x) => x.id === id);
  const tag = (text, cls) => `<span class="tag ${esc(cls || '')}">${esc(text)}</span>`;
  const titleCase = (s) => String(s || '').replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  /* -------------------- icons --------------------
     Inline SVG icons. Survival / tactical handbook style.
  ------------------------------------------------------------ */
  const SVG = {
    biohazard: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="10" fill="currentColor"/><path d="M50 12 Q40 30 50 40 Q60 30 50 12 Z" fill="currentColor"/><path d="M18 70 Q38 64 44 53 Q31 50 18 70 Z" fill="currentColor"/><path d="M82 70 Q62 64 56 53 Q69 50 82 70 Z" fill="currentColor"/><circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
    crosshair: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="5"/><line x1="50" y1="8" x2="50" y2="30" stroke="currentColor" stroke-width="5"/><line x1="50" y1="70" x2="50" y2="92" stroke="currentColor" stroke-width="5"/><line x1="8" y1="50" x2="30" y2="50" stroke="currentColor" stroke-width="5"/><line x1="70" y1="50" x2="92" y2="50" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="50" r="5" fill="currentColor"/></svg>`,
    hammer: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="22" y="20" width="44" height="20" rx="4" fill="currentColor" transform="rotate(-40 44 30)"/><rect x="44" y="36" width="10" height="48" rx="3" fill="currentColor" transform="rotate(-40 49 60)"/></svg>`,
    wrench: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M62 20 a18 18 0 1 0 14 30 L82 56 L70 68 L52 50 a18 18 0 0 0-22-30 L42 32 L36 38 L48 50 L30 68 a10 10 0 0 0 14 14 L62 64" fill="currentColor"/></svg>`,
    book: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="22" y="18" width="56" height="64" rx="3" fill="currentColor"/><rect x="24" y="20" width="52" height="60" fill="rgba(255,255,255,0.1)"/><line x1="32" y1="34" x2="68" y2="34" stroke="currentColor" stroke-width="3"/><line x1="32" y1="46" x2="68" y2="46" stroke="currentColor" stroke-width="3"/><line x1="32" y1="58" x2="56" y2="58" stroke="currentColor" stroke-width="3"/></svg>`,
    sword: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M70 14 L78 22 L40 60 L32 60 L32 52 Z" fill="currentColor"/><rect x="22" y="62" width="22" height="8" rx="2" fill="currentColor" transform="rotate(45 33 66)"/><rect x="20" y="70" width="12" height="18" rx="3" fill="currentColor"/></svg>`,
    mappin: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 12 C32 12 20 26 20 44 C20 68 50 90 50 90 C50 90 80 68 80 44 C80 26 68 12 50 12 Z" fill="currentColor"/><circle cx="50" cy="42" r="12" fill="rgba(0,0,0,0.45)"/></svg>`,
    car: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M14 60 L22 40 Q24 34 32 34 L68 34 Q76 34 78 40 L86 60 L86 70 L14 70 Z" fill="currentColor"/><circle cx="30" cy="70" r="9" fill="currentColor"/><circle cx="70" cy="70" r="9" fill="currentColor"/><rect x="34" y="40" width="32" height="12" fill="rgba(0,0,0,0.4)"/></svg>`,
    flame: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 10 C58 30 74 38 70 60 C68 78 56 88 50 88 C44 88 30 80 30 60 C30 46 40 44 42 52 C44 38 44 24 50 10 Z" fill="currentColor"/></svg>`,
    radio: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="18" y="40" width="64" height="40" rx="4" fill="currentColor"/><circle cx="34" cy="60" r="9" fill="rgba(0,0,0,0.45)"/><rect x="50" y="50" width="24" height="6" fill="rgba(0,0,0,0.45)"/><rect x="50" y="62" width="24" height="6" fill="rgba(0,0,0,0.45)"/><line x1="66" y1="40" x2="80" y2="18" stroke="currentColor" stroke-width="4"/></svg>`,
    server: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="22" y="20" width="56" height="24" rx="3" fill="currentColor"/><rect x="22" y="52" width="56" height="24" rx="3" fill="currentColor"/><circle cx="34" cy="32" r="4" fill="rgba(0,0,0,0.5)"/><circle cx="34" cy="64" r="4" fill="rgba(0,0,0,0.5)"/></svg>`,
    paw: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="50" cy="64" rx="20" ry="16" fill="currentColor"/><ellipse cx="28" cy="38" rx="8" ry="10" fill="currentColor"/><ellipse cx="44" cy="26" rx="7" ry="9" fill="currentColor"/><ellipse cx="62" cy="26" rx="7" ry="9" fill="currentColor"/><ellipse cx="76" cy="38" rx="8" ry="10" fill="currentColor"/></svg>`,
    badge: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 12 L62 22 L78 22 L78 38 L88 50 L78 62 L78 78 L62 78 L50 88 L38 78 L22 78 L22 62 L12 50 L22 38 L22 22 L38 22 Z" fill="currentColor"/><circle cx="50" cy="50" r="16" fill="rgba(0,0,0,0.4)"/></svg>`,
    shelter: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 16 L86 46 L78 46 L78 84 L22 84 L22 46 L14 46 Z" fill="currentColor"/><rect x="42" y="58" width="16" height="26" fill="rgba(0,0,0,0.45)"/></svg>`
  };

  function iconBox(kind) {
    return `<div class="ico ${esc(kind)}">${SVG[kind] || SVG.biohazard}</div>`;
  }

  /* Ad slots */
  function adSlot(format) {
    if (['/about', '/privacy-policy', '/contact', '/404.html'].includes(parseRoute())) return '';
    const f = format || 'rectangle';
    const isBanner = f === 'banner';
    return `
      <aside class="ad-slot ad-${esc(f)}" aria-label="Advertisements">
        <span class="ad-label">Advertisements</span>
        <ins class="adsbygoogle"
          style="display:block;${isBanner ? 'width:100%;height:90px;' : ''}"
          data-ad-client="ca-pub-1319817671788428"
          data-ad-slot="6141169453"
          ${isBanner ? '' : 'data-ad-format="auto"'}
          data-full-width-responsive="true"></ins>
      </aside>
    `;
  }

  // Wait for the existing asynchronous loader. Never start it on protected pages.
  function loadAds() {
    const slots = Array.from(document.querySelectorAll('.ad-slot > ins.adsbygoogle:not([data-adsbygoogle-status]):not([data-ad-requested])'));
    if (!slots.length) return;
    const script = document.querySelector('script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    if (!script) return;

    function start() {
      if (!window.adsbygoogle) return;
      // A push uses the first unfilled unit in DOM order. Park units in
      // collapsed sidebars until their original containers have room.
      const pending = new Map();
      for (const slot of slots) {
        if (!slot.isConnected || slot.hasAttribute('data-adsbygoogle-status') || slot.hasAttribute('data-ad-requested')) continue;
        pending.set(slot.parentElement, slot);
        slot.remove();
      }
      const observer = window.ResizeObserver && new ResizeObserver(requestVisible);
      // The loading overlay uses visibility, so its removal need not resize a slot.
      const reveal = new MutationObserver(() => {
        if (!document.body.classList.contains('pzw-loading')) {
          reveal.disconnect();
          requestVisible();
        }
      });
      if (document.body.classList.contains('pzw-loading')) {
        reveal.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
      function requestVisible() {
        for (const [box, slot] of pending) {
          if (!box.isConnected) {
            pending.delete(box);
            if (observer) observer.unobserve(box);
            continue;
          }
          if (!box.clientWidth || getComputedStyle(box).visibility === 'hidden') continue;
          box.appendChild(slot);
          if (!slot.offsetWidth) {
            slot.remove();
            continue;
          }
          pending.delete(box);
          if (observer) observer.unobserve(box);
          slot.setAttribute('data-ad-requested', 'true');
          try { window.adsbygoogle.push({}); }
          catch (error) { console.warn('Ad request failed', error); }
        }
        if (!pending.size) window.removeEventListener('resize', requestVisible);
      }
      requestVisible();
      if (observer) pending.forEach((slot, box) => observer.observe(box));
      else if (pending.size) window.addEventListener('resize', requestVisible);
    }
    if (window.adsbygoogle) start();
    else script.addEventListener('load', start, { once: true });
  }

  /* -------------------- section renderers -------------------- */
  function calloutBlock(kind, label, text) {
    return `<div class="callout ${kind}"><span class="callout-label">${esc(label)}</span>${esc(text)}</div>`;
  }

  function sectionsHTML(sections) {
    return (sections || []).map((s) => {
      const list = s.list && s.list.length
        ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
        : '';
      let extra = '';
      if (s.warn) extra += calloutBlock('build42', 'Build 42 Warning', s.warn);
      if (s.tip) extra += calloutBlock('tip', 'Survivor Tip', s.tip);
      if (s.mistake) extra += calloutBlock('mistake', 'Beginner Mistake', s.mistake);
      return `<h3>${esc(s.h)}</h3>${list}${s.body || ''}${extra}`;
    }).join('');
  }

  /* -------------------- hero image -------------------- */
  function heroBlock(section, entity) {
    const hero = window.WikiMeta && window.WikiMeta.heroFor(section, entity);
    if (!hero) return '';
    return `<figure class="page-hero">
      <img src="${esc(hero.src)}" alt="${esc(hero.alt)}" width="1200" height="500"
        onerror="this.closest('.page-hero').classList.add('hero-missing');this.remove();">
      <span class="hero-fallback" aria-hidden="true">${esc(entity.name || entity.title || '')}</span>
    </figure>`;
  }

  /* -------------------- sources & update notes -------------------- */
  function resolveSources(list) {
    return (list || []).map((s) => (typeof s === 'string' ? D.sourceRegistry[s] : s)).filter(Boolean);
  }

  function sourceNotes(entity, articleSources = false) {
    const tagName = articleSources ? 'section' : 'aside';
    const site = D.site;
    const last = (entity && entity.lastUpdated) || site.lastUpdated;
    const build = (entity && entity.buildStatus) || site.buildStatus;
    const srcs = resolveSources(entity && entity.sources);
    const fallback = srcs.length ? srcs : resolveSources(['steamStore', 'officialBlog', 'pzwiki']);
    const links = `<ul class="src-list">${fallback.map((s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a><span> — ${esc(s.note)}</span></li>`
    ).join('')}</ul>`;
    const modNote = entity && entity.modNote
      ? `<p class="src-uncertain">${esc(entity.modNote)}</p>` : '';
    return `<${tagName} class="source-notes" aria-label="Sources and update notes">
      <div class="src-head">Sources &amp; Update Notes</div>
      <div class="src-meta">
        <span><strong>Last updated:</strong> ${esc(last)}</span>
        <span><strong>Release status:</strong> ${esc(build)}</span>
      </div>
      <div class="src-checked"><strong>Sources checked:</strong></div>
      ${links}
      ${modNote}
      <p class="src-uncertain">Check the article date and your save version. Older guides may predate <a href="/patches">Build 42.23</a>.</p>
    </${tagName}>`;
  }

  /* -------------------- related pages -------------------- */
  function relatedBlock(entity) {
    const rel = (entity && entity.related) || [];
    if (!rel.length) return '';
    return `<nav class="related" aria-label="Related pages">
      <h3>Related Pages</h3>
      <div class="related-grid">
        ${rel.map((r) => `<a class="related-card" href="${esc(r.href)}">${esc(r.label)}</a>`).join('')}
      </div>
    </nav>`;
  }

  /* -------------------- dynamic SEO (client-side) -------------------- */
  function setMeta(attr, key, value) {
    let el = document.head && document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      if (document.head) document.head.appendChild(el);
    }
    el.setAttribute('content', value || '');
  }

  function setLink(rel, href) {
    let el = document.head && document.head.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', rel);
      if (document.head) document.head.appendChild(el);
    }
    el.setAttribute('href', href || '');
  }

  function applySeo(route) {
    if (!window.WikiMeta || !document.head) return;
    const seo = window.WikiMeta.seoFor(route);
    try {
      document.title = seo.title;
      setMeta('name', 'description', seo.description);
      setMeta('name', 'keywords', (seo.keywords || []).join(', '));
      setLink('canonical', seo.canonical);
      setMeta('property', 'og:title', seo.ogTitle);
      setMeta('property', 'og:description', seo.ogDescription);
      setMeta('property', 'og:url', seo.canonical);
      setMeta('property', 'og:image', seo.ogImage);
      setMeta('property', 'og:type', seo.ogType);
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('name', 'twitter:title', seo.ogTitle);
      setMeta('name', 'twitter:description', seo.ogDescription);
      setMeta('name', 'twitter:image', seo.ogImage);
      let ld = document.getElementById('jsonld');
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.id = 'jsonld';
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(window.WikiMeta.jsonLdFor(route));
    } catch (e) { /* non-fatal */ }
  }

  /* -------------------- left nav -------------------- */
  function renderLeftNav(activeRoute) {
    leftNav.innerHTML = window.WikiSidebar.leftSidebarHTML(activeRoute, adSlot);
  }

  /* -------------------- right nav -------------------- */
  function renderRightNav(route) {
    rightNav.innerHTML = window.WikiSidebar.rightSidebarHTML(route, D, adSlot);
  }

  function showLoadingBuffer() {
    if (document.documentElement?.hasAttribute?.('data-gwh-static')) return;
    if (!document.body) return;
    document.body.classList.add('pzw-loading');
  }

  function finishLoadingBuffer() {
    if (!document.body) return;
    const chromeReady = document.querySelector('header.site') &&
      document.querySelector('footer.site') &&
      leftNav && rightNav &&
      leftNav.innerHTML.trim() &&
      rightNav.innerHTML.trim();
    const contentReady = main && main.innerHTML.trim();
    if (!chromeReady || !contentReady) return;
    requestAnimationFrame(() => {
      document.body.classList.remove('pzw-loading');
    });
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function parseRoute() {
    const pathRoute = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
    return pathRoute === '/index.html' ? '/' : pathRoute;
  }

  function go(path) {
    const cleanPath = path.replace(/\/$/, '') || '/';
    if (cleanPath === parseRoute()) return;
    showLoadingBuffer();
    history.pushState({}, '', cleanPath);
    leftNav.classList.remove('open');
    requestAnimationFrame(() => {
      navigate();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function navigate() {
    const route = parseRoute();
    renderLeftNav(route);
    renderRightNav(route);

    if (route === '/' || route === '') renderHome();
    else if (route === '/getting-started') renderStaticPage('getting-started');
    else if (route === '/guides') renderGuidesList();
    else if (route === '/traits') renderTraitsList();
    else if (route === '/occupations') renderOccupationsList();
    else if (route === '/skills') renderSkillsList();
    else if (route === '/weapons') renderWeaponsList();
    else if (route === '/maps') renderMapsList();
    else if (route === '/build42') renderBuild42List();
    else if (route === '/vehicles') renderVehiclesList();
    else if (route === '/mods') renderModsList();
    else if (route === '/multiplayer') renderMultiplayerList();
    else if (route === '/tips') renderTips();
    else if (route === '/patches') renderPatches();
    else if (route === '/about') renderInfoPage('about');
    else if (route === '/privacy-policy') renderInfoPage('privacy-policy');
    else if (route === '/contact') renderInfoPage('contact');
    else if (route.startsWith('/guides/')) renderGuideDetail(route.slice(8));
    else if (route.startsWith('/traits/')) renderTraitDetail(route.slice(8));
    else if (route.startsWith('/occupations/')) renderOccupationDetail(route.slice(13));
    else if (route.startsWith('/skills/')) renderSkillDetail(route.slice(8));
    else if (route.startsWith('/weapons/')) renderWeaponDetail(route.slice(9));
    else if (route.startsWith('/maps/')) renderMapDetail(route.slice(6));
    else if (route.startsWith('/build42/')) renderBuild42Detail(route.slice(9));
    else if (route.startsWith('/vehicles/')) renderVehicleDetail(route.slice(10));
    else if (route.startsWith('/mods/')) renderModDetail(route.slice(6));
    else if (route.startsWith('/multiplayer/')) renderMultiplayerDetail(route.slice(13));
    else render404(route);

    applySeo(route);
    loadAds();
    finishLoadingBuffer();
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome() {
    const cat = [
      { href: '/skills', icon: 'hammer', label: 'Skills' },
      { href: '/traits', icon: 'badge', label: 'Traits' },
      { href: '/weapons', icon: 'sword', label: 'Weapons' },
      { href: '/guides', icon: 'biohazard', label: 'Survival Guides' },
      { href: '/maps/best-base-locations', icon: 'shelter', label: 'Base Building' },
      { href: '/vehicles', icon: 'car', label: 'Vehicles' },
      { href: '/build42/animals-hunting', icon: 'paw', label: 'Hunting' },
      { href: '/occupations', icon: 'wrench', label: 'Occupations' },
      { href: '/multiplayer', icon: 'server', label: 'Multiplayer' },
      { href: '/maps', icon: 'mappin', label: 'Maps' },
      { href: '/mods', icon: 'radio', label: 'Mods' },
      { href: '/build42', icon: 'flame', label: 'Build 42' }
    ];
    const featuredGuides = [
      { href: '/guides/first-day-survival/', t: 'First day · Choose a place to sleep' },
      { href: '/guides/common-beginner-mistakes/', t: 'Loot runs · Heavy load, exertion and tiredness' },
      { href: '/guides/first-week/', t: 'First week · Prepare for water and power shutoffs' },
      { href: '/skills/electrical/#generator', t: 'Generator fuel calculator · Plan your next trip' },
      { href: '/traits', t: 'Compare traits' },
      { href: '/guides/how-infection-works', t: 'How Infection Works' },
      { href: '/vehicles/how-to-hotwire-cars', t: 'How To Hotwire Cars' },
      { href: '/maps/best-base-locations', t: 'Best Base Locations' },
      { href: '/weapons', t: 'Compare weapons' },
      { href: '/weapons/crowbar/', t: 'Crowbar · Check what you can open' },
      { href: '/weapons/axe/', t: 'Axes · Compare carry weight' },
      { href: '/build42/build-42-overview', t: 'Build 42 Guide' },
      { href: '/skills/carpentry', t: 'Carpentry Guide' },
      { href: '/guides/helicopter-event', t: 'How Helicopter Events Work' },
      { href: '/guides/surviving-winter', t: 'How To Survive Winter' }
    ];
    const b42 = [
      { href: '/build42/animals-hunting', t: 'Animals and hunting' },
      { href: '/build42/crafting-overhaul', t: 'Crafting' },
      { href: '/build42/blacksmithing', t: 'Blacksmithing' },
      { href: '/build42/build-42-overview', t: 'Build 42 overview' }
    ];

    main.innerHTML = `
      <div class="hero">
        <img class="hero-bg" src="/assets/images/hero/homepage-hero.jpg" alt="Project Zomboid gameplay scene" loading="eager">
        <div class="hero-fog"></div>
        <div class="hero-inner">
          <span class="hero-kicker">Knox County Survival Manual</span>
          <h1>Project Zomboid Wiki</h1>
          <p class="hero-quote">&ldquo;Survive longer. Die slower.&rdquo;</p>
          <p class="hero-sub">Plan your first supply run, read warning icons and choose when to turn back.</p>
          <div class="hero-buttons">
            <a class="btn" href="https://gamewikihub.com/news/#project-zomboid" data-gwh-news="project-zomboid">Project Zomboid News &rarr;</a>
            <a class="btn" href="https://gamewikihub.com/news/feed.xml" type="application/rss+xml">All games RSS</a>
            <a class="btn" href="/guides/first-day-survival">First day survival guide</a>
            <a class="btn" href="/build42">Build 42 Changes</a>
            <a class="btn" href="/traits">Traits Guide</a>
            <a class="btn" href="/maps">Maps &amp; Locations</a>
            <a class="btn" href="/maps/best-base-locations">Best Base Locations</a>
          </div>
        </div>
      </div>

      <section class="page">
        <h2>Another house or straight home?</h2>
        <p>Before a supply run, pick one thing you need and set a time to be back at your <a href="/guides/first-day-survival/">shelter</a>. On the way out, time the walk from your door to the first kitchen. Use that trip to set a cutoff for looting.</p>
        <p>Say you want to be home by 18:00. The walk took 35 game minutes and you want another 20 for a detour. Leave by 17:05. At 16:55 you have ten minutes to finish packing. If the next house takes 15 minutes to search, skip it even if the street looks clear.</p>
        <h3>Three reasons to leave earlier</h3>
        <ul>
          <li><strong>Heavy load.</strong> Extra weight slows movement and endurance recovery. Leave the spare tools behind and check the warning again. Your outward walking time may now be too short.</li>
          <li><strong>Exertion.</strong> Running or swinging a weapon can leave you moving and attacking more slowly. If the path back requires another fight, look for a clear route before picking up anything else.</li>
          <li><strong>Tired.</strong> Fatigue narrows your field of view. Put the second house on tomorrow’s list and head for a place to sleep.</li>
        </ul>
        <p><a href="/guides/common-beginner-mistakes/">Read the warning icons</a> or <a href="/guides/first-week/">plan the next supply run</a>. Heading into the city? <a href="/maps/louisville/">Check the Louisville crossings and plan your way back</a>.</p>
        <p class="breadcrumb">Single-player example. The times are planning choices. Build 42 references from PZwiki cover <a href="https://pzwiki.net/wiki/Heavy_Load">heavy load</a> and <a href="https://pzwiki.net/wiki/Exertion">exertion</a> (42.12.3) and <a href="https://pzwiki.net/wiki/Tired">fatigue</a> (42.20.4).</p>
      </section>

      ${adSlot('banner')}

      <h2 class="section-head">Field Categories</h2>
      <div class="cards cat-cards">
        ${cat.map((c) => `
          <a class="card cat-card" href="${c.href}">
            ${iconBox(c.icon)}
            <h4>${esc(c.label)}</h4>
          </a>`).join('')}
      </div>

      <div class="home-grid">
        <div class="page">
          <h2>Featured Guides</h2>
          <div class="breadcrumb">Start with a shelter, then plan your first supply run.</div>
          <ul class="link-list">
            ${featuredGuides.map((m) => `<li><a href="${m.href}">${esc(m.t)}</a></li>`).join('')}
          </ul>
        </div>
        <div class="page">
          <h2>Build 42 Spotlight</h2>
          <div class="breadcrumb">Choose a topic or check the release notes below.</div>
          <div class="chip-list">
            ${b42.map((b) => `<a class="chip" href="${b.href}">${esc(b.t)}</a>`).join('')}
          </div>
          <p style="margin-top:14px;"><a href="/build42">Open the full Build 42 Hub &rarr;</a></p>
        </div>
      </div>

      ${adSlot('in-article')}

      <div class="page">
        <h2>${esc(D.patches[0].version)}</h2>
        <div class="breadcrumb">${esc(D.patches[0].date)}</div>
        <ul>${D.patches[0].changes.slice(0, 5).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        <p><a href="/skills/electrical#generator">Calculate generator runtime</a> &middot; <a href="${esc(D.sourceRegistry[D.patches[0].source].url)}">Official release notes</a></p>
        <p><a href="/patches">Browse selected releases &rarr;</a></p>
      </div>
    `;
  }

  /* ============================================================
     STATIC PAGES
     ============================================================ */
  function renderStaticPage(slug) {
    const p = D.pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>${esc(p.title)}</h1>
        <div class="breadcrumb">Home / ${esc(p.title)}</div>
        ${p.body}
        ${p.sources ? sourceNotes(p, true) : ''}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     GUIDES
     ============================================================ */
  function renderGuidesList() {
    const beginner = D.guides.filter((g) => g.category === 'beginner');
    const advanced = D.guides.filter((g) => g.category === 'advanced');
    const cardFor = (g) => `
      <a class="card" href="/guides/${esc(g.id)}/">
        <h4>${esc(g.title)}</h4>
        <p>${esc(g.summary)}</p>
      </a>`;
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Survival Guides</h1>
        <div class="breadcrumb">Home / Survival Guides</div>
        <p>Choose the problem you need to solve before leaving home. A bite, a blocked doorway and a fridge without power each call for a different plan.</p>
        <h2>Beginner Guides</h2>
        <div class="cards">${beginner.map(cardFor).join('')}</div>
        <h2>Advanced Survival</h2>
        <div class="cards">${advanced.map(cardFor).join('')}</div>
        <h2>The lights went out. Which guide comes first?</h2>
        <p>Check the kitchen before choosing a destination. A refrigerator needs power. A nearby running generator can supply it. Check the tap separately, since water has its own shutoff setting.</p>
        <ul>
          <li><strong>Cold food at risk, drinking water packed.</strong> Open the first week guide and check your cooling plan. I would postpone a long trip until I knew how long I could leave the fridge.</li>
          <li><strong>Cooling covered, drinking water running low.</strong> Start with long-term survival. Mark a water cooler or well before choosing the route for your next trip.</li>
          <li><strong>Both in doubt.</strong> Check what you can drink and eat at home first. I would set aside a return supply before carrying a heavy load out of town.</li>
        </ul>
        ${sourceNotes(D.survivalDirectory, true)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderGuideDetail(id) {
    const g = byId(D.guides, id);
    if (!g) return render404(id);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/guides">Survival Guides</a> / ${esc(g.title)}</div>
        <h1>${esc(g.title)}</h1>
        ${heroBlock('guides', g)}
        <p class="lore">${esc(g.tagline)}</p>
        ${sectionsHTML(g.sections)}
        ${tipBox(g.fieldNote)}
        ${relatedBlock(g)}
        ${sourceNotes(g)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     TRAITS
     ============================================================ */
  function traitRowsHTML(rows) {
    return rows.length === 0
      ? `<tr><td colspan="5"><div class="empty-result">No traits match.</div></td></tr>`
      : rows.map((t) => `
        <tr>
          <td><a href="/traits/${esc(t.id)}/" class="row-link">${esc(t.name)}</a></td>
          <td>${tag(t.polarity, t.polarity === 'positive' ? 'good' : 'bad')}</td>
          <td class="num">${esc(t.cost)}</td>
          <td>${esc(t.difficulty)}</td>
          <td>${esc((t.worthIt || '').split('.')[0])}</td>
        </tr>`).join('');
  }

  function renderTraitsList() {
    const stateKey = 'traits-filters';
    const state = loadState(stateKey, { polarity: 'all', search: '' });
    const initialRows = D.traits.slice();
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Trait points and balance checker</h1>
        <div class="breadcrumb">Home / Traits</div>
        <p>Start with the points left on your character screen. A positive trait spends points and a negative one gives them back. Aim for zero or more before you finish.</p>
        <div id="traitBalance" hidden>
          <div class="trait-budget">
            <label>Points left now<input type="number" step="1" value="8" id="traitStart"></label>
            <label>Next trait<select id="traitChoice">${D.traits.filter(t => t.polarity !== 'removed').map(t =>
              `<option value="${esc(t.id)}"${t.id === 'keen-hearing' ? ' selected' : ''}>${esc(t.name)} (${esc(t.cost)})</option>`).join('')}</select></label>
            <output for="traitStart traitChoice" aria-live="polite" id="traitTotal"></output>
          </div>
          <p>Enter a negative number if you owe points. This checks one change at a time. Check availability and conflicts in the game.</p>
        </div>
        <p>For example, Custom Occupation starts with 8 points. Keen Hearing costs 6, leaving 2. Wakeful costs 3, so adding it leaves you 1 short. If you pick Dextrous instead of Wakeful, you finish at zero.</p>
        <h2>Compare 15 traits in Build 42.23</h2>
        <p>Look for Outdoorsy if an older guide says Outdoorsman. Lucky is listed for reference only. It was removed in Build 42. Difficulty and recommendations are editorial estimates.</p>
        <div class="toolbar" id="traitsTb">
          <div class="filter-group">
            <span class="filter-label">Type</span>
            ${['all', 'positive', 'negative'].map((t) => `<button data-f="polarity" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" aria-label="Filter traits by name" placeholder="Filter by name…" data-f="search" value="${esc(state.search)}">
          <span class="result-count" id="traitsCount">${D.traits.length} of ${D.traits.length}</span>
        </div>
        <table class="data">
          <thead><tr>
            <th>Trait</th><th>Type</th><th class="num">Points</th><th>Difficulty</th><th>Worth It?</th>
          </tr></thead>
          <tbody id="traitsBody">${traitRowsHTML(initialRows)}</tbody>
        </table>
        <h2>Why a balanced build can still fail</h2>
        <p>Smoker gives back 3 points, but it rules out Athletic. If you want to keep Athletic, remove Smoker first and check how many points you still need. To change the starting balance, <a href="/occupations/">compare occupations</a> or try the <a href="/occupations/police-officer/">Police Officer example</a>.</p>
        <h2>Try a different starting occupation</h2>
        <p>Keep your favorite trait fixed and try two starts. For building and repairs, compare <a href="/occupations/carpenter/">Carpenter</a>, <a href="/occupations/engineer/">Engineer</a> and <a href="/occupations/mechanic/">Mechanic</a>. For an axe build, compare <a href="/occupations/fire-officer/">Firefighter</a> with <a href="/occupations/lumberjack/">Lumberjack</a>. For firearms, try <a href="/occupations/veteran/">Veteran</a> alongside Police Officer. Which start lets you keep the trait with fewer drawbacks?</p>
        ${sourceNotes(D.traitDirectory, true)}
      </div>
      ${adSlot('in-article')}
    `;
    bindTraitsTable();
  }

  function bindTraitsTable() {
    if (!D.traits || !D.traits.length) return;
    const calculator = $('#traitBalance');
    if (calculator) {
      const start = $('#traitStart'), choice = $('#traitChoice'), total = $('#traitTotal');
      function calculate() {
        const points = start.valueAsNumber;
        const trait = byId(D.traits, choice.value);
        const balance = points + Number(trait && trait.cost);
        if (!trait || !Number.isSafeInteger(points) || !Number.isSafeInteger(balance)) {
          total.textContent = 'Enter a whole point balance.';
          return;
        }
        total.textContent = balance < 0 ? Math.abs(balance) + ' short' : balance + ' left';
      }
      start.addEventListener('input', calculate);
      choice.addEventListener('change', calculate);
      calculate();
      calculator.hidden = false;
    }
    const toolbar = $('#traitsTb');
    const body = $('#traitsBody');
    const count = $('#traitsCount');
    const search = toolbar && toolbar.querySelector('input.filter-search');
    if (!toolbar || !body || !count || !search) return;
    const stateKey = 'traits-filters';
    const state = loadState(stateKey, { polarity: 'all', search: search.value || '' });
    state.polarity = ['all', 'positive', 'negative'].includes(state.polarity) ? state.polarity : 'all';
    if (state.search) search.value = state.search;
    function applyAndRender() {
      saveState(stateKey, state);
      let rows = D.traits.slice();
      if (state.polarity !== 'all') rows = rows.filter((t) => t.polarity === state.polarity);
      if (state.search) {
        const q = state.search.trim().toLowerCase().replace(/’/g, "'");
        rows = rows.filter((t) => (t.name + ' ' + t.id).toLowerCase().includes(q));
      }
      $('#traitsBody').innerHTML = traitRowsHTML(rows);
      $('#traitsCount').textContent = `${rows.length} of ${D.traits.length}`;
      document.querySelectorAll('#traitsTb [data-f="polarity"]').forEach((b) => {
        b.classList.toggle('active', b.dataset.v === state.polarity);
        b.setAttribute('aria-pressed', String(b.dataset.v === state.polarity));
      });
    }
    toolbar.querySelectorAll('[data-f="polarity"]').forEach((b) => {
      b.addEventListener('click', () => { state.polarity = b.dataset.v; applyAndRender(); });
    });
    search.addEventListener('input', () => { state.search = search.value; applyAndRender(); });
    applyAndRender();
  }

  function renderTraitDetail(id) {
    const t = byId(D.traits, id);
    if (!t) return render404(id);
    const pairings = (t.occupationPairings || []).map((oid) => byId(D.occupations, oid)).filter(Boolean);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/traits">Traits</a> / ${esc(t.name)}</div>
        <div class="detail-grid">
          <div class="article">
            <h1>${esc(t.name)} ${tag(t.polarity, t.polarity === 'positive' ? 'good' : 'bad')}</h1>
            <p class="lore">${esc(t.tone)}</p>
            <h3>Why Players Take It</h3><p>${esc(t.whyPlayersTake)}</p>
            <h3>Early Game Impact</h3><p>${esc(t.earlyImpact)}</p>
            <h3>Mid Game Impact</h3><p>${esc(t.midImpact)}</p>
            <h3>Late Game Impact</h3><p>${esc(t.lateImpact)}</p>
            <h3>Hidden Mechanics</h3><p>${esc(t.hidden)}</p>
            <h3>Is It Worth Taking?</h3>
            <div class="callout tip">${esc(t.worthIt)}</div>
            <h3>Best Occupation Pairings</h3>
            <div class="chip-list">
              ${pairings.length ? pairings.map((o) => `<a class="chip" href="/occupations/${esc(o.id)}/">${esc(o.name)}</a>`).join('') : '<span class="qd">Flexible — works with any occupation.</span>'}
            </div>
            <h3>Community Verdict</h3><p>${esc(t.communityVerdict)}</p>
            ${relatedBlock(t)}
            ${sourceNotes(t)}
          </div>
          <div class="infobox">
            <div class="infobox-head ${t.polarity === 'positive' ? 'pos' : 'neg'}">${esc(t.name)}</div>
            <dl>
              <dt>Type</dt><dd>${tag(t.polarity, t.polarity === 'positive' ? 'good' : 'bad')}</dd>
              <dt>Points</dt><dd>${esc(t.cost)}</dd>
              <dt>Difficulty</dt><dd>${esc(t.difficulty)}</dd>
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     OCCUPATIONS
     ============================================================ */
  function renderOccupationsList() {
    const directory = D.occupationDirectory;
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <h1>Occupations and starting points</h1>
        <div class="breadcrumb"><a href="/">Home</a> / Occupations</div>
        <p>For a first run without negative traits, compare Firefighter and Lumberjack. Both start at zero. If you want points to spend on traits instead, start with Custom Occupation.</p>
        <h2>Who should take the car?</h2>
        <p>Suppose your group finds a car without a key. A Burglar can attempt to <a href="/vehicles/how-to-hotwire-cars/">hotwire it</a> immediately. Other survivors need Electrical 1 and Mechanics 2. A fresh Mechanic meets the Mechanics requirement but still lacks Electrical. If a teammate already has the keys, the Mechanic’s repair skills may be more useful on this trip.</p>
        <h2>Compare nine starts in Build 42.23</h2>
        <p>Each badge shows your trait balance before any other choices. A negative number means you need to earn points back with drawbacks. Older guides here use names such as Fire Officer and can show earlier bonuses. Use the balance in your own character creator if it differs.</p>
        <div class="cards">
          ${D.occupations.map((o) => {
            const [points, name, summary] = directory.options[o.id];
            return `<a class="card" href="/occupations/${esc(o.id)}/">
              <h3>${esc(name)} ${tag((points > 0 ? '+' : '') + points + ' points', points > 0 ? 'good' : '')}</h3>
              <p>${esc(summary)}</p>
            </a>`;
          }).join('')}
        </div>
        <h2>Can you afford Fast Reader?</h2>
        <p>Start with no extra points or other traits. Fast Reader costs two points. With Custom Occupation you keep 8 − 2 = 6 points. With Police Officer you start four points short and need 4 + 2 = 6 points back from negative traits. With Veteran you need 8 + 2 = 10 points back.</p>
        <p>If you can live with six points of drawbacks, Police Officer just balances and Veteran still needs four more. If those costs feel too high, compare <a href="/traits/">other traits</a> before locking in your occupation.</p>
        ${sourceNotes(directory, true)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderOccupationDetail(id) {
    const o = byId(D.occupations, id);
    if (!o) return render404(id);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/occupations">Occupations</a> / ${esc(o.name)}</div>
        <div class="detail-grid">
          <div class="article">
            <h1>${esc(o.name)}</h1>
            <p class="lore">${esc(o.tone)}</p>
            <h3>Summary</h3><p>${esc(o.summary)}</p>
            <h3>Bonuses</h3>
            <ul>${(o.bonuses || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
            ${sectionsHTML(o.sections)}
            <h3>Verdict</h3>
            <div class="callout tip">${esc(o.verdict)}</div>
            ${relatedBlock(o)}
            ${sourceNotes(o)}
          </div>
          <div class="infobox">
            <div class="infobox-head">${esc(o.name)}</div>
            <dl>
              <dt>Point cost</dt><dd>${esc(o.cost)}</dd>
              <dt>Beginner</dt><dd>${tag(o.beginnerFriendly, o.beginnerFriendly === 'High' ? 'good' : '')}</dd>
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     SKILLS
     ============================================================ */
  function renderSkillsList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Skills</h1>
        <div class="breadcrumb">Home / Skills</div>
        <p>Choose the next job for your survivor. Check which skill the task needs, which book covers your next level and what to try if the XP bar stops moving.</p>
        <table class="data">
          <thead><tr><th>Skill</th><th>What It Governs</th></tr></thead>
          <tbody>
            ${D.skills.map((s) => `
              <tr>
                <td><a href="/skills/${esc(s.id)}/" class="row-link">${esc(s.name)}</a></td>
                <td>${esc(s.overview)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function generatorGuide() {
    return `<section id="generator" class="generator-guide" aria-labelledby="generator-heading">
      <h2 id="generator-heading">Generator fuel calculator</h2>
      <p>How long can you leave the freezer running? Open <strong>Generator Info</strong> in Project Zomboid. Note the fuel percentage and the in-game time. Leave the same appliances running, then take a second reading several hours later without refuelling. Keep the condition reading separate.</p>
      <form id="generator-form">
        <div class="fuel-grid">
          <label>Earlier fuel (%)<input type="number" name="startFuel" min="0" max="100" step="0.1" required value="90"></label>
          <label>Fuel now (%)<input type="number" name="currentFuel" min="0" max="100" step="0.1" required value="78"></label>
          <label>In-game hours elapsed<input type="number" name="elapsed" min="0.1" max="1000000" step="0.1" required value="6"></label>
          <label>Reserve to keep (%)<input type="number" name="reserve" min="0" max="100" step="0.1" required value="10"></label>
          <label>Round trip (in-game hours)<input type="number" name="trip" min="0" max="1000000" step="0.1" required value="24"></label>
        </div>
        <output aria-live="polite">Example readings give 34 in-game hours to reserve and 39 hours to empty.</output>
        <button class="btn" type="reset">Restore example</button>
      </form>
      <noscript>Enable JavaScript to recalculate the estimate or use the example below.</noscript>
      <p>Suppose fuel drops from 90% at 06:00 to 78% at noon. That works out to 12 ÷ 6 = 2 percentage points per in-game hour. With a 10% reserve, you have (78 − 10) ÷ 2 = <strong>34 hours</strong> before refuelling, or 78 ÷ 2 = 39 hours until empty. A 24-hour trip leaves about ten hours before you reach the reserve.</p>
      <p>This estimate assumes steady use and a working generator. Multiply the hourly drop by the trip length, then subtract that from your current fuel. The calculator checks the reserve before rounding times and fuel down to tenths. Small changes in rounded readings can skew the result. Measure again after changing appliances or sandbox settings, and check condition separately before leaving.</p>
      <h3>When should you turn back?</h3>
      <p>Count the whole outing from your second reading until you can refuel. In the example, leaving at noon gives you until 22:00 the following day to reach the generator with 10% left. Work backwards from that deadline.</p>
      <ul>
        <li><strong>Allow for a detour.</strong> Set aside four hours for delays. Your target return becomes 18:00 the next day.</li>
        <li><strong>Protect the drive home.</strong> If the return takes eight hours, leave the loot site by 10:00 the next day. That leaves 22 hours from departure for the outward drive, sleep and looting combined.</li>
        <li><strong>Test a longer stop.</strong> Enter 36 hours for the round trip. The tank would still have 6% left, but you would reach your reserve two hours before getting back. Shorten the trip or refuel first.</li>
      </ul>
      <h3>Connecting a generator in Build 42</h3>
      <ol>
        <li>Check whether your survivor knows how to connect it. Electricians start with this knowledge. Reading <em>How to Use Generators</em> also teaches it. The skill route at Electrical 3 was added in Build 42.12.</li>
        <li>Place the unit in the open near the building. Even a roofed porch can trigger the toxic fumes warning. Check Generator Info and move the unit if you see that warning.</li>
        <li>Right-click the machine, connect it, add fuel with the engine off and start it. Open Generator Info and confirm your stocked freezer is on the list.</li>
      </ol>
      <h3>Which freezer should stay on?</h3>
      <p>In <a href="${esc(D.sourceRegistry.build4223.url)}">Build 42.23</a>, you can disconnect an empty fridge or freezer while keeping the full one powered. Before moving your generator or making another fuel trip, disconnect one unused unit. Repeat the test over the same number of hours. If the drop barely changes, check the list for appliances in neighbouring buildings.</p>
    </section>`;
  }

  function bindGenerator() {
    const form = document.getElementById('generator-form');
    if (!form) return;
    const result = form.querySelector('output');
    function calculate() {
      if (!form.checkValidity()) {
        result.textContent = 'Enter 0 to 100% for fuel and reserve. Use 0.1 to 1,000,000 hours elapsed and 0 to 1,000,000 hours away. Use up to one decimal place.';
        return;
      }
      const { startFuel, currentFuel, elapsed, reserve, trip } = form.elements;
      // Integer tenths keep threshold decisions exact. The largest product is 10^10.
      const tenths = field => Math.round(field.valueAsNumber * 10);
      const remaining = tenths(currentFuel);
      const target = tenths(reserve);
      const drop = tenths(startFuel) - remaining;
      const elapsedTenths = tenths(elapsed);
      if (remaining === 0) {
        result.textContent = 'The fuel reading is 0%. Refuel now. Estimated time to empty is 0 in-game hours.';
        return;
      }
      if (drop <= 0) {
        result.textContent = 'The second reading must be lower. Wait for a visible drop or measure again after refuelling.';
        return;
      }
      function duration(fuel) {
        const ticks = Math.floor(fuel * elapsedTenths / drop);
        if (!ticks) return 'under 0.1 in-game hours';
        return `${ticks / 10} in-game hour${ticks === 10 ? '' : 's'}`;
      }
      const refill = remaining <= target
        ? 'Refuel now. You have reached your reserve.'
        : `Estimated time to reserve is ${duration(remaining - target)}.`;
      const balance = remaining * elapsedTenths - drop * tenths(trip);
      const atReserve = target * elapsedTenths;
      let plan = '';
      if (remaining > target) {
        if (balance <= 0) plan = ' The tank would run dry by your return.';
        else {
          const fuel = Math.floor(balance / elapsedTenths) / 10;
          const estimate = fuel < 0.1 ? 'under 0.1' : fuel;
          const status = balance > atReserve ? 'above reserve' : balance === atReserve ? 'at reserve' : 'below reserve';
          plan = ` Estimated fuel on return: ${estimate}% (${status}).`;
        }
      }
      result.textContent = `${refill} Estimated time to empty is ${duration(remaining)}.${plan}`;
    }
    form.addEventListener('input', calculate);
    form.addEventListener('reset', () => setTimeout(calculate, 0));
    form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
    calculate();
  }

  function renderSkillDetail(id) {
    const s = byId(D.skills, id);
    if (!s) return render404(id);
    const pairings = (s.pairings || []).map((pid) => byId(D.skills, pid)).filter(Boolean);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/skills">Skills</a> / ${esc(s.name)}</div>
        <h1>${esc(s.name)}</h1>
        ${id === 'electrical' ? generatorGuide() : ''}
        <h3>Overview</h3><p>${esc(s.overview)}</p>
        ${s.sections ? sectionsHTML(s.sections) : `<h3>Why It Matters</h3><p>${esc(s.whyItMatters)}</p>
        <h3>${id === 'electrical' ? 'Training while looting' : 'Fastest XP Methods'}</h3><p>${esc(s.fastestXP)}</p>
        <h3>Best Books</h3><p>${esc(s.bestBooks)}</p>
        ${s.vhsPriority ? `<h3>VHS Priority</h3><p>${esc(s.vhsPriority)}</p>` : ''}
        <h3>Common Mistakes</h3>
        <div class="callout warn">${esc(s.commonMistakes)}</div>
        ${id === 'electrical' ? '' : `<h3>Build 42 Changes</h3><p>${esc(s.build42Changes)}</p>`}
        <h3>Recommended Pairings</h3>
        <div class="chip-list">
          ${pairings.length ? pairings.map((p) => `<a class="chip" href="/skills/${esc(p.id)}/">${esc(p.name)}</a>`).join('') : '<span class="qd">Pairs broadly with any build.</span>'}
        </div>`}
        ${relatedBlock(s)}
        ${sourceNotes(s)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     WEAPONS
     ============================================================ */
  function weaponRowsHTML(rows) {
    return rows.length === 0
      ? `<tr><td colspan="2"><div class="empty-result">No weapons match. Try All or clear the search.</div></td></tr>`
      : rows.map((w) => `
        <tr>
          <td><a href="/weapons/${esc(w.id)}/" class="row-link">${esc(w.name)}</a><br>
            <small>${esc(titleCase(w.weaponType))} · ${esc(w.class)}</small></td>
          <td>${esc(D.weaponDirectory.choices[w.id] || w.bestSituations)}</td>
        </tr>`).join('');
  }

  function renderWeaponsList() {
    const stateKey = 'weapons-filters';
    const state = loadState(stateKey, { type: 'all', search: '' });
    const initialRows = D.weapons.slice();
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Weapons</h1>
        <div class="breadcrumb">Home / Weapons</div>
        <p>Need an axe for a supply run? The Hand Axe weighs 2 and leaves one hand free. The two-handed Firefighter Axe weighs 3. If you plan to carry a bag in your other hand, start with the Hand Axe.</p>
        <p>For firearms, check the model on the item first. An M9 magazine belongs with the M9 pistol. A JS-2000 holds shells inside the shotgun.</p>
        <div id="wpnControls" hidden>
        <div class="toolbar" id="wpnTb">
          <div class="filter-group">
            <span class="filter-label">Type</span>
            ${['all', 'melee', 'ranged'].map((t) => `<button data-f="type" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="search" aria-label="Filter by name, model or use" class="filter-search" placeholder="Name, model or use…" data-f="search" value="${esc(state.search)}">
          <span class="result-count" id="wpnCount" aria-live="polite">${D.weapons.length} of ${D.weapons.length}</span>
        </div>
        </div>
        <table class="data">
          <thead><tr><th>Weapon</th><th>When to choose it</th></tr></thead>
          <tbody id="wpnBody">${weaponRowsHTML(initialRows)}</tbody>
        </table>
        ${sourceNotes(D.weaponDirectory, true)}
      </div>
      ${adSlot('in-article')}
    `;
    bindWeaponsTable();
  }

  function bindWeaponsTable() {
    if (!D.weapons || !D.weapons.length) return;
    const toolbar = $('#wpnTb');
    const body = $('#wpnBody');
    const count = $('#wpnCount');
    const search = toolbar && toolbar.querySelector('input.filter-search');
    if (!toolbar || !body || !count || !search) return;
    const stateKey = 'weapons-filters';
    const state = loadState(stateKey, { type: 'all', search: search.value || '' });
    state.type = ['all', 'melee', 'ranged'].includes(state.type) ? state.type : 'all';
    if (typeof state.search !== 'string') state.search = '';
    search.value = state.search;
    function applyAndRender() {
      saveState(stateKey, state);
      let rows = D.weapons.slice();
      if (state.type !== 'all') rows = rows.filter((w) => w.weaponType === state.type);
      if (state.search) {
        const q = state.search.toLowerCase().trim();
        rows = rows.filter((w) => [w.name, w.class, D.weaponDirectory.choices[w.id] || w.bestSituations]
          .some((value) => value.toLowerCase().includes(q)));
      }
      $('#wpnBody').innerHTML = weaponRowsHTML(rows);
      $('#wpnCount').textContent = `${rows.length} of ${D.weapons.length}`;
      document.querySelectorAll('#wpnTb [data-f="type"]').forEach((b) => {
        b.classList.toggle('active', b.dataset.v === state.type);
        b.setAttribute('aria-pressed', String(b.dataset.v === state.type));
      });
    }
    toolbar.querySelectorAll('[data-f="type"]').forEach((b) => {
      b.addEventListener('click', () => { state.type = b.dataset.v; applyAndRender(); });
    });
    search.addEventListener('input', () => { state.search = search.value; applyAndRender(); });
    applyAndRender();
    $('#wpnControls').hidden = false;
  }

  function renderWeaponDetail(id) {
    const w = byId(D.weapons, id);
    if (!w) return render404(id);
    const syn = (w.skillSynergies || []).map((sid) => byId(D.skills, sid)).filter(Boolean);
    const stat = (label, val) => `<dt>${esc(label)}</dt><dd>${esc(val)}</dd>`;
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/weapons">Weapons</a> / ${esc(w.name)}</div>
        <div class="detail-grid">
          <div class="article">
            <h1>${esc(w.name)} ${tag(w.weaponType, w.weaponType === 'ranged' ? 'bad' : '')}</h1>
            <p class="lore">${esc(w.tone)}</p>
            ${w.sections ? w.sections.map((section) =>
              `<h2>${esc(section.heading)}</h2>${section.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}`
            ).join('') : `<h3>Weapon Overview</h3><p>${esc(w.overview)}</p>
            <h3>Durability</h3><p>${esc(w.durability)}</p>
            <h3>Damage</h3><p>${esc(w.damage)}</p>
            <h3>Noise</h3><p>${esc(w.noise)}</p>
            <h3>Endurance Cost</h3><p>${esc(w.endurance)}</p>
            <h3>Multi-Target Potential</h3><p>${esc(w.multiTarget)}</p>
            <h3>Repairability</h3><p>${esc(w.repairability)}</p>
            <h3>Skill Synergies</h3>
            <div class="chip-list">
              ${syn.length ? syn.map((s) => `<a class="chip" href="/skills/${esc(s.id)}/">${esc(s.name)}</a>`).join('') : '<span class="qd">None.</span>'}
            </div>
            <h3>Best Situations</h3>
            <div class="callout tip">${esc(w.bestSituations)}</div>
            <h3>Worst Situations</h3>
            <div class="callout warn">${esc(w.worstSituations)}</div>`}
            ${relatedBlock(w)}
            ${sourceNotes(w)}
          </div>
          <div class="infobox">
            <div class="infobox-head">${esc(w.name)}</div>
            <dl>
              ${stat('Type', titleCase(w.weaponType))}
              ${stat('Class', w.class)}${(w.facts || []).map(([label, value]) => stat(label, value)).join('')}
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     MAPS
     ============================================================ */
  function dangerClass(d) {
    return ({ Low: 'good', Moderate: '', High: 'bad', Extreme: 'bad' })[d] || '';
  }

  function renderMapsList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Maps &amp; Locations</h1>
        <div class="breadcrumb">Home / Maps &amp; Locations</div>
        <p>Choose a town for your next supply run or compare two potential homes. If your map is from Build 41, check the landmarks again. Build 42.20 changed Riverside, West Point, Rosewood and Muldraugh.</p>
        <h2>Which trip are you planning?</h2>
        <div class="cards">
          ${D.maps.map((m) => `
            <a class="card" href="/maps/${esc(m.id)}/">
              <h4>${esc(m.name)}</h4>
              <p>${esc(D.mapDirectory.questions[m.id] || m.tone)}</p>
            </a>`).join('')}
        </div>
        <h2>Try a single errand first</h2>
        <p>Suppose you need a tool and a place to sleep. In West Point, mark a fallback house before approaching the hardware store. If you have to abandon the store, you still have a place to try for the night. Compare that with a trip from a house farther out before moving your supplies.</p>
        <p>Check your own save for road access and crowds. <a href="/contact/">Report a map change</a> with your build number and the nearest landmark.</p>
        ${sourceNotes(D.mapDirectory)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderMapDetail(id) {
    const m = byId(D.maps, id);
    if (!m) return render404(id);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/maps">Maps &amp; Locations</a> / ${esc(m.name)}</div>
        <div class="detail-grid">
          <div class="article">
            <h1>${esc(m.name)}</h1>
            ${heroBlock('maps', m)}
            <p class="lore">${esc(m.tone)}</p>
            ${sectionsHTML(m.sections)}
            ${tipBox(m.fieldNote)}
            ${relatedBlock(m)}
            ${sourceNotes(m)}${m.facts ? '<p><a href="/contact/">Report a correction</a> with your build number.</p>' : ''}
          </div>
          <div class="infobox">
            <div class="infobox-head">${esc(m.name)}</div>
            <dl>${m.facts ? m.facts.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('') : `
              <dt>Danger</dt><dd>${tag(m.dangerRating, dangerClass(m.dangerRating))}</dd>
              <dt>Loot</dt><dd>${esc(m.lootQuality)}</dd>
              <dt>Beginner</dt><dd>${m.beginnerViable ? tag('Viable', 'good') : tag('Not advised', 'bad')}</dd>`}
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     BUILD 42 HUB
     ============================================================ */
  function renderBuild42List() {
    const questions = {
      'build-42-overview': 'What should you check before opening an older save?',
      'blacksmithing': 'Where should you set up a forge?',
      'crafting-overhaul': 'Which tools and stations does your next project need?'
    };
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Build 42 Hub</h1>
        <div class="breadcrumb">Home / Build 42</div>
        <p>Build 42.23 reached the stable branch on 14 December 2026. Choose your next step based on the world you are playing.</p>
        <ul>
          <li><strong>Returning to an older save?</strong> Make a separate backup. The developers tested unmodded 42.22 saves. If you use mods, check compatibility before opening the world. Read the <a href="/patches">branch changes</a> and <a href="https://projectzomboid.com/blog/news/2026/12/build-42-23-released/">official release notes</a>.</li>
          <li><strong>Leaving a stocked freezer at home?</strong> Disconnect unused fridges and freezers from generator power. Check the remaining load in Generator Info, then take fresh readings for the <a href="/skills/electrical/#generator">generator runtime calculator</a>. Old readings include appliances you removed.</li>
        </ul>
        <div class="cards">
          ${D.build42.map((b) => `
            <a class="card" href="/build42/${esc(b.id)}/">
              <h4>${esc(b.name)}</h4>
              <p>${esc(questions[b.id] || b.intro)}</p>
            </a>`).join('')}
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderBuild42Detail(id) {
    const b = byId(D.build42, id);
    if (!b) return render404(id);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/build42">Build 42</a> / ${esc(b.name)}</div>
        <h1>${esc(b.name)}</h1>
        ${heroBlock('build42', b)}
        <p class="lore">${esc(b.intro)}</p>
        <p class="callout build42">Playing on Build 42.23? Check the <a href="/patches">save and branch notes</a> before updating an older world.</p>
        ${sectionsHTML(b.sections)}
        ${tipBox(b.fieldNote)}
        ${relatedBlock(b)}
        ${sourceNotes(b)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     VEHICLES
     ============================================================ */
  function renderVehiclesList() {
    const directory = D.vehicleDirectory;
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Vehicles</h1>
        <div class="breadcrumb">Home / Vehicles</div>
        <p>Which part of the trip has gone wrong? If you already see wires in the ignition, skip the hotwiring steps. Check the fuel gauge and battery before trying to move the car.</p>
        <div class="cards">
          ${D.vehicles.map((v) => `
            <a class="card" href="/vehicles/${esc(v.id)}/">
              <h4>${esc(v.name)}</h4>
              <p>${esc(directory.cards[v.id] || v.intro)}</p>
            </a>`).join('')}
        </div>
        <h2>What should you bring back from base?</h2>
        <p>If a friend reports a dead car, ask whether the tank is empty, the battery is missing or the driver lacks a key. A can of gas helps with the first problem. For a missing battery, ask for the vehicle class before picking up a replacement.</p>
        ${sourceNotes(directory, true)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderVehicleDetail(id) {
    const v = byId(D.vehicles, id);
    if (!v) return render404(id);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/vehicles">Vehicles</a> / ${esc(v.name)}</div>
        <h1>${esc(v.name)}</h1>
        ${heroBlock('vehicles', v)}
        <p class="lore">${esc(v.intro)}</p>
        ${sectionsHTML(v.sections)}
        ${tipBox(v.survivorTip)}
        ${relatedBlock(v)}
        ${sourceNotes(v)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     MODS
     ============================================================ */
  function renderModsList() {
    const directory = D.modDirectory;
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page mod-guide-list">
        <h1>Choosing and troubleshooting mods</h1>
        <div class="breadcrumb">Home / Mods</div>
        <p>Where did the change first go wrong? A mod that works in a fresh world but disappears in your usual save calls for a different check from one that never loads on a server.</p>
        <div class="cards">
          ${D.mods.map((m) => `
            <a class="card" href="/mods/${esc(m.id)}/">
              <h2>${esc(m.name)}</h2>
              <p>${esc(directory.prompts[m.id])}</p>
            </a>`).join('')}
        </div>
        <h2>Find the first change that breaks your setup</h2>
        <p>Back up the world and keep the original untouched. Write down your game build, enabled mods and their order. Pick one action you can repeat, such as opening a container. Use the same action in each trial.</p>
        <details>
          <summary>Two changes went in together. Which should I undo?</summary>
          <p>Suppose you added an inventory panel and a map tool. In a disposable world, try the original setup first. Then try each addition separately with its required dependencies. If the panel fails on its own, check its requirements before changing the map tool. If both pass separately, try them together and record the first error.</p>
          <p>That last result gives you a combination to investigate. It does not tell you which author needs to fix something. Send the build, enabled IDs and shortest steps that reproduce the problem when reporting it.</p>
        </details>
        <details>
          <summary>Can I take a working setup into the next build?</summary>
          <p>The Indie Stone tested the move from 42.22 to 42.23 with unmodded saves. Check the Workshop notes for each mod you need. Try a copy and repeat an action that depends on the mod before bringing other players back.</p>
        </details>
        ${sourceNotes(directory, true)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderModDetail(id) {
    const m = byId(D.mods, id);
    if (!m) return render404(id);
    const modList = (m.modList || []).length ? `
      <h3>Recommended Mods</h3>
      <div class="mod-list">
        ${m.modList.map((x) => `
          <div class="mod-row">
            <div class="mod-name">${esc(x.name)}</div>
            <div class="mod-why">${esc(x.why)}</div>
          </div>`).join('')}
      </div>` : '';
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/mods">Mods</a> / ${esc(m.name)}</div>
        <h1>${esc(m.name)}</h1>
        ${heroBlock('mods', m)}
        <p class="lore">${esc(m.intro)}</p>
        ${sectionsHTML(m.sections)}
        ${modList}
        ${tipBox(m.articleTip)}
        ${relatedBlock(m)}
        ${sourceNotes(m, m.sources?.some(s => s.url))}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     MULTIPLAYER
     ============================================================ */
  function renderMultiplayerList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Multiplayer</h1>
        <div class="breadcrumb">Home / Multiplayer</div>
        <p>If a friend cannot join, ask the host to check the player limit. If your friend is already online but missing from the map, check MapRemotePlayerVisibility before sending another invite.</p>
        <div class="cards">
          ${D.multiplayer.map((mp) => `
            <a class="card" href="/multiplayer/${esc(mp.id)}/">
              <h4>${esc(mp.name)}</h4>
              <p>${esc(D.multiplayerDirectory.cards[mp.id] || mp.intro)}</p>
            </a>`).join('')}
        </div>
        <h2>Can the last friend get in?</h2>
        <p>Suppose MaxPlayers is 4 and three regular players are online. One more regular player fits. If two friends want to join, you need a fifth place or someone must leave. This example counts regular players only.</p>
        <p>For a short break, check PauseEmpty. With it enabled, the server clock stops once everyone logs out. If one friend stays connected at the base, the server is still occupied.</p>
        <h2>Check PvP before a practice fight</h2>
        <p>Ask the host about PVP and SafetySystem before trying the personal toggle. Build 42.23 added that toggle to the controller’s Back menu. Agree on a place to practise and get everyone’s consent first.</p>
        ${sourceNotes(D.multiplayerDirectory, true)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderMultiplayerDetail(id) {
    const mp = byId(D.multiplayer, id);
    if (!mp) return render404(id);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/multiplayer">Multiplayer</a> / ${esc(mp.name)}</div>
        <h1>${esc(mp.name)}</h1>
        ${heroBlock('multiplayer', mp)}
        <p class="lore">${esc(mp.opening || mp.intro)}</p>
        ${sectionsHTML(mp.sections)}
        ${tipBox(mp.survivorTip)}
        ${relatedBlock(mp)}
        ${sourceNotes(mp, mp.sources?.some(s => s.url))}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     TIPS / PATCHES
     ============================================================ */
  function tipBox(articleTip) {
    const tip = articleTip || D.survivorTips[Array.from(parseRoute()).reduce((total, char) => total + char.charCodeAt(0), 0) % D.survivorTips.length];
    return `<div class="survivor-tip"><span class="st-label">Survivor Tip</span><p>&ldquo;${esc(tip)}&rdquo;</p></div>`;
  }

  function renderTips() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Survivor Tips</h1>
        <div class="breadcrumb">Home / Survivor Tips</div>
        <p>Before a supply run, check what will still work when you get home. A bottle of drinking water, a full freezer and a car without keys each call for a different trip.</p>
        <h2>Can you refill your bottle tonight?</h2>
        <p>While the taps work, fill a clean bottle and leave another at home. After the water shuts off, treat river water and collected rain as tainted. Bring a metal cooking pot and boil the water on a working stove. Check the fluid before drinking. If you cannot confirm it is clean, use your reserve.</p>
        <p>In Riverside, try the <a href="/maps/riverside/">walk to the Ohio River</a> with the pot. Check the way home with a full load before you rely on that route.</p>
        <h2>Will the freezer stay on?</h2>
        <p>Check fuel and condition separately in Generator Info. If you have an empty freezer and a stocked one, Build 42.23 lets you disconnect the empty one. Take fresh readings after the change. Yesterday’s fuel use included both appliances.</p>
        <p>Use the <a href="/skills/electrical/">generator fuel calculator</a> with the new readings. Count the drive home and a delay. If the return cuts into your reserve, shorten the trip. Turn the generator off before adding fuel.</p>
        <h2>Can you bring back a car without keys?</h2>
        <p>On the skill route, hotwiring requires Electrical 1 and Mechanics 2. If you have Electrical 1 and Mechanics 1, another point in Electrical will leave you stuck. Train Mechanics instead. Read the appropriate skill book before practising for its experience bonus.</p>
        <p>Check the <a href="/vehicles/how-to-hotwire-cars/">hotwiring steps and profession exception</a> before leaving your working vehicle behind. For a group with only one driver, plan a second trip to recover the other car.</p>
        ${sourceNotes({"lastUpdated": "2026-12-21", "buildStatus": "PC Build 42.23. Unmodded survival. Earlier Build 42 references cover water and vehicle skills. The trip plan is advice.", "sources": [{"label": "ProjectZom · Water", "url": "https://projectzom.com/water.html", "note": "Tap supply, rain collection and treating river water in Build 42."}, {"label": "PZwiki · Generator", "url": "https://pzwiki.net/wiki/Generator", "note": "Condition, fuel and connections."}, {"label": "The Indie Stone · Build 42.23", "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/", "note": "Disconnecting individual fridges and freezers."}, {"label": "ProjectZom · Hotwiring", "url": "https://projectzom.com/hotwiring.html", "note": "Skill levels for a survivor without a profession bypass."}, {"label": "PZwiki · Skill book", "url": "https://pzwiki.net/wiki/Skill_book", "note": "XP bonus and skill level restrictions."}]})}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderPatches() {
    const guide = D.patchGuide;
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>${esc(guide.title)}</h1>
        <div class="breadcrumb">Build News / PC · Selected releases through December 14, 2026</div>
        <p>${esc(guide.intro)}</p>
        ${guide.sections.map(([title, paragraphs]) => `
          <h2>${esc(title)}</h2>
          ${paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}`).join('')}
        <p><a href="/skills/electrical#generator">Calculate generator runtime</a> · <a href="/mods">Check mod setup</a> · <a href="https://gamewikihub.com/news/#project-zomboid">Project Zomboid news</a></p>
        <section class="source-notes" aria-label="Sources and corrections">
          <div class="src-head">The Indie Stone · Release notes</div>
          <ul class="src-list">${guide.sources.map(([label, url]) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('')}</ul>
          <p>Updated ${esc(guide.lastUpdated)} · <a href="/contact">Send a correction</a></p>
        </section>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     INFO PAGES (about / privacy / contact)
     ============================================================ */
  function renderInfoPage(slug) {
    const pages = {
      'about': {
        title: 'About Project Zomboid Wiki',
        crumb: 'About',
        body: `
          <p><strong>Project Zomboid Wiki</strong> is an unofficial, fan-made survival guide for players navigating the Knox Event. It collects practical guidance on traits, occupations, skills, weapons, maps, vehicles, Build 42 systems and long-term survival strategy.</p>
          <p>This site is built and maintained as a static community resource. It is not affiliated with, endorsed by, or sponsored by The Indie Stone or any rights holder of Project Zomboid.</p>
          <h3>How we check guides</h3>
          <p>We use developer announcements, item data and community references to check mechanics. AI tools help draft material and flag claims for review. A worked example explains a decision. Only treat it as a playtest if the guide describes the test and its results.</p>
          <h3>When a guide differs from your game</h3>
          <p>Check your exact build, active mods and server settings first. For example, The Indie Stone tested the <a href="https://projectzomboid.com/blog/news/2026/12/build-42-23-released/">42.23 update</a> with unmodded 42.22 saves. That test leaves compatibility with your particular mod list open.</p>
          <p>To <a href="/contact">report a correction</a>, send the page link, the disputed line, your build and what you observed. Include any relevant setting or mod name. Leave out server passwords and personal details.</p>
          <h3>Advertising</h3>
          <p>This site may display advertising. Our <a href="/privacy-policy">privacy policy</a> explains advertising, browser storage and how we handle correction emails.</p>
        `
      },
      'privacy-policy': {
        title: 'Privacy Policy',
        crumb: 'Privacy Policy',
        body: `
          <p><strong>Effective date:</strong> December 18, 2026. Updated December 28, 2026.</p>
          <p>This Privacy Policy explains how Project Zomboid Wiki handles information when you visit this website.</p>
          <h3>Information we collect</h3>
          <p>Reading guides requires no account. If you email us, we receive your address and the information you include so we can respond. Messages go to a private QQ Mail inbox that only the site operator can currently read. There is no regular deletion schedule. Messages may remain indefinitely, subject to the mail provider&rsquo;s retention practices. Please leave out sensitive details.</p>
          <p>Basic technical information may be processed automatically by hosting, security, analytics and advertising providers. This can include IP address, browser type, device type, pages visited, referring pages, approximate location and timestamps.</p>
          <h3>Cookies and local storage</h3>
          <p>The Traits and Weapons tables can save your filter selections and search text in <code>localStorage</code> on this browser. On a shared computer, clear site data if you do not want those entries to remain. Third-party services may use cookies or similar technologies according to their own policies.</p>
          <h3>Analytics</h3>
          <p>We use Cloudflare&rsquo;s default services and Google AdSense. We have added no separate visitor tracking tools. The wiki search matches text in your browser. Pages also request fonts from Google, which can receive your IP address and browser information when your browser loads those files.</p>
          <h3>Advertising</h3>
          <p>Pages on this network load Google AdSense code. Google and other vendors use advertising cookies where permitted. These let Google and its partners show ads based on previous visits to this site or other websites. They may also process IP addresses and device identifiers to measure ads and detect fraud.</p><p>You can turn off personalized ads in <a href="https://www.google.com/settings/ads">Google Ads Settings</a>. This does not turn off all ads. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses site data</a> and <a href="https://optout.aboutads.info/">choices for participating third parties</a>.</p><p>See the <a href="https://gamewikihub.com/privacy-policy">GameWikiHub privacy policy</a> for network-wide data practices and privacy choices.</p><p>You can block cookies or clear site data in your browser. Clearing data may remove saved preferences and consent choices for that site.</p>
          <h3>Third-party links</h3>
          <p>This wiki may link to external websites, stores, social platforms, developer posts or community resources. We are not responsible for the privacy practices or content of third-party websites.</p>
          <h3>Children&rsquo;s privacy</h3>
          <p>This site is intended as a general game-information resource. It is not designed to knowingly collect personal information from children.</p>
          <h3>Changes to this policy</h3>
          <p>We may update this Privacy Policy as the site grows, especially when new analytics, advertising, contact or community features are added.</p>
          <h3>Contact</h3>
          <p>Questions about this policy can be sent through the <a href="/contact">Contact page</a>.</p>
        `
      },
      'contact': {
        title: 'Contact',
        crumb: 'Contact',
        body: `
          <p>Use this page to report incorrect wiki information, request removals, suggest new pages, or ask questions about Project Zomboid Wiki.</p>
          <h3>Email</h3>
          <p><a href="mailto:contact@gamewikihub.com?subject=Project%20Zomboid%20wiki">contact@gamewikihub.com</a></p>
          <h3>What to include</h3>
          <ul>
            <li>The page URL and your Project Zomboid version. Mention any mods that affect the result.</li>
            <li>What information is wrong, missing or outdated.</li>
            <li>A source, screenshot, patch note or clear explanation when available.</li>
          </ul>
          <h3>Unofficial site notice</h3>
          <p>This is an unofficial fan wiki. For official support, purchasing issues, bug reports or account problems, contact The Indie Stone or the relevant platform support channel.</p>
        `
      }
    };
    const p = pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page legal-page">
        <h1>${p.title}</h1>
        <div class="breadcrumb">Home / ${p.crumb}</div>
        ${p.body}
      </div>
    `;
  }

  function render404(slug) {
    main.innerHTML = `
      <div class="page">
        <h1>Signal Lost</h1>
        <p>No survival record found for <code>${esc(slug)}</code>. The trail has gone cold.</p>
        <p><a href="/">&larr; Back to base</a></p>
      </div>
    `;
  }

  /* ============================================================
     SEARCH (across all entities)
     ============================================================ */
  function buildSearchIndex() {
    if (Array.isArray(D.searchIndex)) return D.searchIndex;
    const index = [];
    D.guides.forEach((g) => index.push({ title: g.title, sub: 'Guide', href: '/guides/' + g.id }));
    D.traits.forEach((t) => index.push({ title: t.name + ' Trait', sub: 'Trait', href: '/traits/' + t.id }));
    D.occupations.forEach((o) => index.push({ title: o.name, sub: 'Occupation', href: '/occupations/' + o.id }));
    D.skills.forEach((s) => index.push({ title: s.name, sub: 'Skill', href: '/skills/' + s.id }));
    D.weapons.forEach((w) => index.push({ title: w.name, sub: 'Weapon', href: '/weapons/' + w.id }));
    D.maps.forEach((m) => index.push({ title: m.name, sub: 'Location', href: '/maps/' + m.id }));
    D.build42.forEach((b) => index.push({ title: b.name, sub: 'Build 42', href: '/build42/' + b.id }));
    D.vehicles.forEach((v) => index.push({ title: v.name, sub: 'Vehicles', href: '/vehicles/' + v.id }));
    D.mods.forEach((m) => index.push({ title: m.name, sub: 'Mods', href: '/mods/' + m.id }));
    D.multiplayer.forEach((mp) => index.push({ title: mp.name, sub: 'Multiplayer', href: '/multiplayer/' + mp.id }));
    Object.entries(D.pages).forEach(([k, v]) => index.push({ title: v.title, sub: 'Page', href: '/' + k }));
    index.push({ title: 'Survivor Tips', sub: 'Page', href: '/tips' });
    index.push({ title: 'Build News', sub: 'Page', href: '/patches' });
    index.push({ title: 'About Project Zomboid Wiki', sub: 'Site Info', href: '/about' });
    index.push({ title: 'Privacy Policy', sub: 'Site Info', href: '/privacy-policy' });
    index.push({ title: 'Contact', sub: 'Site Info', href: '/contact' });
    return index;
  }

  const searchIndex = buildSearchIndex();

  // Use directory URLs in live search and filter results as well as in static pages.
  function pageHref(href) {
    return href.replace(/^(\/[\w-]+(?:\/[\w-]+)*)(?=[?#]|$)/, '$1/');
  }

  function runSearch(q) {
    if (!q) { searchResults.classList.remove('open'); return; }
    const ql = q.toLowerCase();
    const matches = searchIndex
      .filter((it) => it.title.toLowerCase().includes(ql) || it.sub.toLowerCase().includes(ql))
      .slice(0, 12);
    searchResults.innerHTML = matches.length
      ? matches.map((m) => `<a href="${esc(pageHref(m.href))}">${esc(m.title)}<span class="cat">${esc(m.sub)}</span></a>`).join('')
      : '<div class="empty">No survival records match.</div>';
    searchResults.classList.add('open');
  }

  searchInput.addEventListener('input', () => runSearch(searchInput.value.trim()));
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) runSearch(searchInput.value.trim()); });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search')) searchResults.classList.remove('open');
  });
  searchResults.addEventListener('click', () => {
    setTimeout(() => {
      searchInput.value = '';
      searchResults.classList.remove('open');
    }, 50);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      searchResults.classList.remove('open');
      searchInput.blur();
    }
  });

  if (menuToggle) menuToggle.onclick = () => leftNav.classList.toggle('open');

  function loadState(key, defaults) {
    try {
      const raw = localStorage.getItem('pzw:' + key);
      if (!raw) return { ...defaults };
      return { ...defaults, ...JSON.parse(raw) };
    } catch (e) { return { ...defaults }; }
  }
  function saveState(key, state) {
    try { localStorage.setItem('pzw:' + key, JSON.stringify(state)); } catch (e) {}
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return;
    const url = new URL(href, location.origin);
    if (url.origin !== location.origin) return;
    if (!window.__GW_PRERENDER__) return;
    e.preventDefault();
    go(url.pathname);
  });

  function hydrateStaticPage() {
    const route = parseRoute();
    if (route === '/traits') bindTraitsTable();
    if (route === '/skills/electrical') bindGenerator();
    if (route === '/weapons') bindWeaponsTable();
    loadAds();
    finishLoadingBuffer();
  }

  if (window.__GW_PRERENDER__) {
    window.addEventListener('popstate', () => {
      leftNav.classList.remove('open');
      navigate();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    navigate();
  } else {
    hydrateStaticPage();
  }
  if (document.documentElement?.hasAttribute?.('data-gwh-static')) document.documentElement.classList.add('gwh-bound');
})();
