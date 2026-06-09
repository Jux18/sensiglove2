import { useState } from "react";
import gloveComponents from "@/assets/sensiglove-components.png";
import { Lang } from "@/lib/translations";

interface Props {
  lang: Lang;
}

const hotspots = [
  {
    id: "sensor",
    x: 31,
    y: 40,
    de: { title: "Ultraschallsensoren", desc: "40 kHz, 0–400 cm Reichweite, 30° Erfassungskegel." },
    en: { title: "Ultrasonic sensors", desc: "40 kHz, 0–400 cm range, 30° detection cone." },
  },
  {
    id: "mcu",
    x: 44,
    y: 33,
    de: { title: "Mikrocontroller im Gehäuse", desc: "Der ESP32 verarbeitet die Distanzdaten in unter 5 ms." },
    en: { title: "Microcontroller inside", desc: "The ESP32 processes distance data in under 5 ms." },
  },
  {
    id: "motor",
    x: 47,
    y: 67,
    de: { title: "Vibrationsmotor", desc: "Proportionale PWM-Ansteuerung für präzises haptisches Feedback." },
    en: { title: "Vibration motor", desc: "Proportional PWM control for precise haptic feedback." },
  },
  {
    id: "battery",
    x: 57,
    y: 34,
    de: { title: "Akku im Gehäuse", desc: "LiPo-Akku, 8 Stunden Laufzeit, USB-C." },
    en: { title: "Battery inside", desc: "LiPo battery, 8-hour runtime, USB-C." },
  },
];

const GloveDiagram = ({ lang }: Props) => {
  const [active, setActive] = useState<string>("sensor");

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="relative w-full aspect-[916/1078]">
        <img
          src={gloveComponents}
          alt={lang === "de" ? "SensiGlove mit Sensorbox und Vibrationsmotoren" : "SensiGlove with sensor unit and vibration motors"}
          className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_40px_hsl(244_76%_15%/0.35)]"
        />

        {hotspots.map((hotspot, index) => {
          const isActive = active === hotspot.id;
          const title = (lang === "de" ? hotspot.de : hotspot.en).title;

          return (
            <button
              key={hotspot.id}
              type="button"
              aria-label={title}
              aria-pressed={isActive}
              onMouseEnter={() => setActive(hotspot.id)}
              onFocus={() => setActive(hotspot.id)}
              onClick={() => setActive(hotspot.id)}
              className={`absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-xs font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                isActive
                  ? "scale-110 border-white bg-primary text-white shadow-[0_0_24px_hsl(244_90%_70%)]"
                  : "border-primary-glow bg-background/85 text-primary-glow shadow-[0_0_14px_hsl(244_90%_70%/0.65)] hover:scale-110 hover:bg-primary hover:text-white"
              }`}
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 animate-ping rounded-full border border-primary-glow/70 opacity-50"
              />
              {index + 1}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {hotspots.map((hotspot, index) => (
          <button
            key={hotspot.id}
            type="button"
            onMouseEnter={() => setActive(hotspot.id)}
            onFocus={() => setActive(hotspot.id)}
            onClick={() => setActive(hotspot.id)}
            className={`rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all ${
              active === hotspot.id
                ? "border-primary-glow/60 bg-primary/30 text-primary-glow"
                : "border-border/40 bg-card/40 text-muted-foreground hover:text-foreground"
            }`}
          >
            {index + 1}. {(lang === "de" ? hotspot.de : hotspot.en).title}
          </button>
        ))}
      </div>

      {(() => {
        const hotspot = hotspots.find((item) => item.id === active) ?? hotspots[0];
        const text = lang === "de" ? hotspot.de : hotspot.en;

        return (
          <div key={active} className="mt-3 min-h-28 rounded-2xl glass p-4 animate-fade-up">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-primary-glow">
              {lang === "de" ? "Komponente" : "Component"}
            </div>
            <div className="font-display font-bold text-foreground">{text.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{text.desc}</div>
          </div>
        );
      })()}
    </div>
  );
};

export default GloveDiagram;
