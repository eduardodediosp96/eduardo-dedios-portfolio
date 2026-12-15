import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import es from './locales/es.json';
import pt from './locales/pt.json';
import fr from './locales/fr.json';
import de from './locales/de.json';

import { languages, visitor } from './visitor';

// Earlier versions saved automatic defaults as if they were manual choices.
const key = 'portfolio-language-choice';
let initial = visitor.language;
try {
  const saved = localStorage.getItem(key);
  if (saved && Object.keys(languages).includes(saved)) initial = saved;
} catch {
  /* Storage is optional. */
}

export function chooseLanguage(value: string) {
  const automatic = value === 'auto';
  try {
    if (automatic) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* Keep the selection in memory. */
  }
  void i18n.changeLanguage(automatic ? visitor.language : value);
}
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});
void i18n.use(initReactI18next).init({
  lng: initial,
  fallbackLng: 'en',
  resources: {
    en: { translation: en },
    es: { translation: es },
    pt: { translation: pt },
    fr: { translation: fr },
    de: { translation: de },
  },
  interpolation: { escapeValue: false },
});
