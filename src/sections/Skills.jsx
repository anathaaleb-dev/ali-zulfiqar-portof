import useLanguage from "../hooks/useLanguage";
import SkillCard from "../components/SkillCard";
import { skills } from "../data/skills";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-16 px-5 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-sage">
          {t("nav.skills")}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
          {t("skills.title")}
        </h2>
        <p className="mt-4 max-w-xl text-cream/70">{t("skills.subtitle")}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
