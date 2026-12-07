import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1500;
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setCount(Math.round(progress * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-base"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 flex">
            <motion.div
              className="h-full w-1/2 bg-base-soft"
              initial={{ y: 0 }}
              animate={exiting ? { y: '-100%' } : { y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="h-full w-1/2 bg-base-soft"
              initial={{ y: 0 }}
              animate={exiting ? { y: '100%' } : { y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            />
          </div>
          <div className="relative z-10 flex flex-col items-center gap-4">
            <p className="font-display text-sm uppercase tracking-[0.5em] text-muted">Priyanshu Nar</p>
            <div className="font-display text-7xl font-semibold text-ink sm:text-8xl">
              {count}
              <span className="text-accent">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
