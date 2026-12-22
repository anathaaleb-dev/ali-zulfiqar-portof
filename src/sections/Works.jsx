import { useState } from "react";
import { FolderOpen } from "lucide-react";
import useLanguage from "../hooks/useLanguage";
import WorkCard from "../components/WorkCard";
import { works, categories } from "../data/works";

export default function Works() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: t("works.all") },
    ...categories.map((c) => ({ id: c.id, label: t(c.labelKey) })),
  ];

  const visible =
    filter === "all" ? works : works.filter((w) => w.category === filter);

  return (
    <section id="works" className="scroll-mt-16 px-5 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-sage">
          {t("nav.works")}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
          {t("works.title")}
        </h2>
        <p className="mt-4 max-w-xl text-cream/70">{t("works.subtitle")}</p>

        {/* Tombol filter kategori */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label={t("works.title")}
        >
          {filters.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isActive
                    ? "border-cream bg-cream text-ink"
                    : "border-white/10 text-cream/70 hover:border-gold/40 hover:text-cream"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Daftar karya atau empty state */}
        {visible.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
            <FolderOpen size={36} className="text-sage/70" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold text-cream">
              {t("works.emptyTitle")}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-cream/60">
              {t("works.emptyDesc")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
