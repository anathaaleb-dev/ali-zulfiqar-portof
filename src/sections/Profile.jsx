import useLanguage from "../hooks/useLanguage";
import Logo from "../components/Logo";
import { profile, profilePhoto } from "../data/profile";

export default function Profile() {
  const { t } = useLanguage();

  return (
    <section id="profile" className="scroll-mt-16 px-5 py-20 lg:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-sage">
          {t("nav.profile")}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
          {t("profile.title")}
        </h2>
        <p className="mt-4 max-w-md text-cream/70">{t("profile.subtitle")}</p>

        {/* Foto bulat dengan cincin hijau-emas */}
        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(124,155,135,0.25),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative h-64 w-64 rounded-full bg-gradient-to-br from-sage to-gold/70 p-1 sm:h-80 sm:w-80">
            <div className="h-full w-full overflow-hidden rounded-full border-4 border-ink bg-deep">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt={t("profile.photoAlt")}
                  width="640"
                  height="640"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-cream/60">
                  <Logo className="h-16 w-16" />
                  <span className="px-6 text-xs">
                    {t("profile.placeholder")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <span className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.3em] text-cream/80">
          {profile.firstName} {profile.lastName}
        </span>
      </div>
    </section>
  );
}
