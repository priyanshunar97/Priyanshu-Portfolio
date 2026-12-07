import Reveal, { RevealText } from './Reveal';
import SectionHeading from './SectionHeading';
import { useCountUp } from '../lib/useCountUp';

function Stat({ value, suffix, label, delay }: { value: number; suffix?: string; label: string; delay: number }) {
  const { ref, value: v } = useCountUp(value);
  return (
    <Reveal delay={delay} className="border-t border-white/10 pt-4">
      <p className="font-display text-4xl font-semibold text-ink sm:text-5xl">
        <span ref={ref}>{v}</span>
        {suffix}
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">{label}</p>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="01 / Intro" eyebrow="About Me" title="A little about who I am." />

      <div className="grid gap-14 md:grid-cols-[1.3fr_1fr] md:gap-10">
        <div>
          <p className="font-display text-2xl leading-snug text-ink sm:text-3xl md:text-4xl">
            <RevealText text="Hey, I'm Priyanshu — a BCA student who loves turning ideas into clean, usable interfaces." />
          </p>
          <Reveal delay={0.2} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I spend my time writing code, designing layouts, and slowly leveling up my
              problem-solving with DSA. I'm not interested in being flashy for the sake of it —
              I care about interfaces that feel good to use and code that's clean underneath.
              Still learning, still building, always curious.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
            {['Curious', 'Detail-obsessed', 'Always Building', 'Beginner DSA Grinder'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-wide text-muted"
              >
                {tag}
              </span>
            ))}
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-6 self-start sm:grid-cols-2">
          <Stat value={1} suffix="" label="BCA · In Progress" delay={0} />
          <Stat value={6} suffix="+" label="Languages & Tools" delay={0.08} />
          <Stat value={4} suffix="" label="Hobbies I Live For" delay={0.16} />
          <Reveal delay={0.24} className="border-t border-white/10 pt-4">
            <p className="font-display text-4xl font-semibold text-ink sm:text-5xl">Beg.</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">DSA Level</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
