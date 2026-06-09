import { Hand, Radar, Activity } from "lucide-react";
import RevealSection from "@/components/RevealSection";
import TiltCard from "@/components/fx/TiltCard";
import { Lang, t } from "@/lib/translations";


interface HowItWorksProps {
  lang: Lang;
  inline?: boolean;
}

const steps = [
  { icon: Hand, titleKey: "howStep1Title", descKey: "howStep1Desc" },
  { icon: Radar, titleKey: "howStep2Title", descKey: "howStep2Desc" },
  { icon: Activity, titleKey: "howStep3Title", descKey: "howStep3Desc" },
] as const;

const HowItWorks = ({ lang, inline }: HowItWorksProps) => {
  const T = (key: string) => t(key, lang);

  const cards = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <TiltCard
            key={step.titleKey}
            max={10}
            className="group relative rounded-[2rem] glass glass-hover p-7 overflow-hidden"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/40 transition-all duration-700 animate-drift" />
            <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-primary-glow/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-5 group-hover:rotate-[14deg] group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-500 relative">
                <Icon size={26} className="text-primary-glow relative z-10" aria-hidden="true" />
                <span className="absolute inset-0 rounded-2xl border border-primary-glow/40 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700" />
              </div>
              <div className="text-[10px] font-bold text-primary-glow uppercase tracking-[0.2em] mb-2 inline-flex items-center gap-2">
                <span className="w-6 h-px bg-primary-glow/60" />
                {lang === "de" ? `Schritt 0${i + 1}` : `Step 0${i + 1}`}
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient-primary transition-colors">{T(step.titleKey)}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{T(step.descKey)}</p>
              <div className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary-glow opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                <span className="w-1 h-1 rounded-full bg-primary-glow animate-ping" />
                {lang === "de" ? "Aktiv" : "Active"}
              </div>
            </div>
          </TiltCard>
        );
      })}

    </div>
  );

  if (inline) return cards;

  return (
    <section className="py-24">
      <RevealSection className="container max-w-6xl">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-10">
          {T("howHeading")}
        </h2>
        {cards}
      </RevealSection>
    </section>
  );
};

export default HowItWorks;
