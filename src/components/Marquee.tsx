interface MarqueeProps {
  items: string[];
  className?: string;
  reverse?: boolean;
  speedClass?: string;
}

export default function Marquee({ items, className = '', reverse = false, speedClass = '' }: MarqueeProps) {
  const content = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`marquee-track ${reverse ? 'reverse' : ''} ${speedClass}`}>
        {content.map((item, i) => (
          <span key={i} className="mx-4 flex items-center gap-4 font-display text-lg font-medium uppercase tracking-wide text-muted sm:text-xl">
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
