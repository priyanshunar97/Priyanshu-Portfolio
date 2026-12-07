import { RevealText } from './Reveal';

export default function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-14 flex items-end justify-between gap-6 border-b border-white/10 pb-6 md:mb-20">
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          <RevealText text={title} />
        </h2>
      </div>
      <span className="hidden font-mono text-sm text-muted sm:block">{index}</span>
    </div>
  );
}
