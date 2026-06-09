import { useState, useRef, useEffect } from "react";
import { Plus } from "lucide-react";

interface ExpandableSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const ExpandableSection = ({ title, children, defaultOpen = false }: ExpandableSectionProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(defaultOpen ? undefined : 0);

  useEffect(() => {
    if (open) {
      const el = contentRef.current;
      if (el) setHeight(el.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [open, children]);

  return (
    <div className={`rounded-[1.5rem] glass mb-3 overflow-hidden transition-all duration-500 ${open ? "border-primary/40" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-6 text-left group"
      >
        <span className="font-display font-semibold text-foreground text-lg group-hover:text-primary-glow transition-colors">{title}</span>
        <span className={`flex-shrink-0 w-9 h-9 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center transition-transform duration-500 ${open ? "rotate-45 bg-primary/30" : ""}`}>
          <Plus size={16} className="text-primary-glow" />
        </span>
      </button>
      <div
        ref={contentRef}
        style={{ height: height !== undefined ? `${height}px` : "auto", overflow: "hidden" }}
        className="transition-[height] duration-500 ease-out"
      >
        <div className="px-6 pb-6 text-muted-foreground">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ExpandableSection;
