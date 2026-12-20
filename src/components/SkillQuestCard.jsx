import { useCallback, useEffect, useRef, useState } from 'react';

const SLIDE_DURATION_MS = 4000;

const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #0b0d14 0%, #151c2e 48%, #0f1116 100%)',
  'linear-gradient(145deg, #101014 0%, #1f1b24 52%, #0c0f16 100%)',
  'linear-gradient(125deg, #0c1218 0%, #18232d 50%, #0e0e12 100%)',
  'linear-gradient(140deg, #121010 0%, #241a18 48%, #0c0c10 100%)',
];

function PlaceholderFrame({ index, total }) {
  const numLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  return (
    <div
      className="ep-placeholder-grid relative w-full h-full flex items-center justify-center"
      style={{ background: PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length] }}
    >
      {/* Subtle viewfinder corner ticks (no invented text or metadata) */}
      <div className="relative w-[68%] h-[54%] max-w-md max-h-72 pointer-events-none" aria-hidden="true">
        <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/25" />
        <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/25" />
        <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/25" />
        <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/35">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <circle cx="8.5" cy="10" r="1.5" />
            <path d="m21 15-5-5L5 19" />
          </svg>
          <span className="text-[11px] font-semibold tracking-[0.24em] tabular-nums">
            {numLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

function SlideMedia({ image, index, total, isActive, kenBurnsActive }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(image.src) && failedSrc !== image.src;

  if (!showImage) {
    return (
      <div
        className={`w-full h-full ep-ken-burns ${
          isActive && kenBurnsActive ? 'is-animating' : ''
        }`}
      >
        <PlaceholderFrame index={index} total={total} />
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      draggable={false}
      onError={() => setFailedSrc(image.src)}
      className={`w-full h-full object-cover ep-ken-burns ${
        isActive && kenBurnsActive ? 'is-animating' : ''
      }`}
    />
  );
}

function getInitialReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialIsMobile() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 768px)').matches;
}

export default function SkillQuestCard({ event }) {
  const images = event.images || [];
  const total = images.length;

  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion);
  const [isMobile, setIsMobile] = useState(getInitialIsMobile);
  const [mode, setMode] = useState('slideshow'); // 'slideshow' | 'reel'
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !getInitialReducedMotion());
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const activeFillRef = useRef(null);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef(0);
  const pointerStartXRef = useRef(null);

  useEffect(() => {
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMql = window.matchMedia('(max-width: 768px)');

    const onMotionChange = (e) => {
      setReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    const onMobileChange = (e) => setIsMobile(e.matches);

    motionMql.addEventListener('change', onMotionChange);
    mobileMql.addEventListener('change', onMobileChange);
    return () => {
      motionMql.removeEventListener('change', onMotionChange);
      mobileMql.removeEventListener('change', onMobileChange);
    };
  }, []);

  const resetProgressVisual = useCallback(() => {
    elapsedRef.current = 0;
    lastTsRef.current = 0;
    if (activeFillRef.current) {
      activeFillRef.current.style.transform = 'scaleX(0)';
    }
  }, []);

  const goToSlide = useCallback(
    (nextIdx) => {
      if (total === 0) return;
      const wrapped = ((nextIdx % total) + total) % total;
      resetProgressVisual();
      setActiveIndex(wrapped);
    },
    [resetProgressVisual, total]
  );

  const handleStep = useCallback(
    (delta) => {
      if (mode === 'reel') {
        setMode('slideshow');
      }
      goToSlide(activeIndex + delta);
    },
    [activeIndex, goToSlide, mode]
  );

  const isTimerActive =
    mode === 'slideshow' &&
    isPlaying &&
    !reducedMotion &&
    !isHovered &&
    !isFocused &&
    !isDragging &&
    total > 1;

  // rAF-synced slide timer & active segment bar fill
  useEffect(() => {
    if (!isTimerActive) {
      lastTsRef.current = 0;
      return undefined;
    }

    let rafId = 0;

    const tick = (ts) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const delta = ts - lastTsRef.current;
      lastTsRef.current = ts;
      elapsedRef.current += delta;

      const ratio = Math.min(1, elapsedRef.current / SLIDE_DURATION_MS);
      if (activeFillRef.current) {
        activeFillRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        lastTsRef.current = ts;
        if (activeFillRef.current) {
          activeFillRef.current.style.transform = 'scaleX(0)';
        }
        setActiveIndex((prev) => (prev + 1) % total);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeIndex, isTimerActive, total]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    }
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    if (mode !== 'slideshow') return;
    pointerStartXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e) => {
    if (pointerStartXRef.current === null) {
      setIsDragging(false);
      return;
    }
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    setIsDragging(false);

    if (Math.abs(dx) > 42) {
      handleStep(dx < 0 ? 1 : -1);
    }
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
    setIsDragging(false);
  };

  const reelPaused = !isPlaying || reducedMotion || isHovered || isFocused;
  const trackTransform = isMobile
    ? `translate3d(calc(-${activeIndex * 92}% - ${activeIndex * 10}px), 0, 0)`
    : `translate3d(-${activeIndex * 100}%, 0, 0)`;

  return (
    <article
      id="event-skill-quest"
      tabIndex={0}
      aria-label="Skill Quest auto-scrolling gallery"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={(e) => {
        if (e.currentTarget.contains(e.target)) setIsFocused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsFocused(false);
      }}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="ep-showcase-card select-none"
      style={{ touchAction: 'pan-y' }}
    >
      {/* MEDIA LAYER: Slide Show OR Kinetic Reel */}
      {mode === 'slideshow' ? (
        <div
          className={`ep-slide-track ${isMobile ? 'has-mobile-peek' : ''}`}
          style={{ transform: trackTransform }}
        >
          {images.map((image, idx) => (
            <div key={`${image.alt}-${idx}`} className="ep-slide-item">
              <SlideMedia
                image={image}
                index={idx}
                total={total}
                isActive={idx === activeIndex}
                kenBurnsActive={isTimerActive}
              />
            </div>
          ))}
          {/* Trailing peek clone on mobile so the final slide still shows next-slide cue */}
          {isMobile && images[0] && (
            <div className="ep-slide-item" aria-hidden="true">
              <SlideMedia
                image={images[0]}
                index={0}
                total={total}
                isActive={false}
                kenBurnsActive={false}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="w-full h-full overflow-hidden flex items-center bg-[#0b0b0e]">
          <div className={`ep-reel-track ${reelPaused ? 'is-paused' : ''}`}>
            {[...images, ...images].map((image, idx) => {
              const realIdx = idx % total;
              return (
                <div
                  key={`reel-${realIdx}-${idx}`}
                  className="ep-reel-card rounded-xl my-0"
                  aria-hidden={idx >= total}
                >
                  <SlideMedia
                    image={image}
                    index={realIdx}
                    total={total}
                    isActive={false}
                    kenBurnsActive={false}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Subtle Top & Bottom Dark Legibility Gradients */}
      <div className="ep-overlay-top" aria-hidden="true" />
      <div className="ep-overlay-bottom" aria-hidden="true" />

      {/* TOP OVERLAY: Pinned Top-Left Title + Top-Right Mode Switcher */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 sm:p-8 flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
        <div>
          <span className="ep-glass-pill">{event.status}</span>
          <h2 className="font-sans font-extrabold text-[clamp(1.85rem,4.4vw,3.4rem)] leading-[1.02] tracking-[-0.035em] text-white mt-2.5 drop-shadow-sm">
            {event.title}
          </h2>
          {event.subtitle && (
            <p className="text-sm text-white/80 mt-1.5 max-w-md leading-relaxed">
              {event.subtitle}
            </p>
          )}
        </div>

        {/* Mode Toggle: Slide Show / Kinetic Reel */}
        <div
          className="inline-flex items-center p-1 rounded-full bg-[#0e0e12]/55 border border-white/20 backdrop-blur-md shrink-0"
          role="group"
          aria-label="Gallery display mode"
        >
          {[
            { id: 'slideshow', label: 'Slide Show' },
            { id: 'reel', label: 'Kinetic Reel' },
          ].map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetProgressVisual();
                  setMode(m.id);
                }}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold leading-none whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0e0e10]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM OVERLAY: Segmented Progress Bar + Play/Pause Pill + Prev/Next Buttons */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-8 flex flex-col gap-3.5">
        {/* Segmented Progress Bar (hidden only when Kinetic Reel marquee runs continuously) */}
        <div
          className="grid gap-1.5 w-full"
          style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          role="tablist"
          aria-label="Skill Quest slides"
        >
          {images.map((img, idx) => {
            const isPast = mode === 'slideshow' && idx < activeIndex;
            const isCurrent = mode === 'slideshow' && idx === activeIndex;
            return (
              <button
                key={`seg-${idx}`}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`View ${img.alt}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (mode === 'reel') setMode('slideshow');
                  goToSlide(idx);
                }}
                className="relative h-4 -my-1.5 flex items-center cursor-pointer group"
              >
                <span className="relative block w-full h-[3px] rounded-full bg-white/30 overflow-hidden group-hover:bg-white/45 transition-colors">
                  {isPast && (
                    <span className="absolute inset-0 bg-white rounded-full" />
                  )}
                  {isCurrent && (
                    <span
                      ref={activeFillRef}
                      className="absolute inset-0 bg-white rounded-full origin-left"
                      style={{
                        transform: isTimerActive ? 'scaleX(0)' : 'scaleX(1)',
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Control Row */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying((prev) => !prev);
            }}
            aria-pressed={isPlaying}
            className="ep-glass-btn h-9 px-3.5 gap-2 text-[11.5px] font-semibold tracking-[0.02em]"
          >
            {isPlaying && !reducedMotion ? (
              <svg className="w-3 h-3 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3" y="2.5" width="3.5" height="11" rx="1" />
                <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" />
              </svg>
            ) : (
              <svg className="w-3 h-3 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 2.5l9.5 5.5L4 13.5z" />
              </svg>
            )}
            <span>Auto-scrolling gallery</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleStep(-1);
              }}
              aria-label="Previous Skill Quest photo"
              className="ep-glass-btn w-9 h-9 text-xl leading-none"
            >
              &#8249;
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleStep(1);
              }}
              aria-label="Next Skill Quest photo"
              className="ep-glass-btn w-9 h-9 text-xl leading-none"
            >
              &#8250;
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
