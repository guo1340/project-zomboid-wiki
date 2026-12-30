(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function leftSidebarHTML(activeRoute, adSlot) {
    const ad = typeof adSlot === 'function' ? adSlot('half-page') : '';
    const html = `
      <h3>Start Here</h3>
      <ul>
        <li><a href="/" data-r="/">Home</a></li>
        <li><a href="/getting-started" data-r="/getting-started">Getting Started</a></li>
        <li><a href="/guides" data-r="/guides">Survival Guides</a></li>
      </ul>
      <h3>Character</h3>
      <ul>
        <li><a href="/traits" data-r="/traits">Traits</a></li>
        <li><a href="/occupations" data-r="/occupations">Occupations</a></li>
        <li><a href="/skills" data-r="/skills">Skills</a></li>
      </ul>
      <h3>The Field</h3>
      <ul>
        <li><a href="/weapons" data-r="/weapons">Weapons</a></li>
        <li><a href="/maps" data-r="/maps">Maps &amp; Locations</a></li>
        <li><a href="/vehicles" data-r="/vehicles">Vehicles</a></li>
      </ul>
      <h3>Knox Archive</h3>
      <ul>
        <li><a href="/build42" data-r="/build42">Build 42 Hub</a></li>
        <li><a href="/mods" data-r="/mods">Mods</a></li>
        <li><a href="/multiplayer" data-r="/multiplayer">Multiplayer</a></li>
        <li><a href="/tips" data-r="/tips">Survivor Tips</a></li>
        <li><a href="/patches" data-r="/patches">Build News</a></li>
      </ul>
      <h3>Site Info</h3>
      <ul>
        <li><a href="/about" data-r="/about">About</a></li>
        <li><a href="/privacy-policy" data-r="/privacy-policy">Privacy Policy</a></li>
        <li><a href="/contact" data-r="/contact">Contact</a></li>
      </ul>
      ${ad}
    `;
    return markActive(html, activeRoute || '/');
  }

  function markActive(html, activeRoute) {
    return html.replace(/<a href="([^"]+)" data-r="([^"]+)"/g, (match, href, route) => {
      const active = activeRoute === route || (route !== '/' && activeRoute.startsWith(route + '/'));
      return active ? `<a href="${href}" data-r="${route}" class="active"` : match;
    });
  }

  function rightExtra(route) {
    if (route.startsWith('/traits')) {
      return `<h3>Related</h3><ul>
        <li><a href="/occupations">Occupations</a></li>
        <li><a href="/skills">Skills</a></li>
      </ul>`;
    }
    if (route.startsWith('/weapons')) {
      return `<h3>Related</h3><ul>
        <li><a href="/skills">Combat skills</a></li>
        <li><a href="/guides/first-day-survival">Combat basics</a></li>
      </ul>`;
    }
    if (route.startsWith('/build42')) {
      return `<h3>Build 42</h3><ul>
        <li><a href="/build42/build-42-overview">Overview</a></li>
        <li><a href="/build42/animals-hunting">Animals &amp; Hunting</a></li>
        <li><a href="/patches">Build news</a></li>
      </ul>`;
    }
    if (route.startsWith('/maps')) {
      return `<h3>Related</h3><ul>
        <li><a href="/maps/best-base-locations">Best base locations</a></li>
        <li><a href="/vehicles">Vehicles</a></li>
      </ul>`;
    }
    return '';
  }

  function rightSidebarHTML(route, data, adSlot) {
    const D = data || {};
    const tips = D.survivorTips || ['Walk before you run. Noise, panic and exhaustion kill more runs than bad loot.'];
    const patches = D.patches || [{ version: 'Build 42', changes: [] }];
    const weapon = (D.weapons || []).find((w) => route === '/weapons/' + w.id);
    const multiplayer = (D.multiplayer || []).find((m) => route === '/multiplayer/' + m.id);
    const guide = (D.guides || []).find((g) => route === '/guides/' + g.id);
    const vehicle = (D.vehicles || []).find((v) => route === '/vehicles/' + v.id);
    const trait = (D.traits || []).find((t) => route === '/traits/' + t.id);
    const mapGuide = (D.maps || []).find((m) => route === '/maps/' + m.id);
    const buildGuide = (D.build42 || []).find((b) => route === '/build42/' + b.id);
    const skill = (D.skills || []).find((s) => route === '/skills/' + s.id);
    const specific = route === '/patches' ? D.patchGuide :
      route === '/getting-started' ? D.pages['getting-started'] :
      route === '/guides' ? D.survivalDirectory : route === '/multiplayer' ? D.multiplayerDirectory :
      route === '/vehicles' ? D.vehicleDirectory :
      route === '/weapons' ? D.weaponDirectory : route === '/traits' ? D.traitDirectory : route === '/mods' ? D.modDirectory :
      (D.occupations || []).find(o => route === '/occupations/' + o.id) ||
      (D.mods || []).find(m => route === '/mods/' + m.id);
    const tip = specific && specific.sidebarTip ? specific.sidebarTip : route === '/occupations' ? 'Compare two jobs with the same traits selected. The difference in your remaining points is the price of switching jobs.' : route === '/tips' ? 'Name the last turn where you could still reach home before dark. Check the time there on your way out.' : route === '/' ? 'Time your outward walk. Leave extra time for a detour before you decide to search another house.' : (mapGuide && mapGuide.sidebarTip) || (buildGuide && buildGuide.sidebarTip) || (skill && skill.sidebarTip) || (trait && trait.sidebarTip) || (vehicle && vehicle.sidebarTip) || (guide && guide.sidebarTip) || (multiplayer && multiplayer.sidebarTip) || (weapon && weapon.fieldNote) || tips[Array.from(route || '/').reduce((total, char) => total + char.charCodeAt(0), 1) % tips.length];
    const ad = typeof adSlot === 'function' ? adSlot('rectangle') : '';
    return `
      <h3>Guide Shortcuts</h3>
      <ul>
        <li><a href="/traits">Best Beginner Traits</a></li>
        <li><a href="/guides/common-beginner-mistakes">Common Beginner Mistakes</a></li>
        <li><a href="/guides/how-infection-works">How Infection Works</a></li>
        <li><a href="/vehicles/how-to-hotwire-cars">How To Hotwire Cars</a></li>
        <li><a href="/maps/best-base-locations">Best Base Locations</a></li>
        <li><a href="/weapons">Best Weapons</a></li>
        <li><a href="/build42/build-42-overview">Build 42 Guide</a></li>
        <li><a href="/guides/surviving-winter">How To Survive Winter</a></li>
      </ul>
      ${rightExtra(route || '/')}
      <h3>Survivor Tip</h3>
      <p class="qd">&ldquo;${esc(tip)}&rdquo;</p>
      <h3>Build 42 News</h3>
      <p class="qd">${esc(patches[0].version)} · ${esc(patches[0].date)}. <a href="/patches">See the changes.</a></p>
      ${ad}
    `;
  }

  root.WikiSidebar = { leftSidebarHTML, rightSidebarHTML };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.WikiSidebar;
})();
