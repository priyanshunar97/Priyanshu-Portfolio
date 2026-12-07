import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Github, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import Reveal, { RevealText } from './Reveal';

const EMAIL = 'priyanshunar97@gmail.com';

const SOCIALS = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/priyanshu-nar-a03a1b419?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/priyanshu_nar?jplx=MWU3bmp3cjE1eDdwOQ==' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">05 / Get In Touch</p>
      <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
        <RevealText text="Let's create something good." />
      </h2>
      <Reveal delay={0.2}>
        <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">
          Open to opportunities, collaborations, or just a good conversation about code,
          design, or the best trekking routes nearby.
        </p>
      </Reveal>

      <Reveal delay={0.3} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
        <a
          href={`mailto:${EMAIL}`}
          data-cursor-hover
          className="group flex items-center justify-between gap-6 rounded-full border border-accent/40 bg-accent/10 px-7 py-4 font-display text-lg text-ink transition-colors hover:bg-accent hover:text-base sm:text-xl"
        >
          {EMAIL}
          <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
        </a>
        <button
          data-cursor-hover
          onClick={copyEmail}
          className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <motion.span key={String(copied)} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-2">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy Email'}
          </motion.span>
        </button>
      </Reveal>

      <Reveal delay={0.4} className="mt-16 flex flex-wrap gap-4">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            <s.icon size={16} />
            {s.label}
          </a>
        ))}
      </Reveal>
    </section>
  );
}
