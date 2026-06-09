import { useEffect, useRef, useState } from "react";

/**
 * A snaking SVG line drawn down the page as the user scrolls.
 * Fixed-position viewport overlay; the path itself stays put while strokeDashoffset reveals it.
 * Hidden on mobile.
 */
const ScrollLine = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dot, setDot] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      setProgress(p);
      if (pathRef.current && len > 0) {
        const pt = pathRef.current.getPointAtLength(p * len);
        setDot({ x: pt.x, y: pt.y });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [len]);

  return (
    <svg
      className="pointer-events-none fixed left-4 top-0 h-screen w-16 z-[5] hidden lg:block"
      viewBox="0 0 60 800"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="sg-line" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(244 90% 70%)" stopOpacity="0" />
          <stop offset="20%" stopColor="hsl(244 90% 70%)" stopOpacity="1" />
          <stop offset="80%" stopColor="hsl(244 76% 59%)" stopOpacity="1" />
          <stop offset="100%" stopColor="hsl(244 76% 59%)" stopOpacity="0" />
        </linearGradient>
        <filter id="sg-glow">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* faint track */}
      <path
        d="M30 0 C 5 150, 55 280, 30 400 S 5 620, 30 800"
        fill="none"
        stroke="hsl(240 30% 22% / 0.5)"
        strokeWidth="1"
      />
      {/* drawn line */}
      <path
        ref={pathRef}
        d="M30 0 C 5 150, 55 280, 30 400 S 5 620, 30 800"
        fill="none"
        stroke="url(#sg-line)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len - len * progress}
        filter="url(#sg-glow)"
      />
      {/* head dot */}
      {dot && (
        <g style={{ transform: `translate(${dot.x}px, ${dot.y}px)` }}>
          <circle r="6" fill="hsl(244 90% 70%)" opacity="0.25" />
          <circle r="3" fill="hsl(244 90% 80%)" />
        </g>
      )}
    </svg>
  );
};

export default ScrollLine;
