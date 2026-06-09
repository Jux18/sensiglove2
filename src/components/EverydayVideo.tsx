import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import RevealSection from "@/components/RevealSection";
import { Lang } from "@/lib/translations";

interface Props {
  lang: Lang;
}

const EverydayVideo = ({ lang }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);

    if (video.paused) {
      await video.play().catch(() => undefined);
    }
  };

  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-8">
      <div className="orb left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 bg-primary/10" />
      <RevealSection className="container relative max-w-6xl">
        <div className="mb-10 max-w-3xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary-glow">
            {lang === "de" ? "SensiGlove im Alltag" : "SensiGlove in everyday life"}
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            {lang === "de" ? "Unterwegs sicherer orientieren." : "Navigate everyday life more safely."}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {lang === "de"
              ? "Das Video zeigt typische Alltagssituationen und wie der Handschuh Hindernisse frühzeitig spürbar macht."
              : "The video shows typical everyday situations and how the glove makes obstacles perceptible at an early stage."}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/20 bg-card/30 p-2 shadow-[0_30px_80px_hsl(244_76%_10%/0.35)] backdrop-blur-xl md:p-3">
          <div className="relative overflow-hidden rounded-[2rem] bg-black">
            <video
              ref={videoRef}
              className="block max-h-[78vh] min-h-64 w-full object-contain"
              src="/videos/sensiglove-alltag.mp4"
              autoPlay
              loop
              muted={muted}
              playsInline
              preload="metadata"
            >
              {lang === "de"
                ? "Dein Browser unterstützt die Videowiedergabe nicht."
                : "Your browser does not support video playback."}
            </video>

            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="absolute bottom-5 left-5 right-20 text-white md:bottom-7 md:left-7">
              <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-white/65">
                {lang === "de" ? "Alltagsbeispiele" : "Everyday examples"}
              </div>
              <div className="font-display text-lg font-bold md:text-2xl">
                {lang === "de" ? "Hindernisse wahrnehmen. Selbstständig handeln." : "Detect obstacles. Act independently."}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="glass glass-hover absolute right-5 top-5 inline-flex items-center gap-2 rounded-full p-2.5 text-foreground md:right-7 md:top-7"
              aria-label={
                muted
                  ? lang === "de" ? "Ton einschalten" : "Turn sound on"
                  : lang === "de" ? "Ton ausschalten" : "Turn sound off"
              }
              aria-pressed={!muted}
            >
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
              <span className="hidden pr-1 text-[10px] font-bold uppercase tracking-widest sm:inline">
                {muted
                  ? lang === "de" ? "Ton aus" : "Sound off"
                  : lang === "de" ? "Ton an" : "Sound on"}
              </span>
            </button>
          </div>
        </div>
      </RevealSection>
    </section>
  );
};

export default EverydayVideo;
