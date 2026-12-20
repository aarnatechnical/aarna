import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'aarna_preloader_seen';

function hasSeenPreloader() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => !hasSeenPreloader());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalMs = prefersReduced ? 180 : 960;
    const start = performance.now();
    let rafId = 0;
    let finishTimer = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / totalMs, 1);
      // Smooth ease-out curve for crisp tabular counter
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore storage errors
          }
          setVisible(false);
          onComplete?.();
        }, prefersReduced ? 40 : 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aarna-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[200] bg-paper flex flex-col items-center justify-center px-6 select-none overflow-hidden"
          aria-label="Loading AARNA"
        >
          {/* Subtle painted ink flourish */}
          <svg
            viewBox="0 0 260 28"
            className="w-40 sm:w-52 h-7 mb-3 text-cobalt/75"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M6 20 C 56 4, 134 24, 252 9"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>

          {/* Wordmark entrance */}
          <div className="flex items-baseline overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans font-extrabold tracking-[-0.055em] text-5xl sm:text-7xl text-ink leading-none"
            >
              AARNA
            </motion.span>
            <motion.span
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.34, type: 'spring', stiffness: 420, damping: 18 }}
              className="font-sans font-extrabold text-5xl sm:text-7xl text-vermilion leading-none inline-block"
            >
              .
            </motion.span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.4 }}
            className="font-hand text-xl sm:text-2xl text-ink-muted mt-2"
          >
            turning passion into profits
          </motion.p>

          {/* Minimal hairline progress rule */}
          <div className="w-48 sm:w-64 mt-10">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted tabular-nums mb-2">
              <span>Studio Load</span>
              <span>{String(progress).padStart(2, '0')}%</span>
            </div>
            <div className="h-[1.5px] w-full bg-ink/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-ink origin-left transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
