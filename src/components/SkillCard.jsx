import useLanguage from "../hooks/useLanguage";

export default function SkillCard({ skill }) {
  const { t } = useLanguage();
  const Icon = skill.icon;

  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-deep text-sage transition-colors duration-300 group-hover:text-gold">
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="text-xs uppercase tracking-widest text-cream/50">
          {t(`skills.categories.${skill.category}`)}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-cream">{skill.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cream/70">
        {t(`skills.items.${skill.id}`)}
      </p>
    </article>
  );
}
