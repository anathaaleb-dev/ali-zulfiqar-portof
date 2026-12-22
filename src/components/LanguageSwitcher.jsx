import { Languages } from "lucide-react";
import useLanguage from "../hooks/useLanguage";

export default function LanguageSwitcher() {
  const { lang, setLanguage, t } = useLanguage();

  const next = lang === "id" ? "en" : "id";

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      aria-label={t("ui.language")}
      title={t("ui.language")}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-widest text-cream/80 transition hover:border-gold/40 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <Languages size={16} aria-hidden="true" />
      <span className={lang === "id" ? "text-gold" : ""}>ID</span>
      <span className="text-cream/30">/</span>
      <span className={lang === "en" ? "text-gold" : ""}>EN</span>
    </button>
  );
}
