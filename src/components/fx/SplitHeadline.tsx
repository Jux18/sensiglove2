interface Props {
  text: string;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
  gradient?: boolean;
}

const SplitHeadline = ({ text, className = "", delay = 0, as: Tag = "span", gradient = false }: Props) => {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.18em] -mb-[0.18em] last:mr-0"
        >
          <span
            className="inline-block opacity-0 translate-y-full animate-[word-rise_0.9s_cubic-bezier(0.22,1,0.36,1)_forwards]"
            style={{ animationDelay: `${delay + i * 80}ms` }}
          >
            {gradient ? (
              <span className="text-gradient-primary [background-size:200%_auto] animate-gradient-shift inline-block">
                {w}
              </span>
            ) : (
              w
            )}
          </span>
        </span>
      ))}
    </Tag>
  );
};

export default SplitHeadline;
