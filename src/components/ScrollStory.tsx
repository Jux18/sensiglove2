import { useEffect, useRef, useState } from "react";
import { Hand, Radar, Activity, Waves } from "lucide-react";
import { Lang, t } from "@/lib/translations";

interface Props {
  lang: Lang;
}

const ScrollStory = ({ lang }: Props) => {
  const T = (k: string) => t(k, lang);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0..1 within section
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when top of section enters bottom of viewport, 1 when bottom exits top
      const total = rect.height - vh;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      setStep(p < 0.34 ? 0 : p < 0.67 ? 1 : 2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const steps = [
    {
      icon: Radar,
      tag: lang === "de" ? "01 · Sensorik" : "01 · Sensing",
      title: T("howStep1Title"),
      desc: T("howStep1Desc"),
    },
    {
      icon: Waves,
      tag: lang === "de" ? "02 · Signal" : "02 · Signal",
      title: T("howStep2Title"),
      desc: T("howStep2Desc"),
    },
    {
      icon: Activity,
      tag: lang === "de" ? "03 · Haptik" : "03 · Haptics",
      title: T("howStep3Title"),
      desc: T("howStep3Desc"),
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative px-4 md:px-8"
      style={{ height: "260vh" }}
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="orb top-[-20%] right-[-10%] w-[50%] h-[60%] bg-primary/15 animate-drift" />
        <div className="container max-w-4xl">
          {/* stepped text */}
          <div className="relative">

            <div className="text-xs font-bold text-primary-glow uppercase tracking-[0.3em] mb-3">
              {lang === "de" ? "Funktionsprinzip" : "How It Works"}
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-10">
              {lang === "de" ? "Drei Schritte. Eine Empfindung." : "Three steps. One sensation."}
            </h2>
            <div className="space-y-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const isActive = i === step;
                return (
                  <div
                    key={i}
                    className={`relative rounded-2xl border p-5 transition-all duration-500 ${
                      isActive
                        ? "border-primary/60 bg-primary/10 translate-x-0 shadow-[0_0_40px_-10px_hsl(244_76%_59%/0.5)]"
                        : "border-border/40 bg-card/30 opacity-50 translate-x-2"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${isActive ? "bg-primary/30 border border-primary-glow/60 scale-110" : "bg-muted border border-border"}`}>
                        <Icon size={22} className={isActive ? "text-primary-glow" : "text-muted-foreground"} />
                      </div>
                      <div className="flex-1">
                        <div className={`text-[10px] uppercase tracking-[0.25em] font-bold mb-1 ${isActive ? "text-primary-glow" : "text-muted-foreground"}`}>
                          {s.tag}
                        </div>
                        <h3 className="font-display text-xl font-bold text-foreground mb-1">{s.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-1 h-12 bg-gradient-to-b from-primary to-primary-glow rounded-full shadow-[0_0_12px_hsl(244_90%_70%)]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollStory;
