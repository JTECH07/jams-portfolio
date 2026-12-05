import React from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getSiteLanguage, setSiteLanguage } from './useLanguage';
import { translatePage } from './pageTranslations';
import '../css/app.css';

/* ─── Lenis Smooth Scroll ─── */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ─── Mount React ─── */
const rootEl = document.getElementById('react-root');
if (rootEl) {
  import('./App').then(({ default: App }) => {
    createRoot(rootEl).render(<App />);
  });
}

/* ─── Page Projets : carrousel + étude de cas ─── */
const projectsRoot = document.getElementById('projects-showcase-root');
if (projectsRoot) {
  import('./components/sections/ProjectsShowcase').then(({ default: ProjectsShowcase }) => {
    createRoot(projectsRoot).render(<ProjectsShowcase />);
    const projectTranslationsObserver = new MutationObserver(() => translatePage(getSiteLanguage()));
    projectTranslationsObserver.observe(projectsRoot, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
}

/* ─── Page Parcours : ruban de certifications 3D ─── */
const certRoot = document.getElementById('cert-ribbon-root');
if (certRoot) {
  let certItems = [];
  try {
    certItems = JSON.parse(document.getElementById('cert-ribbon-data')?.textContent || '[]');
  } catch (error) {
    certItems = [];
  }
  if (certItems.length) {
    import('./components/sections/DepthRibbon').then(({ default: DepthRibbon }) => {
      createRoot(certRoot).render(<DepthRibbon items={certItems} />);
      const certificationTranslationsObserver = new MutationObserver(() => translatePage(getSiteLanguage()));
      certificationTranslationsObserver.observe(certRoot, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    });
  }
}

/* ─── Intro Overlay (Binary Rain) – de l’arrivée au site uniquement ─── */
const INTRO_DURATION_MS = 1400;
const introOverlay = document.getElementById('siteIntroOverlay');
const introBinary = document.getElementById('introBinary');

const hideIntro = () => {
  if (introOverlay) {
    introOverlay.classList.add('hide');
  }
  document.body.classList.remove('intro-lock');
};

window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    hideIntro();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    hideIntro();
  }
});

const markIntroSeen = () => {
  try {
    sessionStorage.setItem('siteIntroSeen', '1');
    localStorage.setItem('siteIntroSeen', '1');
  } catch (error) {
    // In private or restricted contexts, the intro still remains a single-page first-visit experience.
  }
};

let hasSeenIntro = false;
try {
  hasSeenIntro = sessionStorage.getItem('siteIntroSeen') === '1' || localStorage.getItem('siteIntroSeen') === '1';
} catch (error) {
  hasSeenIntro = false;
}

if (!hasSeenIntro && introOverlay && introBinary) {
  markIntroSeen();

  const COL_COUNT = 8;
  const chars = '01';
  for (let i = 0; i < COL_COUNT; i++) {
    const col = document.createElement('span');
    col.className = 'col';
    let text = '';
    const rows = 10 + Math.floor(Math.random() * 5);
    for (let r = 0; r < rows; r++) {
      text += chars[Math.floor(Math.random() * chars.length)];
    }
    col.textContent = text;
    col.style.animationDuration = (3 + Math.random() * 2) + 's';
    col.style.animationDelay = (-Math.random() * 4) + 's';
    introBinary.appendChild(col);
  }

  setTimeout(() => {
    hideIntro();
  }, INTRO_DURATION_MS);

  introOverlay.addEventListener('click', hideIntro);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === ' ') {
      hideIntro();
    }
  });
} else {
  hideIntro();
}

/* ─── Pill Nav: scroll + sliding indicator ─── */
const nav = document.getElementById('mainNav');
const pillLinks = document.getElementById('navLinks');
const pillIndicator = document.getElementById('pillIndicator');

if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function moveIndicator(el) {
  if (!pillIndicator || !el) return;
  const parent = el.parentElement;
  const pRect = parent.getBoundingClientRect();
  const eRect = el.getBoundingClientRect();
  pillIndicator.style.left = (eRect.left - pRect.left) + 'px';
  pillIndicator.style.width = eRect.width + 'px';
}

if (pillLinks && pillIndicator) {
  const activeLink = pillLinks.querySelector('.pill-link.active');
  if (activeLink) {
    requestAnimationFrame(() => moveIndicator(activeLink));
  } else {
    const first = pillLinks.querySelector('.pill-link');
    if (first) requestAnimationFrame(() => moveIndicator(first));
  }
  pillLinks.querySelectorAll('.pill-link').forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicator(link));
    link.addEventListener('focus', () => moveIndicator(link));
  });
  pillLinks.addEventListener('mouseleave', () => {
    const current = pillLinks.querySelector('.pill-link.active') || pillLinks.querySelector('.pill-link');
    if (current) moveIndicator(current);
  });
  window.addEventListener('resize', () => {
    const current = pillLinks.querySelector('.pill-link.active') || pillLinks.querySelector('.pill-link');
    if (current) moveIndicator(current);
  });
}

const languageToggle = document.getElementById('languageToggle');
const setLanguageLabels = (language) => {
  document.querySelectorAll('[data-fr][data-en]').forEach((element) => {
    const text = element.dataset[language === 'en' ? 'en' : 'fr'];
    if (element.classList.contains('pill-cv')) {
      const label = element.querySelector('span');
      if (label) label.textContent = text;
      else element.textContent = text;
      element.setAttribute('aria-label', language === 'en' ? 'Download my résumé' : 'Télécharger mon CV');
    } else if (element.classList.contains('floating-whatsapp')) {
      const label = element.querySelector('.floating-whatsapp-label');
      if (label) label.textContent = text;
      element.setAttribute('aria-label', language === 'en' ? 'Chat with me on WhatsApp' : 'Discuter avec moi sur WhatsApp');
    } else {
      element.textContent = text;
    }
  });

  if (languageToggle) {
    languageToggle.querySelector('.pill-language-current').textContent = language.toUpperCase();
    languageToggle.querySelector('.pill-language-other').textContent = language === 'en' ? 'FR' : 'EN';
    languageToggle.setAttribute('aria-pressed', String(language === 'en'));
    languageToggle.setAttribute('aria-label', language === 'en' ? 'Switch to French' : 'Switch to English');
  }

  const menuButton = document.getElementById('menuBtn');
  if (menuButton) {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-label', language === 'en'
      ? (isOpen ? 'Close menu' : 'Open menu')
      : (isOpen ? 'Fermer le menu' : 'Ouvrir le menu'));
  }

  document.getElementById('themeToggle')?.setAttribute(
    'aria-label',
    language === 'en' ? 'Toggle theme' : 'Changer de thème',
  );
};

const currentLanguage = getSiteLanguage();
document.documentElement.lang = currentLanguage;
setLanguageLabels(currentLanguage);
translatePage(currentLanguage);
languageToggle?.addEventListener('click', () => {
  const nextLanguage = getSiteLanguage() === 'fr' ? 'en' : 'fr';
  setSiteLanguage(nextLanguage);
  setLanguageLabels(nextLanguage);
  translatePage(nextLanguage);
});

/* ─── Mobile menu ─── */
const menuBtn = document.getElementById('menuBtn');
const navLinksEl = document.getElementById('navLinks');
if (menuBtn && navLinksEl) {
  const closeMenu = () => {
    navLinksEl.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', getSiteLanguage() === 'en' ? 'Open menu' : 'Ouvrir le menu');
    const icon = menuBtn.querySelector('i');
    if (icon) icon.className = 'bi bi-list';
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen
      ? (getSiteLanguage() === 'en' ? 'Close menu' : 'Fermer le menu')
      : (getSiteLanguage() === 'en' ? 'Open menu' : 'Ouvrir le menu'));
    const icon = menuBtn.querySelector('i');
    if (icon) icon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
  });
  navLinksEl.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => {
    if (nav && !nav.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) closeMenu();
  });
}

/* ─── WhatsApp shortcut: reveal after meaningful page progress ─── */
const floatingWhatsApp = document.getElementById('floatingWhatsApp');
if (floatingWhatsApp) {
  const revealWhatsApp = () => {
    const scrollableHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    if (scrollProgress >= 0.3) {
      floatingWhatsApp.classList.add('is-visible');
      window.removeEventListener('scroll', revealWhatsApp);
      window.removeEventListener('resize', revealWhatsApp);
    }
  };

  window.addEventListener('scroll', revealWhatsApp, { passive: true });
  window.addEventListener('resize', revealWhatsApp, { passive: true });
  requestAnimationFrame(() => requestAnimationFrame(revealWhatsApp));
}

/* ─── Mouse trailer ─── */
const trailer = document.createElement('div');
trailer.className = 'mouse-trailer';
document.body.appendChild(trailer);
let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;
window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });
function animateTrailer() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  trailer.style.transform = `translate(${trailX - 8}px, ${trailY - 8}px)`;
  requestAnimationFrame(animateTrailer);
}
animateTrailer();

/* ─── Toast ─── */
window.showToast = function(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.className = 'site-toast ' + type;
  toast.innerHTML = '<i class="bi bi-' + (type === 'success' ? 'check-circle-fill' : 'exclamation-circle-fill') + '"></i> ' + msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 4000);
};
document.querySelectorAll('[data-toast]').forEach(el => {
  el.addEventListener('click', () => window.showToast(el.dataset.toast));
});

/* ─── Theme Toggle ─── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
if (themeToggle && themeIcon) {
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (error) {
    // Theme switching remains available even when browser storage is disabled.
  }
  if (saved === 'light') {
    document.body.classList.add('light');
    themeIcon.className = 'bi bi-sun-fill';
  }
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeIcon.className = isLight ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    } catch (error) {
      // The selected theme remains applied for the current page.
    }
  });
}

/* ─── Lazy Loading ─── */
document.querySelectorAll('img:not([loading])').forEach(img => {
  if (!img.closest('.hero-bg-slider')) img.setAttribute('loading', 'lazy');
});

/* ─── Reveal on scroll ─── */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('on'));
  }
}
