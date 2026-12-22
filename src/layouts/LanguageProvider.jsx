import { useEffect, useState } from "react";
import { LanguageContext } from "../hooks/LanguageContext";
import { translations } from "../data/translations";

const STORAGE_KEY = "lang";

function detectLanguage() {
  // 1. Pilihan manual yang tersimpan
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // localStorage bisa diblokir, abaikan saja
  }

  // 2. Bahasa browser
  const browserLangs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const lang of browserLangs) {
    const code = (lang || "").toLowerCase();
    if (code.startsWith("id")) return "id";
    if (code.startsWith("en")) return "en";
  }

  // 3. Fallback
  return "en";
}

function getText(lang, path) {
  const value = path
    .split(".")
    .reduce((obj, key) => (obj ? obj[key] : undefined), translations[lang]);
  return value ?? path;
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLanguage = (newLang) => {
    setLang(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {
      // abaikan jika tidak bisa menyimpan
    }
  };

  const t = (path) => getText(lang, path);

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
