/* ============================================================
   Project Zomboid Wiki — Static Prerender Build
   ------------------------------------------------------------
   Generates a real HTML file for every route, with route-
   specific <title>, meta, canonical, Open Graph, Twitter card
   and JSON-LD baked into <head>, plus the page's main content
   pre-rendered into <main> for crawlers.

   The SPA (app.js) still hydrates and handles in-app
   navigation. Cloudflare serves the matching static file when
   a route is requested directly, and falls back to index.html
   (single-page-application mode) for anything unmatched.

   Usage:  node build.js      (run before `wrangler deploy`)
   ============================================================ */

"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;

/* -------------------- minimal DOM stub -------------------- */
function mkEl() {
  const el = {
    _html: "",
    _text: "",
    dataset: {},
    style: {},
    attributes: {},
    classList: {
      add() {},
      remove() {},
      toggle() {},
      contains() {
        return false;
      },
    },
    set innerHTML(v) {
      this._html = String(v);
    },
    get innerHTML() {
      return this._html;
    },
    set textContent(v) {
      this._text = String(v);
    },
    get textContent() {
      return this._text;
    },
    setAttribute(k, v) {
      this.attributes[k] = v;
    },
    getAttribute(k) {
      return this.attributes[k] || null;
    },
    addEventListener() {},
    removeEventListener() {},
    querySelector() {
      return mkEl();
    },
    querySelectorAll() {
      return [];
    },
    appendChild() {},
    removeChild() {},
    remove() {},
    focus() {},
    blur() {},
    closest() {
      return null;
    },
    set onclick(f) {},
    set oninput(f) {},
    set onfocus(f) {},
  };
  return el;
}
const els = {};
[
  "main",
  "leftNav",
  "rightNav",
  "searchInput",
  "searchResults",
  "menuToggle",
].forEach((id) => {
  els[id] = mkEl();
});
const headEl = mkEl();
global.document = {
  getElementById: (id) => els[id] || null,
  querySelector: () => mkEl(),
  querySelectorAll: () => [],
  addEventListener() {},
  createElement: () => mkEl(),
  get activeElement() {
    return mkEl();
  },
  head: headEl,
};
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.history = { pushState() {} };
let CURRENT = "/";
global.location = {
  get pathname() {
    return CURRENT;
  },
  origin: "https://project-zomboid.gamewikihub.com",
};
global.window = { addEventListener() {}, scrollTo() {}, adsbygoogle: [] };
global.URL = URL;
global.setTimeout = () => {};

/* -------------------- load app code -------------------- */
require("./js/data.js");
global.window.WikiData = window.WikiData;
require("./js/meta.js");
global.window.WikiMeta = window.WikiMeta;
require("./js/components/header.js");
require("./js/components/footer.js");
require("./js/components/sidebar.js");
const D = window.WikiData;
const M = window.WikiMeta;
const H = window.WikiHeader;
const F = window.WikiFooter;
const APP = require.resolve("./js/app.js");

/* -------------------- helpers -------------------- */
function escAttr(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function escText(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// The browser uses the static detail pages. Keep their shared links and
// source notes, but let individual trait guides choose their own sections.
function traitGuide(route, main) {
  const guides = D.traits.filter((t) => t.sections);
  const trait = guides.find((t) => route === "/traits/" + t.id);
  if (!trait) return main;
  if (trait.polarity === "removed") {
    main = main.replaceAll('class="tag bad"', 'class="tag removed"')
      .replace('class="infobox-head neg"', 'class="infobox-head removed"');
  }
  const sections = trait.sections.map((s) =>
    "<h3>" + escText(s.h) + "</h3>" +
    s.paragraphs.map((p) => "<p>" + escText(p) + "</p>").join("")
  ).join("\n            ");
  const details = trait.summaryRows.map(([label, value]) =>
    "<dt>" + escText(label) + "</dt><dd>" + escText(value) + "</dd>"
  ).join("\n              ");
  const body = /<h3>Why Players Take It<\/h3>[\s\S]*?(?=<nav class="related")/;
  const summary = /<dt>Difficulty<\/dt><dd>[^<]*<\/dd>/;
  if (!body.test(main) || !summary.test(main)) throw new Error("Missing trait template for " + route);
  return main.replace(body, () => sections + "\n            ").replace(summary, () => details);
}

function renderRoute(route) {
  CURRENT = route;
  delete require.cache[APP];
  els.main._html = "";
  els.leftNav._html = "";
  els.rightNav._html = "";
  require("./js/app.js");
  return {
    main: route.startsWith("/traits") ? traitGuide(route, els.main._html) : els.main._html,
    left: els.leftNav._html,
    right: els.rightNav._html,
  };
}

function headBlock(route) {
  const seo = M.seoFor(route);
  const tags = [
    `<title>${escText(seo.title)}</title>`,
    `<meta name="description" content="${escAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escAttr((seo.keywords || []).join(", "))}" />`,
    `<link rel="canonical" href="${escAttr(seo.canonical)}" />`,
    ...(route === '/' ? ['<link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />'] : []),
    `<meta property="og:site_name" content="Project Zomboid Survival Wiki" />`,
    `<meta property="og:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta property="og:type" content="${escAttr(seo.ogType)}" />`,
    `<meta property="og:url" content="${escAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escAttr(seo.ogImage)}" />`,
  ];
  return "    " + tags.join("\n    ");
}

function jsonLdBlock(route) {
  const ld = JSON.stringify(M.jsonLdFor(route));
  return `<script type="application/ld+json" id="pzw-jsonld">${ld}</script>`;
}

// Directory pages are served at the trailing-slash URL. Leave files and fragments intact.
function directPageLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref=["'])(\/[\w-]+(?:\/[\w-]+)*)(?=["'?#])/gi, '$1$2/');
}

const WINTER_ROUTE = "/guides/surviving-winter";

function winterPlan() {
  function field(name, label, value, min = 0) {
    return `<label>${label}<input type="number" name="${name}" inputmode="numeric" min="${min}" max="10000" step="1" value="${value}" required></label>`;
  }
  return `<section id="winter-plan" aria-labelledby="winter-title">
          <h2 id="winter-title">Winter supply run planner</h2>
          <p>How long can you wait out bad weather before you need to turn home? Use in-game hours for the entire outing, including the way back. Measure what your whole group used over a similar 24 hours. Count matching portions of ready-to-eat food and equal bottles of drinking water. Round use up and usable stock down.</p>
          <div id="winter-controls" hidden>
            <div class="winter-pair">
              ${field("trip", "Round trip (h)", 8, 1)}
              ${field("delay", "Extra delay (h)", 16)}
              ${field("foodRate", "Portions per day", 6, 1)}
              ${field("food", "Portions packed", 5)}
              ${field("waterRate", "Bottles per day", 4, 1)}
              ${field("water", "Bottles packed", 3)}
            </div>
            <label class="winter-check"><input type="checkbox" checked> Keep freezer power in the plan</label>
            ${field("limit", "Whole hours until generator reserve", 20)}
            <div class="winter-results">
              <div role="status" aria-live="polite" aria-atomic="true"></div>
              <div class="winter-item"></div>
              <div class="winter-item"></div>
            </div>
            <button type="button">Reset example</button>
            <p id="winter-warning" hidden></p>
            <label id="winter-share">Share this supply plan
              <input type="text" readonly aria-describedby="winter-help">
            </label>
            <p id="winter-help">Select and copy the link to send your group the same numbers. Opening it with JavaScript enabled restores the plan. Copy a fresh link after edits.</p>
          </div>
          <p>For freezer power, use the <a href="/skills/electrical/#generator">generator calculator</a> with your current load and round the time to reserve down. Leave this check off if power is irrelevant. If you are already below reserve, address that first.</p>
          <details open>
            <summary>Why one more bottle may still leave you short</summary>
            <p>Take an eight-hour trip with a possible 16-hour delay. Suppose the group uses six portions and four bottles per day. Five portions cover 20 hours and three bottles cover 18. That leaves just ten hours for delays. One more bottle brings water to 24 hours, but food and the example generator reserve both run out of budget at 20. Pack a sixth portion and extend the power window by four hours to fit the full day.</p>
            <p>Before leaving, agree on the return deadline. With the original pack and a four-hour journey each way, start back by hour 14. The four hours home still fit inside the 18-hour water window. If snow doubles the return time, start back by hour 10 instead.</p>
            <p>These are sample budgets for Build 42 planning. Divide packed units by daily use, multiply by 24 and round down to full hours. Take the shortest window, including power if selected. To find required units, multiply daily use by total hours, divide by 24 and round up. This assumes constant use, no spoilage, no resupply and a working generator. Cold exposure, nutrition, carry weight and actual meal timing still need separate checks.</p>
          </details>
        </section>`;
}

function batteryComparison() {
  const bar = (label, value, color) => `
    <div style="margin-top:10px">
      <strong>${label} · ${value}%</strong>
      <div aria-hidden="true" style="background:#343832;height:10px;border-radius:3px;overflow:hidden">
        <div style="width:${value}%;height:100%;background:${color}"></div>
      </div>
    </div>`;
  return `<figure style="margin:16px 0;padding:16px;background:#171a17;border:1px solid #6b634d;border-radius:6px">
    <figcaption><strong>One battery before and after charging</strong> · Example readings</figcaption>
    ${bar('Charge before', 10, '#e79763')}
    ${bar('Charge after', 80, '#add49a')}
    ${bar('Condition both times', 62, '#cbb891')}
    <p style="margin:12px 0 0">Charge gains 70 percentage points. The battery still has the same wear.</p>
  </figure>`;
}

// These static guides share the normal navigation and search runtime.
// Keep the directory cards and source notes in sync with the route data.
function prepareDecisionGuide(route, rendered) {
  const slots = /<aside class="ad-slot [^"]+"[^>]*>[\s\S]*?<\/aside>/g;
  for (const area of ["main", "left", "right"]) {
    rendered[area] = rendered[area].replace(slots, "");
    if (rendered[area].includes("data-ad-slot")) throw new Error("Unexpected placement on " + route);
  }
  const main = rendered.main;
  if (route === "/maps/rosewood") return;
  if (route === "/maps") {
    const marker = "<h2>Which trip are you planning?</h2>";
    if (!main.includes(marker)) throw new Error("Missing map decision heading");
    rendered.main = main.replace(marker, `<h2>One list, two routes through Rosewood</h2>
        <p>Suppose you start and finish on the fire station side of the road. Your first priority is an axe. Checking the police station is optional. Count crossings of the road between those two buildings before you commit.</p>
        <ul>
          <li><strong>Tools first · zero crossings.</strong> Search the fire station supply rooms, then return on the same side. If you find an axe and the way back is clear, you can finish the trip here.</li>
          <li><strong>Both stations · two crossings.</strong> Go across to the police station and back again. A clear crossing on the way in tells you little about the trip back. Look for a fallback on the far side before you leave the first building.</li>
        </ul>
        <p>If the police station is essential and you start on its side, reverse the order. Keep stops that serve the same purpose on one side whenever possible. Neither route guarantees loot.</p>
        ` + marker);
    return;
  }
  if (route === "/vehicles/vehicle-maintenance") {
    const lore = '<p class="lore">';
    if (!main.includes(lore)) throw new Error("Missing maintenance introduction");
    rendered.main = main.replace(lore, () => batteryComparison() + "\n        " + lore);
    return;
  }
  const first = main.indexOf("<h1>");
  const cards = main.indexOf('<div class="cards">');
  if (first < 0 || cards < first) throw new Error("Missing directory cards on " + route);
  if (route === "/build42") {
    rendered.main = main.slice(0, first) + `<h1>Build 42.23 save checklist</h1>
        <div class="breadcrumb">Home / Build 42</div>
        <p><strong>Check which build last saved your world before you open it.</strong> The Indie Stone tested unmodded 42.22 saves for the December 14 release of 42.23. A backup protects your world files. It does not give you an older copy of the game.</p>
        <h2>Which world are you opening?</h2>
        <ul>
          <li><strong>Unmodded 42.22 save.</strong> Make a separate copy before loading. The game also creates a backup on the first load of an older save. Pick one familiar place and check your stored items and equipment there before setting off.</li>
          <li><strong>Modded 42.22 save.</strong> Record the enabled mods and check each author’s compatibility notes. For example, if a mod adds the vehicle holding your supplies, wait for confirmation that the mod works on 42.23 before opening your main world. There is no official 42.22 fallback branch.</li>
          <li><strong>Build 41 save.</strong> To finish that run, read the developer’s temporary legacy branch instructions linked in the <a href="https://projectzomboid.com/blog/news/2026/12/build-42-23-released/">42.23 announcement</a>. Check the <a href="/patches">branch changes</a> before switching versions.</li>
          <li><strong>New world.</strong> Skip the migration steps. If you are trying to isolate a bug, start a fresh unmodded save and repeat the same action. Write down the build and whether it happened again.</li>
        </ul>
        <h2>One check before leaving your base</h2>
        <p>In 42.23 you can unplug individual fridges and freezers from generator power. Suppose you have two connected freezers and only one holds food. Identify the empty one before unplugging it. Take fresh fuel readings for the <a href="/skills/electrical/#generator">generator runtime calculator</a>. The old readings covered both appliances.</p>
        <p>PC single-player · Reviewed December 31, 2026 · <a href="https://theindiestone.com/forums/topic/104075-42230-released-patch-notes/">Developer notes on saves, bug checks and generators</a> · <a href="/contact/">Report a correction</a></p>
        <h2>Choose your next project</h2>
        ` + main.slice(cards);
  } else {
    const notes = main.indexOf('<section class="source-notes"');
    const end = main.indexOf("</div>", cards) + 6;
    if (end <= cards || notes < end) throw new Error("Missing vehicle directory notes");
    rendered.main = main.slice(0, first) + `<h1>Vehicles · Why won’t the car start?</h1>
        <div class="breadcrumb">Home / Vehicles</div>
        <p>Before you walk back for supplies, check three things in order. A key, gasoline and a charged battery solve different problems. More than one can be missing.</p>
        <ol>
          <li><strong>Ignition.</strong> Is the car already hotwired, or do you have its key? If neither applies, look for the hotwire option from the driver’s seat. Check your build before planning skill training.</li>
          <li><strong>Fuel.</strong> Read the fuel gauge. An empty tank calls for a can of gasoline. If the gauge is hard to read, inspect the tank in Vehicle Mechanics before guessing.</li>
          <li><strong>Battery.</strong> With default controls, walk to the hood and press <strong>E</strong>. Check for a battery and read its remaining charge. For a missing battery, record the vehicle class so you can find a compatible one.</li>
        </ol>
        <h2>One trip back to the garage</h2>
        <p>Suppose a friend reports a hotwired standard car with fuel and a battery showing 62% condition but 0% charge. Bring a charged standard battery and a screwdriver. Leave the spare fuel at base. If the engine still fails to start, inspect the engine’s condition and quality before making another parts run.</p>
        <p>If the same car has an empty tank as well, add gasoline to the list. Finding the first fault is a reason to finish the inspection.</p>
        <h2>Find the next step</h2>
        ` + main.slice(cards, end) + "\n        " + main.slice(notes);
  }
}

// Section links use the article's own headings, including in a script-free browser.
// Use the site's general social card for these guides instead of a misleading scene.
const chapterGuides = new Set([
  "/multiplayer/multiplayer-etiquette",
  "/build42/crafting-overhaul",
  "/multiplayer/overview",
  "/multiplayer/server-admin-tips",
  "/maps/riverside",
  "/guides/how-infection-works",
  "/build42/animals-hunting",
  "/maps/west-point",
  "/build42/build-42-overview",
  "/guides/helicopter-event",
  "/build42/blacksmithing",
  "/maps/muldraugh"
]);
function guideMap(route, html) {
  if (!chapterGuides.has(route)) return html;
  const marker = /<figure class="page-hero">\s*<img src="(\/assets\/images\/[^"]+)"[^>]*>[\s\S]*?<\/figure>\s*(<p(?: [^>]*)?>[\s\S]*?<\/p>)/;
  const hero = marker.exec(html);
  if (!hero) throw Error('Missing lead for ' + route);
  const accent = '#efcd7d';
  const ink = '#fff4da';
  const panel = '#282828';
  const links = [];
  let done = false;
  const intro = hero[2];
  const output = html.replace(/<main id="main">[\s\S]*?<\/main>/, main =>
    main.replace(/<h3>([^<>]+)<\/h3>/g, (tag, title) => {
      if (title === 'Related Pages') done = true;
      if (done) return tag;
      const number = links.length + 1;
      const id = 'read-' + number;
      links.push('<a href="' + route + '/#' + id + '" style="display:flex;align-items:center;gap:.65em;min-height:44px;padding:5px 10px;line-height:1.35;background:' + panel + ';color:' + ink + ';text-decoration:underline;text-underline-offset:3px"><b aria-hidden="true" style="color:' + accent + ';font-variant-numeric:tabular-nums">0' + number + '</b>' + title + '</a>');
      return '<h3 id="' + id + '" tabindex="-1" style="scroll-margin-top:10rem">' + title + '</h3>';
    }));
  if (!done || links.length < 2) throw Error('Check section headings on ' + route);
  const path = '<nav aria-label="In this guide" style="margin:1em 0 1.4em;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:4px;border-left:3px solid ' + accent + '">' + links.join('') + '</nav>';
  return output.replace(marker, () => intro + '\n        ' + (guideFigure(route) || path))
    .split(hero[1]).join('/assets/images/hero/homepage-hero.jpg');
}

function guideFigure(route) {
  function steps(label, items) {
    const cells = items.map(([name, action]) =>
      '<li style="background:#242422;border-top:3px solid #c4a45a;padding:12px"><strong style="color:#efcd7d">' + name + '</strong><br>' + action + '</li>');
    return '<figure style="margin:1em 0"><figcaption><strong>' + label + '</strong></figcaption><ol role="list" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr));gap:6px;list-style:none;padding:0;margin:8px 0">' + cells.join('') + '</ol></figure>';
  }
  if (route === '/multiplayer/server-admin-tips') return steps('Rollback example · same evening', [
    ['19:40', 'Last usable snapshot'],
    ['20:15', 'Players stop for the update'],
    ['35 minutes', 'Progress at risk if you restore that snapshot']
  ]);
  if (route === '/guides/helicopter-event') return steps('First helicopter watch · Apocalypse', [
    ['By night 5', 'Set aside food and water indoors.'],
    ['After 6 to 9 nights', 'Listen for the warning after the weather report. Count from the start of the world.'],
    ['Warning day', 'If still unseen, stay back from windows and postpone the supply run.']
  ]);
  return '';
}

function buildPage(template, route) {
  const rendered = renderRoute(route);
  // Keep the responsive end placement and omit the fixed opening banner.
  rendered.main = rendered.main.replace(/<aside class="ad-slot ad-banner"[^>]*>[\s\S]*?<\/aside>/g, '');
  if (['/build42', '/vehicles', '/vehicles/vehicle-maintenance', '/maps', '/maps/rosewood'].includes(route)) prepareDecisionGuide(route, rendered);
  let html = template.replace(/\s*<script defer src="\/js\/hub-news\.js"><\/script>/g, '');
  if (route === '/') {
    html = html.replace('</body>', '  <script defer src="/js/hub-news.js"></script>\n  </body>');
  } else {
    // The homepage doubles as the template. Keep its initial navigation state local.
    html = html.replace(/\s*<style id="pzw-static-home">[\s\S]*?<\/style>/, '');
  }
  if (route === WINTER_ROUTE) {
    const firstSection = rendered.main.indexOf("<h3>");
    if (firstSection < 0) throw new Error("Missing winter guide introduction");
    rendered.main = rendered.main.slice(0, firstSection) + winterPlan() + rendered.main.slice(firstSection);
    html = html.replace('</head>', '<link rel="stylesheet" href="/css/winter-plan.css">\n    <script defer src="/js/winter-plan.js"></script>\n  </head>');
  }
  if (['/about', '/privacy-policy', '/contact', '/build42', '/vehicles', '/vehicles/vehicle-maintenance', '/maps', '/maps/rosewood'].includes(route)) {
    html = html.replace(/<script\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/, '');
  }
  html = html.replace(
    /<!-- pzw:header -->[\s\S]*?<!-- \/pzw:header -->/,
    "<!-- pzw:header -->\n" + H.renderHeader() + "\n    <!-- /pzw:header -->",
  );
  html = html.replace(
    /<!-- pzw:footer -->[\s\S]*?<!-- \/pzw:footer -->/,
    "<!-- pzw:footer -->\n" + F.renderFooter() + "\n    <!-- /pzw:footer -->",
  );
  html = html.replace(
    /<!-- pzw:head -->[\s\S]*?<!-- \/pzw:head -->/,
    "<!-- pzw:head -->\n" + headBlock(route) + "\n    <!-- /pzw:head -->",
  );
  html = html.replace(
    /<!-- pzw:jsonld -->[\s\S]*?(?=\n[ \t]*<link rel="preconnect")/,
    "<!-- pzw:jsonld -->\n    " + jsonLdBlock(route) + "\n",
  );
  html = html.replace(
    /<main id="main">[\s\S]*?<\/main>/,
    '<main id="main">' + rendered.main + "</main>",
  );
  html = html.replace(
    /<aside class="left" id="leftNav">[\s\S]*?<\/aside>\s*<main id="main">/,
    '<aside class="left" id="leftNav">' + rendered.left + "</aside>\n      <main id=\"main\">",
  );
  html = html.replace(
    /<\/main>\s*<aside class="right" id="rightNav">[\s\S]*?<\/aside>\s*<\/div>/,
    "</main>\n      <aside class=\"right\" id=\"rightNav\">" + rendered.right + "</aside>\n    </div>",
  );
  return directPageLinks(guideMap(route, html)).replace(/[ \t]+$/gm, '');
}

function sitemapPriority(route) {
  if (route === "/") return "1.0";
  if (["/guides", "/traits", "/skills", "/weapons", "/maps", "/build42", "/vehicles", "/mods", "/multiplayer"].includes(route)) return "0.9";
  if (["/getting-started"].includes(route)) return "0.8";
  if (route === "/guides/common-beginner-mistakes") return "0.8";
  if (["/about", "/privacy-policy", "/contact", "/tips", "/patches"].includes(route)) return "0.4";
  return "0.7";
}

function sitemapFreq(route) {
  if (route === "/" || ["/guides", "/traits", "/skills", "/weapons", "/maps", "/build42", "/vehicles", "/mods", "/multiplayer"].includes(route)) return "weekly";
  if (["/about", "/privacy-policy", "/contact", "/tips", "/patches"].includes(route)) return "yearly";
  return "monthly";
}

function routeLastmod(route) {
  if (["/skills", "/weapons"].includes(route)) return "2026-12-27";
  if (route === "/mods") return "2026-12-26";
  if (route === "/multiplayer") return D.multiplayerDirectory.lastUpdated;
  if (route === "/getting-started") return D.pages["getting-started"].lastUpdated;
  if (route === "/guides") return D.survivalDirectory.lastUpdated;
  for (const section of ["mods", "weapons"]) {
    const entry = D[section].find(item => route === "/" + section + "/" + item.id);
    if (entry && entry.lastUpdated) return entry.lastUpdated;
  }
  const multiplayer = D.multiplayer.find((m) => route === "/multiplayer/" + m.id);
  if (multiplayer && multiplayer.lastUpdated) return multiplayer.lastUpdated;
  if (route === "/tips") return "2026-12-21";
  if (route === "/maps") return D.mapDirectory.lastUpdated;
  const town = D.maps.find((m) => route === "/maps/" + m.id);
  if (town && town.lastUpdated) return town.lastUpdated;
  const buildTopic = D.build42.find((b) => route === "/build42/" + b.id);
  if (buildTopic && buildTopic.lastUpdated) return buildTopic.lastUpdated;
  if (route === '/privacy-policy' || route === '/about') return '2026-12-28';
  if (route === '/' || route === '/guides/surviving-winter') return '2026-12-18';
  if (route === "/occupations") return D.occupationDirectory.lastUpdated;
  const occupation = D.occupations.find((o) => route === "/occupations/" + o.id);
  if (occupation && occupation.lastUpdated) return occupation.lastUpdated;
  const skill = D.skills.find((s) => route === "/skills/" + s.id);
  if (skill && skill.lastUpdated) return skill.lastUpdated;
  if (route === "/traits") return "2026-12-26";
  const trait = D.traits.find((t) => route === "/traits/" + t.id);
  if (trait && trait.lastUpdated) return trait.lastUpdated;
  if (['/weapons', '/weapons/crowbar', '/weapons/axe', '/weapons/baseball-bat'].includes(route)) return '2026-12-17';
  if (route === '/vehicles/how-to-hotwire-cars') return '2026-12-18';
  if (route === '/vehicles') return D.vehicleDirectory.lastUpdated;
  if (route === '/vehicles/overview') return D.vehicles.find(v => v.id === 'overview').lastUpdated;
  if (route === '/vehicles/best-vehicles') return D.vehicles.find(v => v.id === 'best-vehicles').lastUpdated;
  if (route === '/vehicles/vehicle-maintenance') return D.vehicles.find(v => v.id === 'vehicle-maintenance').lastUpdated;
  if (route === '/vehicles/towing-guide') return '2026-12-17';
  if (route === '/build42') return '2026-12-31';
  if (route === '/skills/electrical') return '2026-12-18';
  if (route === '/patches') return D.patchGuide.lastUpdated;
  if (['/contact', '/vehicles/fuel-guide'].includes(route)) return '2026-12-17';
  if (['/guides/first-day-survival', '/guides/common-beginner-mistakes', '/guides/first-week', '/guides/how-infection-works', '/guides/helicopter-event', '/guides/long-term-survival'].includes(route)) return '2026-12-17';
  return "2026-05-22";
}

function writeSitemap(routes) {
  const body = routes.map((route) => {
    const loc = M.seoFor(route).canonical;
    return `  <url>
    <loc>${escText(loc)}</loc>
    <lastmod>${routeLastmod(route)}</lastmod>
    <changefreq>${sitemapFreq(route)}</changefreq>
    <priority>${sitemapPriority(route)}</priority>
  </url>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");
}

/* -------------------- route list -------------------- */
function allRoutes() {
  const routes = [
    "/",
    "/getting-started",
    "/about",
    "/privacy-policy",
    "/contact",
    "/guides",
    "/traits",
    "/occupations",
    "/skills",
    "/weapons",
    "/maps",
    "/build42",
    "/vehicles",
    "/mods",
    "/multiplayer",
    "/tips",
    "/patches",
  ];
  const map = {
    guides: "guides",
    traits: "traits",
    occupations: "occupations",
    skills: "skills",
    weapons: "weapons",
    maps: "maps",
    build42: "build42",
    vehicles: "vehicles",
    mods: "mods",
    multiplayer: "multiplayer",
  };
  Object.keys(map).forEach((seg) => {
    (D[map[seg]] || []).forEach((e) => routes.push("/" + seg + "/" + e.id));
  });
  return routes;
}

function outPath(route) {
  if (route === "/") return path.join(ROOT, "index.html");
  return path.join(ROOT, route.replace(/^\//, ""), "index.html");
}

/* -------------------- run -------------------- */
function run() {
  const template = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  if (!/<!-- pzw:head -->/.test(template)) {
    console.error(
      "ERROR: index.html is missing the <!-- pzw:head --> marker. Aborting.",
    );
    process.exit(1);
  }
  const routes = allRoutes();
  let written = 0;
  routes.forEach((route) => {
    const html = buildPage(template, route);
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, staticArticle(route, html), 'utf8');
    written++;
  });
  writeSitemap(routes);
  console.log(
    "Static prerender complete: " + written + " HTML files generated.",
  );
}

run();

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "build42/build-42-overview/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/traits/lucky/",
        "Check what happened to Lucky in Build 42"
      ]
    ],
    "guides/long-term-survival/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/skills/farming/",
        "Plan a farming cycle"
      ]
    ],
    "guides/surviving-winter/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/skills/cooking/",
        "Compare meals with and without a stove"
      ]
    ],
    "maps/best-base-locations/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/maps/rosewood/",
        "Compare Rosewood locations"
      ]
    ],
    "maps/west-point/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/maps/muldraugh/",
        "Explore Muldraugh"
      ]
    ],
    "mods/best-multiplayer-mods/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/multiplayer/overview/",
        "Compare split screen, Steam invitations and servers"
      ]
    ],
    "occupations/mechanic/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/vehicles/overview/",
        "Check the basics of vehicle use"
      ]
    ],
    "occupations/unemployed/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/traits/smoker/",
        "Weigh Smoker against Athletic"
      ]
    ],
    "skills/aiming/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/weapons/hunting-rifle/",
        "Review the MSR788 hunting rifle"
      ]
    ],
    "skills/cooking/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/traits/weak-stomach/",
        "Check Weak Stomach food risks"
      ]
    ],
    "traits/prone-to-illness/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/traits/outdoorsman/",
        "Review Outdoorsy in Build 42.23"
      ]
    ],
    "traits/strong/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/traits/slow-healer/",
        "Compare Strong and Fit builds with the Slow Healer tradeoff"
      ]
    ],
    "vehicles/towing-guide/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/vehicles/best-vehicles/",
        "Compare vehicles before choosing one"
      ]
    ],
    "weapons/hunting-knife/index.html": [
      [
        "https://project-zomboid.gamewikihub.com/weapons/spear/",
        "Compare spear options"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;margin:2.25rem 0 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    const end = doc.includes('<nav class="gwh-collection"') ? '<nav class="gwh-collection"' : '</main>';
    fs.writeFileSync(file, doc.replace(end, () => nav + '\n' + end));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/skills/electrical": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=project-zomboid.skills.electrical,project-zomboid.guides.surviving-winter\">Winter trip in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Check generator runtime, then see how long the return trip can slip before you run out of supplies or power.</p></nav>",
    "/guides/surviving-winter": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=project-zomboid.skills.electrical,project-zomboid.guides.surviving-winter\">Winter trip in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Check generator runtime, then see how long the return trip can slip before you run out of supplies or power.</p></nav>",
    "/maps/rosewood": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=project-zomboid.maps.rosewood,project-zomboid.vehicles.best-vehicles,project-zomboid.skills.first-aid\">Rosewood in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Plan a supply run in Rosewood. Pick a stop, choose a vehicle and decide which first aid supplies to carry.</p></nav>",
    "/vehicles/best-vehicles": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=project-zomboid.maps.rosewood,project-zomboid.vehicles.best-vehicles,project-zomboid.skills.first-aid\">Rosewood in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Plan a supply run in Rosewood. Pick a stop, choose a vehicle and decide which first aid supplies to carry.</p></nav>",
    "/skills/first-aid": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=project-zomboid.maps.rosewood,project-zomboid.vehicles.best-vehicles,project-zomboid.skills.first-aid\">Rosewood in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Plan a supply run in Rosewood. Pick a stop, choose a vehicle and decide which first aid supplies to carry.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    html[data-gwh-static] .loading-buffer { display: none !important; }
    body.pzw-loading { overflow: auto; }
    body.pzw-loading :is(header.site, .emergency-bar, .layout, footer.site) { visibility: visible; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(header .search, #menuToggle) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body>')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
