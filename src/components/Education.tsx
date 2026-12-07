import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="02 / Academics" eyebrow="Education" title="Currently sharpening the basics." />

      <Reveal>
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-base-card p-8 transition-colors hover:border-accent/40 sm:p-12">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Bachelor of Computer Applications
                </h3>
                <p className="mt-1 font-mono text-sm uppercase tracking-wide text-accent">
                  Thakur College of Engineering &amp; Technology
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm text-muted">
                  <MapPin size={14} />
                  <span>Mumbai, India</span>
                </div>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink sm:text-[length:1rem]">
                  Learning the fundamentals of computer science while building real projects on
                  the side — from web design to beginner-level data structures &amp; algorithms.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-start rounded-full border border-accent/40 bg-accent/10 px-4 py-2 md:self-auto">
              <motion.span
                className="h-2 w-2 rounded-full bg-accent"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
              />
              <span className="font-mono text-xs uppercase tracking-widest text-accent">In Progress</span>
            </div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ transformOrigin: 'left' }}
            className="relative mt-10 h-px w-full bg-white/10"
          >
            <div className="absolute inset-y-0 left-0 w-full bg-accent/60" />
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}
