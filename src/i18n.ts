import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import deTranslation from './locales/de/translation.json';
import enTranslation from './locales/en/translation.json';

function syncDocumentMetadata(lng: string) {
  if (typeof document === 'undefined') return;
  const resolved = lng.toLowerCase().startsWith('en') ? 'en' : 'de';
  document.documentElement.lang = resolved;
  document.title =
    resolved === 'en'
      ? 'RYZONE Hub | Dev, Tech, Prints, Design, Audio & Gaming'
      : 'RYZONE Hub | Dev, Tech, Prints, Design, Audio & Gaming';
}

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    returnEmptyString: false,
    supportedLngs: ['de', 'en'],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    fallbackLng: 'de',
    defaultNS: 'translation',
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
    resources: {
      de: { translation: deTranslation },
      en: { translation: enTranslation },
    },
  });

syncDocumentMetadata(i18next.resolvedLanguage || i18next.language || 'de');
i18next.on('languageChanged', syncDocumentMetadata);

export default i18next;
