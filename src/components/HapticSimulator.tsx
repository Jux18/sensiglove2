import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Radar } from "lucide-react";
import { Lang } from "@/lib/translations";
import productPhoto from "@/assets/sensiglove-product.png.asset.json";



interface Props {
  lang: Lang;
}

const HapticSimulator = ({ lang }: Props) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [intensity, setIntensity] = useState(0); // overall 0..1
  const [leftI, setLeftI] = useState(0);
  const [rightI, setRightI] = useState(0);
  const [distance, setDistance] = useState(200); // cm 0..200
  const [angleDeg, setAngleDeg] = useState(0); // -90 (left) .. +90 (right), 0 = front
  const [soundOn, setSoundOn] = useState(false);
  const [active, setActive] = useState(false);
  const [inFront, setInFront] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.78;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    setActive(true);

    // only the upper half-plane (in front of the hand) is detected — 180° front cone
    if (dy >= 0) {
      setInFront(false);
      setIntensity(0);
      setLeftI(0);
      setRightI(0);
      setDistance(200);
      setAngleDeg(0);
      return;
    }
    setInFront(true);

    const d = Math.hypot(dx, dy);
    const maxD = Math.min(rect.width, rect.height) * 0.7;
    const norm = Math.max(0, Math.min(1, 1 - d / maxD));
    setIntensity(norm);
    setDistance(Math.round((1 - norm) * 200));

    // angle from straight up axis: -π/2 (left) .. +π/2 (right)
    const theta = Math.atan2(dx, -dy); // 0 = directly in front
    setAngleDeg(Math.round((theta * 180) / Math.PI));

    // Per-motor weighting: center → both ~1, far right → right=1/left=0, far left → opposite
    const rW = Math.max(0, Math.min(1, 1 + Math.min(0, theta) * 2 / Math.PI));
    const lW = Math.max(0, Math.min(1, 1 - Math.max(0, theta) * 2 / Math.PI));
    setRightI(norm * rW);
    setLeftI(norm * lW);
  };

  const onLeave = () => {
    setActive(false);
    setInFront(false);
    setIntensity(0);
    setLeftI(0);
    setRightI(0);
    setDistance(200);
    setAngleDeg(0);
  };

  useEffect(() => {
    if (!soundOn) {
      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
        oscRef.current = null;
      }
      gainRef.current = null;
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
      return;
    }
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 70;
    gain.gain.value = 0;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    audioCtxRef.current = ctx;
    oscRef.current = osc;
    gainRef.current = gain;
    return () => {
      try {
        osc.stop();
        osc.disconnect();
        ctx.close();
      } catch {}
    };
  }, [soundOn]);

  useEffect(() => {
    if (!gainRef.current || !oscRef.current || !audioCtxRef.current) return;
    const target = intensity * 0.12;
    gainRef.current.gain.linearRampToValueAtTime(target, audioCtxRef.current.currentTime + 0.08);
    oscRef.current.frequency.linearRampToValueAtTime(50 + intensity * 90, audioCtxRef.current.currentTime + 0.08);
  }, [intensity]);

  const bars = 14;
  const zoneLabel = (() => {
    if (!inFront && active) return lang === "de" ? "Außerhalb" : "Out of cone";
    if (intensity < 0.2) return lang === "de" ? "Sicher" : "Safe";
    if (intensity < 0.5) return lang === "de" ? "Aufmerksam" : "Aware";
    if (intensity < 0.8) return lang === "de" ? "Nah" : "Close";
    return lang === "de" ? "Sehr nah" : "Very close";
  })();
  const zoneColor =
    !inFront && active
      ? "hsl(240 20% 60%)"
      : intensity < 0.2
      ? "hsl(160 80% 60%)"
      : intensity < 0.5
      ? "hsl(200 90% 65%)"
      : intensity < 0.8
      ? "hsl(35 95% 60%)"
      : "hsl(0 85% 62%)";

  const renderBars = (value: number) => {
    const activeBars = Math.round(value * bars);
    return (
      <div className="flex items-end gap-1 h-32">
        {Array.from({ length: bars }).map((_, i) => {
          const isOn = i < activeBars;
          const h = 20 + (i / bars) * 80;
          return (
            <div
              key={i}
              className="flex-1 rounded-sm transition-all duration-150"
              style={{
                height: `${h}%`,
                background: isOn
                  ? `linear-gradient(to top, ${zoneColor}, ${zoneColor.replace(")", " / 0.4)")})`
                  : "hsl(240 30% 22%)",
                boxShadow: isOn ? `0 0 12px ${zoneColor.replace(")", " / 0.5)")}` : "none",
              }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <section className="relative py-24 px-4 md:px-8">
      <div className="container max-w-6xl">
        <div className="mb-10">
          <div className="text-xs font-bold text-primary-glow uppercase tracking-[0.3em] mb-3 inline-flex items-center gap-2">
            <span className="w-8 h-px bg-primary-glow/60" />
            {lang === "de" ? "Erlebe es" : "Experience it"}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            {lang === "de" ? "Spüre die Entfernung." : "Feel the distance."}
          </h2>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl">
            {lang === "de"
              ? "Bewege den Cursor vor die Hand (oberer Bereich). Der Handschuh erkennt nur einen 180°-Kegel vor sich. Links/rechts steuern die jeweiligen Vibrationsmotoren."
              : "Move the cursor in front of the hand (upper area). The glove only senses a 180° cone ahead. Left/right positions drive the corresponding vibration motors."}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Interactive stage */}
          <div
            ref={stageRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="lg:col-span-2 relative rounded-[2.5rem] glass overflow-hidden h-[420px] md:h-[520px] cursor-crosshair select-none"
          >
            <div className="absolute inset-0 grid-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

            {/* 180° front cone visualization — half-disc above the hand */}
            <div
              className="absolute left-1/2 bottom-[22%] -translate-x-1/2 pointer-events-none"
              style={{
                width: "90%",
                aspectRatio: "2 / 1",
                background:
                  "radial-gradient(ellipse at 50% 100%, hsl(244 76% 59% / 0.18), hsl(244 76% 59% / 0.04) 60%, transparent 75%)",
                borderTopLeftRadius: "9999px",
                borderTopRightRadius: "9999px",
                borderTop: "1px dashed hsl(244 76% 59% / 0.35)",
                borderLeft: "1px dashed hsl(244 76% 59% / 0.2)",
                borderRight: "1px dashed hsl(244 76% 59% / 0.2)",
              }}
            />

            {/* distance arcs (semicircles facing up) */}
            {[0.35, 0.6, 0.85].map((r, i) => (
              <div
                key={i}
                className="absolute left-1/2 bottom-[22%] -translate-x-1/2 pointer-events-none transition-all duration-300"
                style={{
                  width: `${r * 80}%`,
                  aspectRatio: "2 / 1",
                  borderTopLeftRadius: "9999px",
                  borderTopRightRadius: "9999px",
                  border: `1px solid ${
                    inFront && intensity > 1 - r
                      ? zoneColor.replace(")", " / 0.65)")
                      : "hsl(244 76% 59% / 0.15)"
                  }`,
                  borderBottom: "none",
                  boxShadow:
                    inFront && intensity > 1 - r
                      ? `0 0 30px ${zoneColor.replace(")", " / 0.2)")} inset`
                      : "none",
                }}
              />
            ))}

            {/* angle indicator line */}
            {inFront && (
              <div
                className="absolute left-1/2 bottom-[22%] origin-bottom pointer-events-none"
                style={{
                  width: 2,
                  height: "60%",
                  background: `linear-gradient(to top, ${zoneColor}, transparent)`,
                  transform: `translateX(-50%) rotate(${angleDeg}deg)`,
                  transformOrigin: "50% 100%",
                  transition: "transform 0.08s linear",
                }}
              />
            )}

            {/* glove photo with L/R motor dots */}
            <div
              className="absolute left-1/2 bottom-[2%] -translate-x-1/2 flex flex-col items-center gap-2 transition-transform"
              style={{ transform: `translate(-50%, ${-intensity * 6}px) scale(${1 + intensity * 0.06})` }}
            >
              <div
                className="relative w-40 h-48 md:w-48 md:h-56"
                style={{ filter: `drop-shadow(0 0 ${10 + intensity * 30}px ${zoneColor})` }}
              >
                <img
                  src={productPhoto.url}
                  alt="SensiGlove"
                  className="w-full h-full object-contain"
                  draggable={false}
                />
                {/* left motor */}
                <span
                  className="absolute left-1 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full"
                  style={{
                    background: leftI > 0.02 ? zoneColor : "hsl(240 30% 35%)",
                    boxShadow: leftI > 0.02 ? `0 0 ${4 + leftI * 16}px ${zoneColor}` : "none",
                    transform: `translateY(-50%) scale(${1 + leftI * 0.6})`,
                    transition: "transform 0.1s linear",
                  }}
                />
                <span className="absolute -left-5 top-1/2 -translate-y-1/2 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">L</span>
                {/* right motor */}
                <span
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full"
                  style={{
                    background: rightI > 0.02 ? zoneColor : "hsl(240 30% 35%)",
                    boxShadow: rightI > 0.02 ? `0 0 ${4 + rightI * 16}px ${zoneColor}` : "none",
                    transform: `translateY(-50%) scale(${1 + rightI * 0.6})`,
                    transition: "transform 0.1s linear",
                  }}
                />
                <span className="absolute -right-5 top-1/2 -translate-y-1/2 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">R</span>
              </div>
            </div>


            {/* HUD */}
            <div className="absolute top-5 left-5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                <Radar size={12} className="text-primary-glow" />
                {lang === "de" ? "Live-Simulation · 180° Front" : "Live Simulation · 180° Front"}
              </div>
              <div className="font-display text-3xl md:text-4xl font-bold text-foreground tabular-nums">
                {inFront ? distance : "—"}
                <span className="text-muted-foreground text-base ml-1">cm</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground tabular-nums">
                {lang === "de" ? "Winkel" : "Angle"}: <span className="text-primary-glow">{inFront ? `${angleDeg > 0 ? "+" : ""}${angleDeg}°` : "—"}</span>
              </div>
              <div
                className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold transition-colors"
                style={{
                  background: `${zoneColor.replace(")", " / 0.15)")}`,
                  color: zoneColor,
                  border: `1px solid ${zoneColor.replace(")", " / 0.4)")}`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: zoneColor }} />
                {zoneLabel}
              </div>
            </div>

            <button
              onClick={() => setSoundOn(s => !s)}
              className="absolute top-5 right-5 p-2.5 rounded-full glass glass-hover text-foreground"
              aria-label="Toggle sound"
            >
              {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {!active && (
              <div className="absolute inset-x-0 top-1/3 text-center text-muted-foreground text-sm animate-pulse pointer-events-none">
                {lang === "de" ? "↓ Cursor vor die Hand bewegen ↓" : "↓ Move cursor in front of the hand ↓"}
              </div>
            )}
          </div>

          {/* Side panel: dual motor bars */}
          <div className="rounded-[2.5rem] glass p-7 flex flex-col gap-6">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4">
                {lang === "de" ? "Vibrations-Motoren" : "Vibration Motors"}
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">L</span>
                    <span className="font-display text-sm tabular-nums text-foreground">{Math.round(leftI * 100)}%</span>
                  </div>
                  {renderBars(leftI)}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">R</span>
                    <span className="font-display text-sm tabular-nums text-foreground">{Math.round(rightI * 100)}%</span>
                  </div>
                  {renderBars(rightI)}
                </div>
              </div>
            </div>

            <div className="mt-auto rounded-2xl bg-primary/5 border border-primary/20 p-4">
              <div className="text-[10px] uppercase tracking-widest text-primary-glow font-bold mb-1">
                {lang === "de" ? "Prinzip" : "Principle"}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {lang === "de"
                  ? "Zwei Motoren – ein Eindruck. Hindernis mittig → beide vibrieren. Eher rechts → rechter Motor stärker. Eher links → linker Motor stärker."
                  : "Two motors, one impression. Obstacle centered → both vibrate. Towards the right → right motor stronger. Towards the left → left motor stronger."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HapticSimulator;
