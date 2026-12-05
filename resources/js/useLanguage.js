import { useSyncExternalStore } from 'react';

const LANGUAGE_CHANGE_EVENT = 'site-language-change';

export function getSiteLanguage() {
  try {
    return localStorage.getItem('site-language') === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

export function setSiteLanguage(language) {
  const nextLanguage = language === 'en' ? 'en' : 'fr';

  try {
    localStorage.setItem('site-language', nextLanguage);
  } catch {
    // Keep the current page language usable when storage is disabled.
  }

  document.documentElement.lang = nextLanguage;
  window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
}

function subscribe(callback) {
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export default function useLanguage() {
  return useSyncExternalStore(subscribe, getSiteLanguage, () => 'fr');
}
