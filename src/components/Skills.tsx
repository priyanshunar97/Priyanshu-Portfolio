import { motion } from 'framer-motion';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const LANGUAGES = [
  { name: 'Python', tag: 'PY' },
  { name: 'C', tag: 'C' },
  { name: 'Java', tag: 'JV' },
  { name: 'HTML', tag: '<>' },
  { name: 'CSS', tag: '#' },
  { name: 'JavaScript', tag: 'JS' },
];

const CORE = [
  { name: 'Web Designing', level: 'Confident', pct: 88 },
  { name: 'Coding', level: 'Confident', pct: 85 },
  { name: 'DSA', level: 'Beginner', pct: 32 },
  { name: 'Curiosity to Learn', level: 'Maxed Out', pct: 100 },
];

function LangCard({ name, tag, i }: { name: string; tag: string; i: number }) {
  return (
    <Reveal delay={i * 0.06}>
      <motion.div
        whileHover={{ y: -6, rotate: i % 2 === 0 ? -2 : 2 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        data-cursor-hover
        className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-base-card p-6 transition-colors hover:border-accent/50"
      >
        <span className="font-mono text-xs text-muted">{tag}</span>
        <span className="font-display text-xl font-semibold text-ink sm:text-2xl">{name}</span>
      </motion.div>
    </Reveal>
  );
}

function SkillBar({ name, level, pct, i }: { name: string; level: string; pct: number; i: number }) {
  return (
    <Reveal delay={i * 0.08} className="group">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-display text-lg text-ink sm:text-xl">{name}</span>
        <span className="font-mono text-xs uppercase tracking-widest text-accent">{level}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="h-full rounded-full bg-gradient-to-r from-accent-2 to-accent"
        />
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="03 / Toolkit" eyebrow="Skills" title="What I know, what I'm building with." />

      <div className="mb-16">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted">Programming Languages</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {LANGUAGES.map((l, i) => (
            <LangCard key={l.name} name={l.name} tag={l.tag} i={i} />
          ))}
        </div>
      </div>

      <div>
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-muted">Core Strengths</p>
        </Reveal>
        <div className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          {CORE.map((c, i) => (
            <SkillBar key={c.name} {...c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
