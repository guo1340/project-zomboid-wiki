/* ============================================================
   Project Zomboid Wiki — Meta
   Shared SEO + JSON-LD resolution. Used by app.js (dynamic
   meta on client navigation) and build.js (static prerender).
   Depends on window.WikiData. No DOM access.
   ============================================================ */

(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const D = root.WikiData;
  if (!D) return;

  const S = D.site;

  /* section → array + human label */
  const SECTIONS = {
    guides: { arr: 'guides', label: 'Survival Guides' },
    traits: { arr: 'traits', label: 'Traits' },
    occupations: { arr: 'occupations', label: 'Occupations' },
    skills: { arr: 'skills', label: 'Skills' },
    weapons: { arr: 'weapons', label: 'Weapons' },
    maps: { arr: 'maps', label: 'Maps & Locations' },
    build42: { arr: 'build42', label: 'Build 42 Hub' },
    vehicles: { arr: 'vehicles', label: 'Vehicles' },
    mods: { arr: 'mods', label: 'Mods' },
    multiplayer: { arr: 'multiplayer', label: 'Multiplayer' }
  };

  /* sections that carry a hero image */
  const HERO_SECTIONS = ['guides', 'maps', 'build42', 'vehicles', 'mods', 'multiplayer'];

  const LIST_DESC = {
    guides: 'Choose a Project Zomboid guide for shelter, wounds, looting, winter or the helicopter. Decide what to check first if the power or water fails.',
    traits: 'Check your next trait against your Project Zomboid 42.23 point balance. Compare 15 trait costs and refunds, find Outdoorsy and see why Lucky is missing.',
    occupations: 'Compare nine Project Zomboid occupations in Build 42.23. Check starting points, price a trait and decide between Burglar and Mechanic for a vehicle run.',
    skills: 'Choose from ten Project Zomboid skill guides. Plan meals, find ingredients or sow crops, then check the books and XP rules for your next job.',
    weapons: 'Compare ten Project Zomboid weapon guides by type, model and job. Find the right axe for your pack or check which magazine fits a pistol in Build 42.23.',
    maps: 'Plan a supply run in Rosewood, Muldraugh, West Point, Riverside or Louisville. Compare shelter routes and check map changes in Build 42.',
    build42: 'Check a Project Zomboid 42.22 save before loading 42.23. Compare modded saves, Build 41 runs and fresh worlds, then check freezer power.',
    vehicles: 'Check the ignition, fuel and battery before a parts run in Project Zomboid. Find the right guide for hotwiring, refuelling, maintenance or towing.',
    mods: 'Choose a Project Zomboid mod guide by symptom. Check an existing save, isolate a load order problem or investigate a missing server mod in Build 42.',
    multiplayer: 'Find a Project Zomboid server setting, check player slots or locate a friend in co-op. Compare PvP controls, server administration and etiquette.',
    tips: 'Plan a Project Zomboid supply run in Build 42.23. Check drinking water, freezer power and the skills needed to hotwire a car before you leave.',
    patches: 'Compare Build 41 and 42.22 saves before updating to 42.23. Check Steam branch changes and plan an exit before the alarm in 28 Minutes Later.'
  };

  const STATIC_SEO = {
    'getting-started': {
      title: 'Getting Started | ' + S.titleSuffix,
      description: 'Learn when to press E, hold E or use Shift + E in Project Zomboid. Practise at a window, check another exit and choose a first-day guide.'
    },
    about: {
      title: 'About | ' + S.titleSuffix,
      description: 'About the Project Zomboid Survival Wiki — an unofficial, practical fan guide to surviving the Knox Event and Build 42.'
    },
    'privacy-policy': {
      title: 'Privacy Policy | ' + S.titleSuffix,
      description: 'Privacy policy for the Project Zomboid Survival Wiki, covering analytics, advertising, cookies and local storage.'
    },
    contact: {
      title: 'Contact | ' + S.titleSuffix,
      description: 'Contact the Project Zomboid Survival Wiki to report corrections, request removals or suggest new survival guide pages.'
    }
  };

  function clean(route) {
    route = (route || '/').replace(/\/+$/, '');
    return route === '' ? '/' : route;
  }

  function entityName(e) {
    return e ? (e.name || e.title || '') : '';
  }

  /* strip tags and squeeze whitespace */
  function plain(s) {
    return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  /* trim to <=160 chars on a word boundary */
  function clip(s, max) {
    s = plain(s);
    max = max || 158;
    if (s.length <= max) return s;
    const cut = s.slice(0, max);
    const sp = cut.lastIndexOf(' ');
    return (sp > 60 ? cut.slice(0, sp) : cut).replace(/[,;:.\s]+$/, '') + '…';
  }

  /* resolve a route string to {kind, section, entity, slug} */
  function routeInfo(route) {
    route = clean(route);
    if (route === '/' || route === '/index.html') return { kind: 'home', route: '/' };
    const seg = route.split('/').filter(Boolean);
    if (seg.length === 1) {
      const k = seg[0];
      if (SECTIONS[k]) return { kind: 'list', section: k, route: route };
      if (k === 'tips' || k === 'patches') return { kind: 'list', section: k, route: route };
      if (STATIC_SEO[k]) {
        return { kind: (k === 'getting-started' ? 'static' : 'info'), slug: k, route: route };
      }
      return { kind: 'unknown', route: route };
    }
    if (seg.length === 2 && SECTIONS[seg[0]]) {
      const arr = D[SECTIONS[seg[0]].arr] || [];
      const entity = arr.find((x) => x.id === seg[1]);
      if (entity) return { kind: 'detail', section: seg[0], entity: entity, route: route };
    }
    return { kind: 'unknown', route: route };
  }

  /* hero image {src, alt} for a detail entity, or null */
  function heroFor(section, entity) {
    if (!entity || entity.hideHero || HERO_SECTIONS.indexOf(section) === -1) return null;
    const name = entityName(entity);
    return {
      src: entity.heroImage || ('/assets/images/' + section + '/' + entity.id + '.jpg'),
      alt: entity.heroAlt || (name + ' — Project Zomboid ' + (SECTIONS[section].label) + ' reference image')
    };
  }

  function abs(path) {
    if (!path) return S.baseUrl + S.defaultOgImage;
    if (/^https?:/.test(path)) return path;
    return S.baseUrl + path;
  }

  /* derive a description from the first available prose field */
  function deriveDescription(entity) {
    const src = entity.intro || entity.tagline || entity.summary || entity.tone ||
      entity.overview || entity.whyPlayersTake || entity.whyItMatters || '';
    return clip(src);
  }

  function deriveKeywords(section, entity) {
    const base = ['project zomboid', 'project zomboid wiki'];
    const n = entityName(entity).toLowerCase();
    if (n) base.push('project zomboid ' + n.replace(/\s*\([^)]*\)\s*/g, '').trim());
    base.push('project zomboid ' + (SECTIONS[section] ? SECTIONS[section].label.toLowerCase() : section));
    return base;
  }

  /* full SEO object for a route */
  function seoFor(route) {
    const info = routeInfo(route);
    const canonical = S.baseUrl + (info.route.endsWith('/') || info.route.endsWith('.html') ? info.route : info.route + '/');
    let title, description, ogImage, keywords, ogType = 'website';

    if (info.kind === 'home') {
      title = S.shortName + ' — Knox County Survival Manual';
      description = "Plan a Project Zomboid supply run, check heavy load, exertion and fatigue, and find Build 42 guides for shelters, vehicles and generator fuel.";
      ogImage = abs('/assets/images/hero/homepage-hero.jpg');
      keywords = ['project zomboid wiki', 'project zomboid guide', 'project zomboid build 42', 'knox county survival'];
    } else if (info.kind === 'list') {
      const label = (SECTIONS[info.section] && SECTIONS[info.section].label) ||
        (info.section === 'tips' ? 'Survivor Tips' : 'Build News');
      title = info.section === 'patches' ? 'Project Zomboid 42.23 patch notes | Saves and Steam branches' :
          info.section === 'weapons' ? 'Project Zomboid weapons | Compare melee tools and firearms' :
          info.section === 'skills' ? 'Project Zomboid skills | Choose your next job and book' :
          info.section === 'traits' ? 'Trait points and balance checker | Project Zomboid 42.23' :
        info.section === 'mods' ? 'Project Zomboid mods | Setup and troubleshooting for Build 42' :
        info.section === 'build42' ? 'Build 42.23 save checklist | Project Zomboid' :
        info.section === 'vehicles' ? 'Vehicles | Why won’t the car start in Project Zomboid?' :
        info.section === 'occupations' ? 'Occupations and starting points | Project Zomboid 42.23' : label + ' | ' + S.titleSuffix;
      description = LIST_DESC[info.section] || S.defaultDescription;
      ogImage = abs(S.defaultOgImage);
      keywords = ['project zomboid', 'project zomboid ' + label.toLowerCase()];
    } else if (info.kind === 'static' || info.kind === 'info') {
      const st = STATIC_SEO[info.slug];
      title = st.title;
      description = st.description;
      ogImage = abs(S.defaultOgImage);
      keywords = ['project zomboid', 'project zomboid wiki'];
    } else if (info.kind === 'detail') {
      const e = info.entity;
      const seo = e.seo || {};
      title = seo.title || (entityName(e) + ' | ' + S.titleSuffix);
      description = seo.description || deriveDescription(e);
      keywords = seo.keywords || deriveKeywords(info.section, e);
      const hero = heroFor(info.section, e);
      ogImage = abs(seo.ogImage || (hero ? hero.src : S.defaultOgImage));
      ogType = 'article';
    } else {
      title = 'Signal Lost | ' + S.titleSuffix;
      description = S.defaultDescription;
      ogImage = abs(S.defaultOgImage);
      keywords = ['project zomboid', 'project zomboid wiki'];
    }

    return {
      title: title,
      description: description,
      canonical: canonical,
      ogTitle: title,
      ogDescription: description,
      ogImage: ogImage,
      ogType: ogType,
      keywords: keywords
    };
  }

  /* JSON-LD structured data for a route */
  function jsonLdFor(route) {
    const info = routeInfo(route);
    const seo = seoFor(route);
    const publisher = {
      '@type': 'Organization',
      name: S.name,
      url: S.baseUrl
    };

    if (info.kind === 'home') {
      return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: S.name,
        url: S.baseUrl,
        description: "Plan a Project Zomboid supply run, check heavy load, exertion and fatigue, and find Build 42 guides for shelters, vehicles and generator fuel.",
        publisher: publisher
      };
    }
    if (info.kind === 'list') {
      return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: seo.title,
        description: seo.description,
        url: seo.canonical,
        isPartOf: { '@type': 'WebSite', name: S.name, url: S.baseUrl },
        publisher: publisher
      };
    }
    if (info.kind === 'detail') {
      const e = info.entity;
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: entityName(e),
        description: seo.description,
        image: seo.ogImage,
        url: seo.canonical,
        datePublished: '2026-05-22',
        dateModified: (e.lastUpdated || S.lastUpdated),
        author: { '@type': 'Organization', name: S.name },
        publisher: publisher,
        mainEntityOfPage: { '@type': 'WebPage', '@id': seo.canonical }
      };
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: seo.title,
      description: seo.description,
      url: seo.canonical,
      publisher: publisher
    };
  }

  root.WikiMeta = {
    routeInfo: routeInfo,
    seoFor: seoFor,
    jsonLdFor: jsonLdFor,
    heroFor: heroFor,
    sections: SECTIONS,
    heroSections: HERO_SECTIONS
  };
})();
