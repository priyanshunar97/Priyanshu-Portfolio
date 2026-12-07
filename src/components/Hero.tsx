import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Marquee from './Marquee';
import { scrollToId } from '../lib/useLenis';

const ROLES = ['WEB DESIGNER', 'CODER', 'BCA STUDENT', 'PROBLEM SOLVER', 'GAMER', 'TREKKER'];

const nameVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.2 } },
};

const letterVariants = {
  hidden: { y: '110%', rotate: 6 },
  visible: {
    y: '0%',
    rotate: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function AnimatedWord({ word }: { word: string }) {
  return (
    <span className="inline-flex overflow-hidden">
      {word.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span variants={letterVariants} className="inline-block">
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-muted sm:text-sm">
            BCA Student · Web Designer · Coder
          </p>
        </motion.div>

        <motion.h1
          variants={nameVariants}
          initial="hidden"
          animate="visible"
          className="font-display text-[14vw] font-semibold leading-[0.92] tracking-tight text-ink sm:text-[11vw] md:text-[8.5vw]"
        >
          <div><AnimatedWord word="PRIYANSHU" /></div>
          <div className="text-stroke"><AnimatedWord word="NAR" /></div>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-base text-muted sm:text-lg"
        >
          I design clean interfaces and build them with code — currently pursuing a BCA at
          Thakur College of Engineering, leveling up one project (and one DSA problem) at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            data-cursor-hover
            onClick={() => scrollToId('skills')}
            className="group flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-widest text-base transition-transform hover:scale-105"
          >
            What I Do
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            data-cursor-hover
            onClick={() => scrollToId('contact')}
            className="rounded-full border border-ink/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Say Hello
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="mt-16 border-y border-white/10 py-5"
      >
        <Marquee items={ROLES} />
      </motion.div>

      <button
        data-cursor-hover
        onClick={() => scrollToId('about')}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted hover:text-accent sm:flex"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
          <ArrowDown size={16} />
        </motion.span>
      </button>
    </section>
  );
}
