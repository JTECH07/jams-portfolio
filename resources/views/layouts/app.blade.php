<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="@yield('meta_description', 'Portfolio de Joseph ALAYE, développeur web et mobile. Projets concrets, compétences full-stack et collaboration pour missions freelance, stages et recrutements.')" />
  <title>@yield('meta_title', 'Joseph ALAYE | Portfolio')</title>

  {{-- Open Graph --}}
  <meta property="og:title" content="@yield('og_title', 'Joseph ALAYE | Développeur Web & Mobile')" />
  <meta property="og:description" content="@yield('og_description', 'Développeur web et mobile basé à Porto-Novo, Bénin. Laravel, Flutter, Python, IA.')" />
  <meta property="og:image" content="@yield('og_image', asset('images/og-image.jpg'))" />
  <meta property="og:type" content="@yield('og_type', 'website')" />
  @hasSection('og_published')<meta property="article:published_time" content="@yield('og_published')" />@endif
  <meta property="og:url" content="{{ url()->current() }}" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:site_name" content="Joseph ALAYE Portfolio" />

  {{-- Twitter Card --}}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="@yield('og_title', 'Joseph ALAYE | Développeur Web & Mobile')" />
  <meta name="twitter:description" content="@yield('og_description', 'Développeur web et mobile basé à Porto-Novo, Bénin.')" />
  <meta name="twitter:image" content="@yield('og_image', asset('images/og-image.jpg'))" />
  <meta name="twitter:image:alt" content="@yield('og_title', 'Joseph ALAYE | Développeur Web & Mobile')" />

  {{-- Canonical --}}
  <link rel="canonical" href="{{ url()->current() }}" />
  <link rel="alternate" type="application/rss+xml" title="Blog de Joseph ALAYE" href="{{ route('feed') }}" />

  <link rel="icon" type="image/png" sizes="32x32 " href="{{ asset('images/favicon.png') }}" />
  <link rel="icon" type="image/png" sizes="64x64" href="{{ asset('images/favicon.png') }}" />
  <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('images/favicon.png') }}" />
  <link rel="manifest" href="{{ asset('manifest.json') }}" />
  <meta name="theme-color" content="#0F172A" />
  <meta name="csrf-token" content="{{ csrf_token() }}">
  @viteReactRefresh
  @vite(['resources/js/app.jsx'])
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
  @stack('styles')
<!-- WOW animations (left‑to‑right / fade‑in) -->
<style>
  .wow {
    opacity: 0;
    transform: translateX(-20px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
  }
  .wow.visible {
    opacity: 1;
    transform: translateX(0);
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .wow-up {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
  }
  .wow-up.visible {
    opacity: 1;
    transform: translateY(0);
  }
</style>
</head>
<body class="intro-lock">
  <a href="#main-content" class="skip-to-content">Aller au contenu principal</a>
  <!-- Binary Rain Intro Overlay -->
  <div id="siteIntroOverlay" aria-hidden="false">
    <div class="intro-binary skip-link" aria-hidden="true" id="introBinary"></div>
    <div class="intro-core">
      <h1 class="intro-name">JOSEPH ALAYE</h1>
      <p class="intro-subtitle">UNIVERS DIGITAL</p>
    </div>
    
  </div>

  @include('partials.navbar')

  <main id="main-content" style="padding-top: 80px;">
    @yield('content')
  </main>

  @include('partials.footer')

  <a
    class="floating-whatsapp"
    id="floatingWhatsApp"
    href="https://wa.me/22969423587"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Discuter avec moi sur WhatsApp"
    data-fr="Discutons !"
    data-en="Chat on WhatsApp"
  >
    <span class="floating-whatsapp-icon"><i class="bi bi-whatsapp" aria-hidden="true"></i></span>
    <span class="floating-whatsapp-label">Discutons sur WhatsApp</span>
  </a>

  <button class="theme-toggle" id="themeToggle" aria-label="Changer de thème">
    <i class="bi bi-moon-stars-fill" id="themeIcon"></i>
  </button>

  @stack('scripts')
<script>
  // Initialize WOW animations on scroll
  document.addEventListener('DOMContentLoaded', () => {
    const els = document.querySelectorAll('.wow');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach(el => observer.observe(el));
  });
</script>
</body>
</html>
