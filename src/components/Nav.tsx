import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToId } from '../lib/useLenis';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'border-b border-white/10 bg-base/80 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <button onClick={() => go('hero')} data-cursor-hover className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/50 font-display text-sm font-semibold text-accent">
              PN
            </span>
            <span className="hidden font-display text-sm uppercase tracking-[0.25em] text-ink/80 sm:inline">
              Priyanshu Nar
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                data-cursor-hover
                onClick={() => go(l.id)}
                className="group relative font-mono text-sm uppercase tracking-wide text-muted transition-colors hover:text-ink"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <button
            data-cursor-hover
            onClick={() => go('contact')}
            className="hidden rounded-full border border-ink/20 px-5 py-2 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-accent hover:text-accent md:block"
          >
            Say Hello
          </button>

          <button data-cursor-hover onClick={() => setOpen(true)} className="text-ink md:hidden" aria-label="Open menu">
            <Menu size={26} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex flex-col bg-base md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <span className="font-display text-sm uppercase tracking-[0.25em] text-ink/80">Menu</span>
              <button onClick={() => setOpen(false)} className="text-ink" aria-label="Close menu">
                <X size={26} />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-start justify-center gap-6 px-8">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                  onClick={() => go(l.id)}
                  className="font-display text-4xl font-medium text-ink"
                >
                  {l.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
