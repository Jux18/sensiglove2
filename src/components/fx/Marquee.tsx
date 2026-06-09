import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}

const Marquee = ({ children, speed = 30, reverse = false, className = "" }: Props) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className="flex gap-12 whitespace-nowrap"
        style={{
          animation: `marquee-scroll ${speed}s linear infinite ${reverse ? "reverse" : ""}`,
        }}
      >
        <div className="flex gap-12 shrink-0">{children}</div>
        <div className="flex gap-12 shrink-0" aria-hidden>{children}</div>
      </div>
    </div>
  );
};

export default Marquee;
