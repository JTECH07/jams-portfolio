<nav class="nav-pill" id="mainNav">
  <div class="nav-pill-inner">
    <a href="{{ route('home') }}" class="pill-brand" aria-label="Joseph ALAYE — Accueil">
      <span class="pill-badge"><img src="{{ asset('images/favicon.png') }}" alt="" class="pill-img"></span>
      <span class="pill-brand-copy">
        <strong>Joseph.</strong>
        <small data-fr="Full-Stack · IA" data-en="Full-Stack · AI">Full-Stack · IA</small>
      </span>
    </a>

    <div class="pill-links" id="navLinks">
      <div class="pill-indicator" id="pillIndicator"></div>
      <a href="{{ route('about') }}" class="pill-link {{ request()->routeIs('about') ? 'active' : '' }}" data-fr="Qui suis-je ?" data-en="About">Qui suis-je ?</a>
      <a href="{{ route('projects') }}" class="pill-link {{ request()->routeIs('projects') ? 'active' : '' }}" data-fr="Projets" data-en="Projects">Projets</a>
      <a href="{{ route('services') }}" class="pill-link {{ request()->routeIs('services') ? 'active' : '' }}" data-fr="Services" data-en="Services">Services</a>
      <a href="{{ route('timeline') }}" class="pill-link {{ request()->routeIs('timeline') ? 'active' : '' }}" data-fr="Parcours" data-en="Journey">Parcours</a>
      <a href="{{ route('contact') }}" class="pill-link {{ request()->routeIs('contact') ? 'active' : '' }}" data-fr="Contact" data-en="Contact">Contact</a>
      <a href="{{ route('blog') }}" class="pill-link {{ request()->routeIs('blog*') ? 'active' : '' }}" data-fr="Blog" data-en="Blog">Blog</a>
      <a class="pill-cv" href="{{ asset('CV_Joseph_ALAYE.pdf') }}" target="_blank" rel="noopener" data-fr="Mon CV" data-en="My résumé" aria-label="Télécharger mon CV">
        <i class="bi bi-download"></i> <span>Mon CV</span>
      </a>
    </div>

    <button class="pill-language" id="languageToggle" type="button" aria-label="Switch to English" aria-pressed="false">
      <span class="pill-language-current">FR</span>
      <span aria-hidden="true">/</span>
      <span class="pill-language-other">EN</span>
    </button>

    <button class="pill-menu-btn" id="menuBtn" type="button" aria-label="Ouvrir le menu" aria-controls="navLinks" aria-expanded="false">
      <i class="bi bi-list" aria-hidden="true"></i>
    </button>
  </div>
</nav>
