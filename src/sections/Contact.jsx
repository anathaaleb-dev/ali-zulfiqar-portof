import { ArrowUpRight } from "lucide-react";
import useLanguage from "../hooks/useLanguage";
import { contacts } from "../data/contacts";

function ContactCard({ contact }) {
  const { t } = useLanguage();
  const Icon = contact.icon;
  const hasLink = Boolean(contact.url);
  const isMail = contact.url.startsWith("mailto:");

  const inner = (
    <>
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-deep text-sage transition-colors duration-300 ${
          hasLink ? "group-hover:text-gold" : ""
        }`}
      >
        <Icon size={22} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-cream">{contact.name}</span>
        <span className="block truncate text-sm text-cream/60">
          {hasLink ? contact.handle : t("contact.notFilled")}
        </span>
      </span>

      {hasLink && (
        <ArrowUpRight
          size={18}
          className="shrink-0 text-cream/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (!hasLink) {
    return (
      <div className="flex items-center gap-4 rounded-2xl border border-dashed border-white/10 p-5 opacity-50">
        {inner}
      </div>
    );
  }

  return (
    <a
      href={contact.url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      aria-label={
        contact.handle ? `${contact.name}: ${contact.handle}` : contact.name
      }
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {inner}
    </a>
  );
}

export default function Contact() {
  const { t } = useLanguage();

  // Gmail tampil sebagai kartu utama, sisanya sebagai kartu media sosial
  const email = contacts.find((c) => c.id === "gmail");
  const socials = contacts.filter((c) => c.id !== "gmail");

  return (
    <section id="contact" className="scroll-mt-16 px-5 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-sage">
          {t("nav.contact")}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
          {t("contact.title")}
        </h2>
        <p className="mt-4 max-w-xl text-cream/70">{t("contact.subtitle")}</p>

        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {email && (
            <li className="w-full">
              <ContactCard contact={email} />
            </li>
          )}

          {socials.map((contact) => (
            <li
              key={contact.id}
              className="w-full sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_2rem)/3)]"
            >
              <ContactCard contact={contact} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
