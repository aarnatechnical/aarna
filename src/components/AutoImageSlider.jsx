import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { homeSlidesData } from '../data/aarnaData';

const AUTO_INTERVAL_MS = 3800;

export default function AutoImageSlider({ onNavigate, onJumpToTeamWing }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const count = homeSlidesData.length;
  const active = homeSlidesData[index];

  const goTo = (nextIdx, dir = 1) => {
    const wrapped = ((nextIdx % count) + count) % count;
    setDirection(dir);
    setIndex(wrapped);
  };

  useEffect(() => {
    if (paused) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % count);
    }, AUTO_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [paused, count, index]);

  const handleDragEnd = (_event, info) => {
    setPaused(false);
    if (info.offset.x < -55 || info.velocity.x < -380) {
      goTo(index + 1, 1);
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      goTo(index - 1, -1);
    }
  };

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Clean header row */}
      <div className="flex items-end justify-between gap-4 mb-4 sm:mb-5 px-0.5">
        <div>
          <p className="font-hand text-xl sm:text-2xl text-cobalt leading-none mb-1">
            live from the studio
          </p>
          <h2 className="font-sans font-bold text-xl sm:text-2xl tracking-[-0.03em] text-ink">
            Moments in Motion
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted tabular-nums mr-1">
            {active.num} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => goTo(index - 1, -1)}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full border border-ink/15 bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors flex items-center justify-center text-sm"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1, 1)}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full border border-ink/15 bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors flex items-center justify-center text-sm"
          >
            &rarr;
          </button>
        </div>
      </div>

      {/* Main auto-sliding frame (swipeable on mobile) */}
      <div className="relative rounded-[24px] sm:rounded-[30px] overflow-hidden border border-ink/10 bg-ink aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10] shadow-[0_24px_60px_rgba(14,14,16,0.1)] select-none">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={active.id}
            custom={direction}
            initial={{ x: direction > 0 ? '14%' : '-14%', opacity: 0, scale: 1.04 }}
            animate={{ x: '0%', opacity: 1, scale: 1 }}
            exit={{ x: direction > 0 ? '-14%' : '14%', opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragStart={() => setPaused(true)}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <motion.img
              src={active.img}
              alt={active.title}
              draggable={false}
              initial={{ scale: 1.02 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: AUTO_INTERVAL_MS / 1000 + 0.8, ease: 'linear' }}
              className="w-full h-full object-cover"
            />
            {/* Refined editorial bottom scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/20 to-transparent pointer-events-none" />
          </motion.div>
        </AnimatePresence>

        {/* Top-left quiet tag */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-paper/92 backdrop-blur-md text-ink text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
            {active.tag}
          </span>
        </div>

        {/* Bottom editorial caption overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`cap-${active.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <h3 className="font-serif italic text-2xl sm:text-4xl text-white leading-[1.02]">
                {active.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed">
                {active.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onJumpToTeamWing(active.wingId)}
              className="px-3.5 py-2 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold transition-colors"
            >
              {active.wingName} &#8599;
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="px-3.5 py-2 rounded-full bg-vermilion hover:bg-paper hover:text-ink text-white text-[11px] font-semibold transition-colors"
            >
              Full Gallery
            </button>
          </div>
        </div>
      </div>

      {/* Hairline auto-progress segments */}
      <div className="grid grid-cols-5 gap-2 mt-3.5">
        {homeSlidesData.map((s, i) => {
          const isAct = i === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i, i >= index ? 1 : -1)}
              aria-label={`View slide ${i + 1}: ${s.title}`}
              className="py-1.5 text-left group cursor-pointer"
            >
              <div className="h-[2px] w-full bg-ink/12 rounded-full overflow-hidden">
                {isAct ? (
                  <motion.div
                    key={`bar-${index}-${paused ? 'p' : 'r'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0.35 : 1 }}
                    transition={{
                      duration: paused ? 0.25 : AUTO_INTERVAL_MS / 1000,
                      ease: 'linear',
                    }}
                    className="h-full w-full bg-vermilion origin-left"
                  />
                ) : (
                  <div
                    className={`h-full w-full transition-colors ${
                      i < index ? 'bg-ink/40' : 'bg-transparent group-hover:bg-ink/25'
                    }`}
                  />
                )}
              </div>
              <span
                className={`hidden sm:block mt-1.5 text-[10px] font-semibold tracking-[0.08em] truncate transition-colors ${
                  isAct ? 'text-ink' : 'text-ink-muted/70 group-hover:text-ink'
                }`}
              >
                {s.num} {s.tag}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
