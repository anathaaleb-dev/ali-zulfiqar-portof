import { Volume2, VolumeX } from "lucide-react";
import useLanguage from "../hooks/useLanguage";

export default function SoundToggle({ enabled, onToggle }) {
  const { t } = useLanguage();
  const label = enabled ? t("ui.soundOn") : t("ui.soundOff");
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/80 transition hover:border-gold/40 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}
