import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import SoundToggle from "./SoundToggle"; // BARU
import useLanguage from "../hooks/useLanguage";
import useActiveSection from "../hooks/useActiveSection";
import useClickSound from "../hooks/useClickSound"; // BARU
import { navItems, siteName } from "../data/navigation";

const sectionIds = navItems.map((item) => item.id);

export default function Navbar() {
  const { t } = useLanguage();
  const active = useActiveSection(sectionIds);
  const { enabled, play, toggle } = useClickSound(); // BARU

  return (
    <>
      {/* Bar atas: tampil di semua ukuran layar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a
            href="#about"
            onClick={play} // BARU
            className="flex items-center gap-3"
            aria-label={siteName}
          >
            <Logo className="h-9 w-9" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-cream/80">
              {siteName}
            </span>
          </a>

          <div className="flex items-center gap-6">
            {/* Menu: hanya tampil di desktop */}
            <nav
              aria-label="Main"
              className="hidden items-center gap-8 lg:flex"
            >
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={play} // BARU
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-1 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                      isActive ? "text-cream" : "text-cream/60 hover:text-cream"
                    }`}
                  >
                    {t(item.labelKey)}
                    <span
                      className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <SoundToggle enabled={enabled} onToggle={toggle} /> {/* BARU */}
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>

      {/* Bar bawah: hanya tampil di tablet dan ponsel */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/90 backdrop-blur lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const isActive = active === item.id;
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={play} // BARU
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex min-w-14 flex-col items-center gap-1 px-3 py-2 text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                    isActive ? "text-gold" : "text-cream/60"
                  }`}
                >
                  <span
                    className={`absolute -top-2 h-0.5 w-6 rounded-full bg-gold transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <Icon size={22} aria-hidden="true" />
                  <span>{t(item.labelKey)}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
