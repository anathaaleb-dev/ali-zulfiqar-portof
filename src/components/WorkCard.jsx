import { ExternalLink } from "lucide-react";
import useLanguage from "../hooks/useLanguage";
import { categories } from "../data/works";

// Ambil teks sesuai bahasa. Jika berupa teks biasa, pakai apa adanya.
function pick(value, lang) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.id ?? value.en ?? "";
}

export default function WorkCard({ work }) {
  const { t, lang } = useLanguage();
  const category =
    categories.find((c) => c.id === work.category) ?? categories[0];
  const Icon = category.icon;
  const title = pick(work.title, lang);
  const description = pick(work.description, lang);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-gold/40">
      <div className="aspect-[16/10] overflow-hidden bg-deep">
        {work.thumbnail ? (
          <img
            src={work.thumbnail}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sage/60">
            <Icon size={40} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-deep/60 px-3 py-1 text-cream/80">
            <Icon size={12} className="text-gold" aria-hidden="true" />
            {t(category.labelKey)}
          </span>
          {work.year && <span className="text-cream/50">{work.year}</span>}
        </div>

        <h3 className="mt-4 text-lg font-semibold text-cream">{title}</h3>
        {description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/70">
            {description}
          </p>
        )}

        {work.url && (
          <a
            href={work.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-gold transition hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {t("works.visit")}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
