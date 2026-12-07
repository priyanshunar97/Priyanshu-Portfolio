import { useEffect, useState } from 'react';
import Reveal, { RevealText } from './Reveal';

const PHRASES = ['a genuinely good website.', 'clean, usable interfaces.', 'better projects every day.', 'my DSA skills, one problem at a time.'];

function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex];
    const speed = deleting ? 28 : 55;
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1100);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setPhraseIndex((p) => (p + 1) % PHRASES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <span className="text-accent">
      {text}
      <span className="caret-blink">|</span>
    </span>
  );
}

export default function Building() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <Reveal>
        <div className="rounded-3xl border border-white/10 bg-base-card px-8 py-16 text-center sm:px-16 sm:py-24">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-muted">Currently</p>
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl">
            <RevealText text="I'm on a mission to build" />
          </h2>
          <p className="mx-auto mt-4 min-h-[2.5em] max-w-2xl font-display text-2xl font-medium sm:text-3xl">
            <Typewriter />
          </p>
          <p className="mx-auto mt-8 max-w-xl text-sm text-ink sm:text-[length:1rem]">
            This portfolio is part of that journey — fast, clean and a little bit fun, built
            while I'm still learning. Always a work in progress, just like me.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
