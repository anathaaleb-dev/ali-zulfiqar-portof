import Logo from "./Logo";
import useLanguage from "../hooks/useLanguage";
import { navItems, siteName } from "../data/navigation";
import { contacts } from "../data/contacts";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  // Hanya tampilkan media sosial yang tautannya sudah diisi
  const socials = contacts.filter((contact) => contact.url);

  return (
    <footer className="border-t border-white/10 px-5 pb-28 pt-12 lg:pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Logo, nama, dan kalimat pribadi */}
          <div className="max-w-xs">
            <a
              href="#about"
              className="inline-flex items-center gap-3"
              aria-label={siteName}
            >
              <Logo className="h-9 w-9" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-cream/80">
                {siteName}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Navigasi singkat */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-cream/60 transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Ikon media sosial */}
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {socials.map((contact) => {
                const Icon = contact.icon;
                const isMail = contact.url.startsWith("mailto:");
                return (
                  <li key={contact.id}>
                    <a
                      href={contact.url}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      aria-label={contact.name}
                      title={contact.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/70 transition hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Copyright dengan tahun otomatis */}
        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-cream/40">
          © {year} {siteName}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
