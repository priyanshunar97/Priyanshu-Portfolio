import { useRef, useState } from 'react';
import { Gamepad2, Mountain, Music2, Dumbbell } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const HOBBIES = [
  { icon: Gamepad2, name: 'Gaming', desc: 'Exploring virtual worlds and sharpening reflexes one match at a time.' },
  { icon: Mountain, name: 'Trekking', desc: 'Chasing summits and clearing my head out on the trail.' },
  { icon: Music2, name: 'Music', desc: 'Beats on while I design, code, or just unwind.' },
  { icon: Dumbbell, name: 'Athletics', desc: 'Staying active keeps the mind as sharp as the body.' },
];

function HobbyCard({ icon: Icon, name, desc, i }: { icon: typeof Gamepad2; name: string; desc: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const rx = ((py / rect.height) - 0.5) * -14;
    const ry = ((px / rect.width) - 0.5) * 14;
    setStyle({
      transform: `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`,
      background: `radial-gradient(240px circle at ${px}px ${py}px, rgba(214,255,63,0.12), rgba(255,255,255,0.03))`,
    });
  };

  const onLeave = () => setStyle({ transform: 'perspective(600px) rotateX(0) rotateY(0) scale(1)' });

  return (
    <Reveal delay={i * 0.08}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor-hover
        style={style}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-transform duration-200 ease-out will-change-transform"
      >
        <Icon className="mb-6 text-accent transition-transform duration-300 group-hover:scale-110" size={30} />
        <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{desc}</p>
      </div>
    </Reveal>
  );
}

export default function Hobbies() {
  return (
    <section id="hobbies" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="04 / Off-screen" eyebrow="Hobbies" title="What keeps me recharged." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HOBBIES.map((h, i) => (
          <HobbyCard key={h.name} {...h} i={i} />
        ))}
      </div>
    </section>
  );
}
