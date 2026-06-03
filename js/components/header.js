(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;

  function renderHeader() {
    return `
    <header class="site">
      <a class="logo" href="/">
        <span class="logo-mark">PZ</span>
        <span class="logo-text">PROJECT ZOMBOID<small>WIKI · unofficial survival manual</small></span>
      </a>
      <div class="search">
        <input
          type="text"
          id="searchInput"
          placeholder="Search traits, skills, weapons, maps..."
          autocomplete="off"
          aria-label="Search the wiki"
        />
        <div class="search-results" id="searchResults"></div>
      </div>
      <nav class="top" aria-label="Primary">
        <a class="hub-link" href="https://gamewikihub.com/" target="_blank" rel="noopener noreferrer">GameWikiHub</a>
        <a href="/guides">Guides</a>
        <a href="/traits">Traits</a>
        <a href="/skills">Skills</a>
        <a href="/weapons">Weapons</a>
        <a href="/maps">Maps</a>
        <a href="/build42">Build 42</a>
        <a href="/about">About</a>
      </nav>
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
    </header>`;
  }

  root.WikiHeader = { renderHeader };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.WikiHeader;
})();
