import { useEffect, useRef, useState } from "react";

const SpotlightCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let rx = window.innerWidth / 2, ry = window.innerHeight / 2;
    let tx = rx, ty = ry;
    let raf = 0;

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      const tgt = e.target as HTMLElement;
      setHovering(!!tgt.closest("a,button,[data-cursor='hover']"));
    };

    const loop = () => {
      rx += (tx - rx) * 0.15;
      ry += (ty - ry) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-[100] rounded-full border border-primary-glow/60 mix-blend-screen transition-[width,height,opacity] duration-300 ${
          hovering ? "w-16 h-16 opacity-100" : "w-10 h-10 opacity-70"
        } hidden md:block`}
        style={{ backdropFilter: "invert(0.1)" }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[100] w-1.5 h-1.5 rounded-full bg-primary-glow shadow-[0_0_12px_hsl(244_90%_70%)] hidden md:block"
      />
    </>
  );
};

export default SpotlightCursor;
