import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";
import ge from "./locales/ge/translation.json";

i18n
  .use(Backend) // loads translations from the /public/locales folder
  .use(LanguageDetector) // detects the user's language
  .use(initReactI18next) // passes the i18n instance to react-i18next
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ge: { translation: ge },
    },
    fallbackLng: "en", // language to use if detected language is not available
    debug: true, // enables useful console logging during development
    interpolation: {
      escapeValue: false, // React already protects against XSS
    },
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json", // path to the translation files
    },
  });

export default i18n;
