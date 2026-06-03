(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;

  function renderFooter() {
    return `
    <footer class="site">
      <p class="footer-tagline">This is how you died.</p>
      <nav class="footer-links" aria-label="External resources">
        <a href="https://gamewikihub.com/" target="_blank" rel="noopener noreferrer">GameWikiHub</a>
        <a href="https://store.steampowered.com/app/108600/Project_Zomboid/" target="_blank" rel="noopener noreferrer">Steam</a>
        <a href="https://projectzomboid.com/blog/" target="_blank" rel="noopener noreferrer">Official Blog</a>
        <a href="https://www.reddit.com/r/projectzomboid/" target="_blank" rel="noopener noreferrer">Reddit</a>
        <a href="/patches">Build News</a>
      </nav>
      <nav class="footer-links" aria-label="Site information">
        <a href="/about">About</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/contact">Contact</a>
      </nav>
      <p>
        Unofficial fan wiki · Project Zomboid is © The Indie Stone · GameWikiHub
        · &copy; 2026. All rights reserved.
      </p>
    </footer>`;
  }

  root.WikiFooter = { renderFooter };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.WikiFooter;
})();
