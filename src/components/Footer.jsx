import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';

export default function Footer({ onNavigate, onOpenApply }) {
  const wordmarkRef = useRef(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVelocity, { stiffness: 160, damping: 24 });

  // Continuous scroll-driven chromatic shadow (works on mobile & desktop!)
  const dynamicShadow = useTransform(smoothVel, [-1800, 0, 1800], [
    '-10px 6px 0px #1B49A8, 10px -6px 0px #E03E2D',
    '-4px 3px 0px #1B49A8, 4px -3px 0px #E03E2D',
    '-10px -4px 0px #1B49A8, 10px 4px 0px #E03E2D',
  ]);

  // Subtle pointer nudge layered on desktop fine pointers
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const onMove = (e) => {
      if (!wordmarkRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      wordmarkRef.current.style.textShadow = `${-5 - nx * 7}px 3px 0px #1B49A8, ${
        5 + nx * 7
      }px -3px 0px #E03E2D`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const navLinks = [
    { label: 'Home', route: 'home' },
    { label: 'Team', route: 'team' },
    { label: 'Events', route: 'events' },
    { label: 'Portfolios', route: 'portfolios' },
    { label: 'Gallery', route: 'gallery' },
  ];

  const socialLinks = ['Instagram', 'LinkedIn', 'Discord'];

  return (
    <footer className="bg-ink text-paper pt-16 sm:pt-20 pb-12 border-t border-white/10 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-10 mb-10 border-b border-white/10 text-left">
          <div className="text-center sm:text-left">
            <p className="font-hand text-2xl text-ochre leading-none mb-1">
              ready to make something real?
            </p>
            <p className="text-sm text-paper/70">
              Open to designers, devs, editors, writers &amp; builders across campus.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenApply}
            className="shrink-0 px-6 py-2.5 rounded-full bg-paper text-ink font-semibold text-xs sm:text-sm hover:bg-vermilion hover:text-white active:scale-95 transition-all cursor-pointer"
          >
            Join AARNA &rarr;
          </button>
        </div>

        <div className="relative py-2 select-none overflow-hidden">
          <motion.div
            id="footer-aarna"
            ref={wordmarkRef}
            style={{ textShadow: dynamicShadow }}
            className="font-sans font-extrabold uppercase text-[clamp(3.6rem,18vw,13.5rem)] leading-[0.86] tracking-[-0.06em] text-paper whitespace-nowrap will-change-transform"
          >
            AARNA<span className="text-vermilion">.</span>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-xs sm:text-sm font-medium text-paper/75 pt-8">
          {navLinks.map((item) => (
            <a
              key={item.route}
              href={`#${item.route}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.route);
              }}
              className="hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
          <span className="text-white/20" aria-hidden="true">|</span>
          {socialLinks.map((s) => (
            <a
              key={s}
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-vermilion transition-colors"
            >
              {s}
            </a>
          ))}
        </div>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/40 mt-8">
          AARNA College Creative Studio &copy; 2026 &mdash; Turning Passion into Profits
        </p>
      </div>
    </footer>
  );
}
