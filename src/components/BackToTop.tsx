import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { Lang, t } from "@/lib/translations";

interface BackToTopProps {
  lang: Lang;
}

const BackToTop = ({ lang }: BackToTopProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("backToTop", lang)}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-[0_0_30px_hsl(244_76%_59%/0.6)] hover:shadow-[0_0_50px_hsl(244_76%_59%/0.9)] hover:scale-110 transition-all duration-300 animate-fade-up"
    >
      <ArrowUp size={20} />
    </button>
  );
};

export default BackToTop;
