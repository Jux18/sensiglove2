import { Languages } from "lucide-react";
import { Lang, t } from "@/lib/translations";

interface AccessibilityToolbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  // legacy props kept to avoid breaking parent — unused
  darkMode?: boolean;
  onDarkModeChange?: (dark: boolean) => void;
  fontSize?: number;
  onFontSizeChange?: (size: number) => void;
}

const AccessibilityToolbar = ({ lang, onLangChange }: AccessibilityToolbarProps) => {
  return (
    <button
      onClick={() => onLangChange(lang === "de" ? "en" : "de")}
      className="group inline-flex items-center gap-2 px-3 py-2 rounded-full glass glass-hover text-foreground/80 hover:text-foreground text-xs font-semibold uppercase tracking-widest"
      title={t("langSwitch", lang)}
      aria-label={t("langSwitch", lang)}
    >
      <Languages size={14} className="text-primary-glow" />
      <span>{lang.toUpperCase()}</span>
    </button>
  );
};

export default AccessibilityToolbar;
