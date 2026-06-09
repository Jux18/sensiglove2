import RevealSection from "@/components/RevealSection";
import TiltCard from "@/components/fx/TiltCard";
import { Lang, t } from "@/lib/translations";
import teamMoritz from "@/assets/team-moritz.jpg";
import teamLucas from "@/assets/team-lucas.jpg";
import teamJulian from "@/assets/team-julian.jpg";
import teamMathis from "@/assets/team-mathis.jpg";

interface TeamSectionProps {
  lang: Lang;
}

const team = [
  { name: "Moritz Klösters", roleKey: "teamRole1", img: teamMoritz, altKey: "teamAlt1", funDe: "Visionär & Tüftler", funEn: "Visionary & tinkerer" },
  { name: "Lucas Schall", roleKey: "teamRole2", img: teamLucas, altKey: "teamAlt2", funDe: "Macht's möglich", funEn: "Makes it happen" },
  { name: "Julian Seyboldt", roleKey: "teamRole3", img: teamJulian, altKey: "teamAlt3", funDe: "Design & Detail", funEn: "Design & detail" },
  { name: "Mathis Biesinger", roleKey: "teamRole4", img: teamMathis, altKey: "teamAlt4", funDe: "Strategy & Soul", funEn: "Strategy & soul" },
];

const TeamSection = ({ lang }: TeamSectionProps) => {
  const T = (key: string) => t(key, lang);

  return (
    <section id="team" className="py-24 relative">
      <RevealSection className="container max-w-6xl">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <div className="text-xs font-bold text-primary-glow uppercase tracking-[0.3em] mb-3">
              {lang === "de" ? "Die Köpfe" : "The minds"}
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              {T("teamHeading")}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <TiltCard
              key={member.name}
              max={12}
              className="group relative rounded-[2rem] glass glass-hover p-6 overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* gradient ring spinner on hover */}
              <div className="absolute -inset-px rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                   style={{
                     background: "conic-gradient(from 0deg, hsl(244 76% 59%), transparent 40%, hsl(244 90% 70%) 70%, transparent)",
                     animation: "spin-slow 6s linear infinite",
                     WebkitMask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
                     WebkitMaskComposite: "xor",
                     padding: "1px",
                   }} />

              <div className="relative">
                {/* Round avatar */}
                <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40 mb-5">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-primary-glow blur-2xl opacity-40 group-hover:opacity-90 transition-opacity duration-700 animate-pulse-glow" />
                  <div className="absolute -inset-2 rounded-full border border-primary/30 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute -inset-4 rounded-full border border-primary/15 group-hover:scale-125 group-hover:rotate-45 transition-all duration-1000" />
                  <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-primary-glow/60 transition-all duration-500">
                    <img
                      src={member.img}
                      alt={T(member.altKey)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] grayscale group-hover:grayscale-0"
                    />
                  </div>
                  {/* Floating dot */}
                  <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-primary-glow border-2 border-background animate-pulse shadow-[0_0_12px_hsl(244_90%_70%)]" />
                </div>

                <p className="font-display font-bold text-foreground text-base text-center">{member.name}</p>
                <p className="text-xs text-primary-glow mt-1 uppercase tracking-wider text-center">{T(member.roleKey)}</p>

                {/* Reveal-on-hover tag */}
                <div className="overflow-hidden mt-3">
                  <p className="text-[11px] text-muted-foreground text-center italic translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    "{lang === "de" ? member.funDe : member.funEn}"
                  </p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </RevealSection>
    </section>
  );
};

export default TeamSection;
