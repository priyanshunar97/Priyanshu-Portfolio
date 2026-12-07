import { ArrowUp } from 'lucide-react';
import Marquee from './Marquee';
import { scrollToTop } from '../lib/useLenis';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="overflow-hidden py-8">
        <Marquee items={['PRIYANSHU NAR']} speedClass="slow" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 pb-10 text-center sm:flex-row sm:text-left md:px-10">
        <p className="font-mono text-xs text-muted">
          © 2026 Priyanshu Nar — designed &amp; built with React, Tailwind &amp; a lot of curiosity.
        </p>
        <button
          data-cursor-hover
          onClick={scrollToTop}
          className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:border-accent hover:text-accent"
        >
          Back to top
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
