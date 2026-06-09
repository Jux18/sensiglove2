import { useEffect, useState } from "react";
import handAsset from "@/assets/sensiglove-hand.png.asset.json";

const STORAGE_KEY = "sg-intro-v1";

const CinematicIntro = () => {
  const [stage, setStage] = useState<"hidden" | "playing" | "exiting" | "done">(
    () => (sessionStorage.getItem(STORAGE_KEY) ? "done" : "playing")
  );

  useEffect(() => {
    if (stage !== "playing") return;
    document.documentElement.style.overflow = "hidden";
    const exit = setTimeout(() => setStage("exiting"), 2800);
    const done = setTimeout(() => {
      setStage("done");
      sessionStorage.setItem(STORAGE_KEY, "1");
      document.documentElement.style.overflow = "";
    }, 3700);
    const skip = (e: KeyboardEvent | MouseEvent) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape" && e.key !== "Enter" && e.key !== " ") return;
      setStage("exiting");
      setTimeout(() => {
        setStage("done");
        sessionStorage.setItem(STORAGE_KEY, "1");
        document.documentElement.style.overflow = "";
      }, 600);
    };
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(exit);
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
      document.documentElement.style.overflow = "";
    };
  }, [stage]);

  if (stage === "done") return null;

  const exiting = stage === "exiting";

  return (
    <div
      onClick={() => setStage("exiting")}
      className="fixed inset-0 z-[200] flex items-center justify-center cursor-pointer overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, hsl(244 76% 12%) 0%, hsl(240 60% 4%) 70%)",
        opacity: exiting ? 0 : 1,
        transition: "opacity 0.9s cubic-bezier(0.22,1,0.36,1)",
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      {/* radial sweep grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "repeating-conic-gradient(from 0deg at 50% 50%, hsl(244 76% 59% / 0.08) 0deg 6deg, transparent 6deg 12deg)",
          maskImage: "radial-gradient(circle, black 0%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 70%)",
          animation: "spin-slow 30s linear infinite",
        }}
      />

      {/* expanding rings */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute rounded-full border border-primary-glow/40"
          style={{
            width: 220,
            height: 220,
            animation: `intro-ring 2.4s cubic-bezier(0.22,1,0.36,1) ${i * 0.35}s infinite`,
          }}
        />
      ))}

      {/* central hand + wordmark */}
      <div className="relative flex flex-col items-center gap-8">
        <div
          className="relative"
          style={{
            animation: "intro-hand 2.6s cubic-bezier(0.22,1,0.36,1) forwards",
          }}
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{ background: "hsl(244 90% 70% / 0.55)" }}
          />
          <img
            src={handAsset.url}
            alt="SensiGlove"
            className="relative w-44 md:w-56 h-auto drop-shadow-[0_0_60px_hsl(244_90%_70%/0.6)]"
            draggable={false}
          />
        </div>

        <div className="overflow-hidden">
          <div
            className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground"
            style={{
              animation: "intro-word 0.9s cubic-bezier(0.22,1,0.36,1) 1.0s both",
            }}
          >
            Sensi<span className="text-gradient-primary">Glove</span>
          </div>
        </div>

        <div
          className="font-display text-sm md:text-base uppercase tracking-[0.4em] text-primary-glow/90"
          style={{ animation: "intro-tag 0.8s ease-out 1.7s both" }}
        >
          Next Level Awareness
        </div>
      </div>

      {/* skip hint */}
      <button
        className="absolute bottom-8 right-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary-glow transition-colors"
        style={{ animation: "intro-tag 0.8s ease-out 2.0s both" }}
        onClick={(e) => { e.stopPropagation(); setStage("exiting"); }}
      >
        Skip ›
      </button>

      <style>{`
        @keyframes intro-hand {
          0%   { opacity: 0; transform: scale(0.4) rotate(-20deg); filter: blur(20px); }
          55%  { opacity: 1; transform: scale(1.05) rotate(0deg);  filter: blur(0); }
          100% { opacity: 1; transform: scale(1) rotate(0deg);     filter: blur(0); }
        }
        @keyframes intro-word {
          0%   { opacity: 0; transform: translateY(120%); letter-spacing: 0.4em; }
          100% { opacity: 1; transform: translateY(0);    letter-spacing: -0.02em; }
        }
        @keyframes intro-tag {
          0%   { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes intro-ring {
          0%   { transform: scale(0.4); opacity: 0.9; }
          100% { transform: scale(3.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default CinematicIntro;
