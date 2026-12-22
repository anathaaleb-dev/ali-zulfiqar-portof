import { MapPin } from "lucide-react";
import useLanguage from "../hooks/useLanguage";
import Logo from "../components/Logo";
import { profile, profilePhoto } from "../data/profile";

export default function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative scroll-mt-16 overflow-hidden px-5 py-16 lg:py-24"
    >
      {/* Cahaya hijau lembut di bagian atas */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(16,43,37,0.9),transparent_70%)]" />

      <div className="relative mx-auto grid max-w-6xl animate-fade-up items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Kolom teks */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sage">
            {t("nav.about")}
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-cream sm:text-6xl lg:text-7xl">
            {profile.firstName}{" "}
            <span className="text-gold">{profile.lastName}</span>
          </h1>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-cream/80">
            <MapPin size={14} className="text-sage" aria-hidden="true" />
            {t("about.origin")}
          </span>

          <div className="mt-10 max-w-xl space-y-5 text-base leading-relaxed text-cream/70 sm:text-lg">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
          </div>

          <blockquote className="mt-10 max-w-xl border-l-2 border-gold/60 pl-5 text-lg italic text-cream sm:text-xl">
            {t("about.quote")}
          </blockquote>

          <div className="mt-12">
            <h2 className="text-xs uppercase tracking-[0.3em] text-cream/50">
              {t("about.hobbiesTitle")}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.hobbies.map((hobby) => {
                const Icon = hobby.icon;
                return (
                  <li
                    key={hobby.id}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-deep/60 px-3 py-1.5 text-[13px] text-cream/90"
                  >
                    <Icon size={14} className="text-gold" aria-hidden="true" />
                    {t(`hobbies.${hobby.id}`)}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Kolom foto: di atas pada ponsel, di kanan pada desktop */}
        <div className="order-first flex justify-center lg:order-none">
          <div className="group relative transition duration-500 ease-out motion-safe:hover:scale-105 motion-safe:active:scale-95">
            {/* Cahaya di belakang foto: makin terang saat disentuh */}
            <div
              className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(124,155,135,0.3),transparent_70%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />

            {/* Cincin hijau-emas */}
            <div className="relative h-56 w-56 rounded-full bg-gradient-to-br from-sage to-gold/70 p-1 shadow-none transition-shadow duration-500 group-hover:shadow-[0_0_45px_rgba(199,185,145,0.35)] sm:h-72 sm:w-72 lg:h-80 lg:w-80 xl:h-[26rem] xl:w-[26rem]">
              <div className="h-full w-full overflow-hidden rounded-full border-4 border-ink bg-deep">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt={t("profile.photoAlt")}
                    width="640"
                    height="640"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition duration-700 ease-out motion-safe:group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-cream/60">
                    <Logo className="h-16 w-16 transition duration-700 motion-safe:group-hover:scale-110" />
                    <span className="px-6 text-xs">
                      {t("profile.placeholder")}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
