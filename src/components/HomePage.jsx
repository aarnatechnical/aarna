import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { wingsData } from '../data/aarnaData';
import { artAssetSlots } from '../data/artAssets';
import AutoImageSlider from './AutoImageSlider';
import FloatingArtStage from './motion/FloatingArtStage';
import InkReveal from './motion/InkReveal';
import MagneticBrushButton from './motion/MagneticBrushButton';
import ScrollInkThread from './motion/ScrollInkThread';

const STORY_BEATS = [
  {
    num: '01',
    accent: 'text-vermilion',
    label: 'Spark',
    title: 'Raw ideas, straight from campus.',
    body: 'Every Friday build starts on cotton paper — sketches, scripts, rough UI frames, and wild pitches with zero corporate filters.',
  },
  {
    num: '02',
    accent: 'text-cobalt',
    label: 'Craft',
    title: 'Eight wings building as one studio.',
    body: 'Design, Production, Technical, SMP, Marketing, Documentation, Hospitality, and Core collaborate side by side like a real creative agency.',
  },
  {
    num: '03',
    accent: 'text-ochre',
    label: 'Ship',
    title: 'Portfolio-ready work that actually launches.',
    body: 'We turn late-night sprints into live websites, brand systems, short films, and campus summits that turn passion into real outcomes.',
  },
];

function MarqueeStrip({ marqueeRef }) {
  return (
    <div className="my-16 sm:my-20 -mx-6 -rotate-[1.5deg] bg-ink text-paper py-3.5 border-y border-white/10 shadow-xl overflow-hidden">
      <div
        id="hero-marquee"
        ref={marqueeRef}
        className="marquee-track text-xs sm:text-sm tracking-[0.2em] uppercase font-bold"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
            <span>Turning Passion Into Profits</span>
            <span className="text-vermilion">&#10022;</span>
            <span className="font-serif italic normal-case tracking-normal text-base sm:text-lg text-paper/90">
              Build Fast
            </span>
            <span className="text-cobalt">&#10022;</span>
            <span>Create Together</span>
            <span className="text-ochre">&#10022;</span>
            <span className="font-serif italic normal-case tracking-normal text-base sm:text-lg text-paper/90">
              Ship Real Work
            </span>
            <span className="text-vermilion">&#10022;</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage({
  photoOverrides,
  onUploadRequest,
  onNavigate,
  onOpenApply,
  onJumpToTeamWing,
  marqueeRef,
  spawnSparks,
}) {
  const [profitsPulsed, setProfitsPulsed] = useState(false);
  const [blushState, setBlushState] = useState('idle'); // 'idle' | 'blushing' | 'calmed'
  const [act2Frame, setAct2Frame] = useState(0);

  const act2Ref = useRef(null);
  const { scrollYProgress: act2Progress } = useScroll({
    target: act2Ref,
    offset: ['start 75%', 'end 30%'],
  });
  const act2BarScale = useTransform(act2Progress, [0, 1], [0.05, 1]);

  // Swap Act 2 floating artwork frame as user scrolls past halfway
  useMotionValueEvent(act2Progress, 'change', (v) => {
    const next = v > 0.5 ? 1 : 0;
    setAct2Frame((prev) => (prev === next ? prev : next));
  });

  const handleProfitsClick = (e) => {
    e.stopPropagation();
    setProfitsPulsed(true);
    window.setTimeout(() => setProfitsPulsed(false), 380);
  };

  const handleBlushClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setBlushState('calmed');
    window.setTimeout(() => {
      onNavigate('events');
      setBlushState('idle');
    }, 680);
  };

  const homePhoto1 =
    photoOverrides['home-photo-1'] ||
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80';
  const homePhoto2 = photoOverrides['home-photo-2'] || '';
  const homePhoto3 =
    photoOverrides['home-photo-3'] ||
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80';

  return (
    <section id="page-home" className="page-view-enter">
      {/* =========================================================
          ACT 1 — THE HOOK (White Cotton-Paper + Z-Index Text Sandwich + Auto Slider)
          ========================================================= */}
      <div className="grid-paper relative pt-24 md:pt-32 pb-16 sm:pb-20 overflow-x-clip">
        {/* Whisper-soft background watercolor wash */}
        <div className="pointer-events-none absolute top-10 inset-x-0 flex justify-center z-0 opacity-90">
          <FloatingArtStage
            slot={artAssetSlots.heroWash}
            interactive={false}
            parallaxRange={20}
            className="w-full max-w-4xl"
          />
        </div>

        {/* Crisp studio registration marks */}
        <span className="hidden sm:block absolute top-28 left-7 text-xs font-medium text-ink/25 select-none">+</span>
        <span className="hidden sm:block absolute top-28 right-7 text-xs font-medium text-ink/25 select-none">+</span>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Handwritten editorial kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between gap-3 mb-5 sm:mb-6"
          >
            <p className="font-hand text-xl sm:text-2xl text-cobalt leading-none">
              01 / campus creative studio
            </p>
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ink/10 bg-paper/85 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
              8 Wings &middot; 60+ Creators
            </span>
          </motion.div>

          {/* Z-INDEX TEXT SANDWICH: Solid Back (z-10) -> 2.5D Painted Art (z-20) -> Stroke Front (z-30) */}
          <div className="relative max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative inline-block w-full"
            >
              {/* Back solid ink plane */}
              <h1 className="relative z-10 font-sans font-extrabold uppercase text-[clamp(3.05rem,13.6vw,7.4rem)] leading-[0.87] tracking-[-0.055em] text-ink">
                <span className="block">TURNING</span>
                <span className="block">PASSION</span>
              </h1>

              {/* Middle 2.5D floating art plane (tap to morph on phones!) */}
              <div className="absolute z-20 right-0 sm:right-4 lg:right-12 -top-5 sm:-top-8 lg:-top-10 w-[112px] sm:w-[182px] md:w-[218px] lg:w-[280px]">
                <FloatingArtStage
                  slot={artAssetSlots.heroMain}
                  parallaxRange={26}
                  showHint
                />
              </div>

              {/* Front exact hairline outline plane */}
              <div
                aria-hidden="true"
                className="text-stroke-ink pointer-events-none select-none absolute inset-0 z-30 font-sans font-extrabold uppercase text-[clamp(3.05rem,13.6vw,7.4rem)] leading-[0.87] tracking-[-0.055em]"
              >
                <span className="block">TURNING</span>
                <span className="block">PASSION</span>
              </div>
            </motion.div>

            {/* Second line: italic serif "into [Profits.]" with iconic interactive Figma bounding box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-30 font-serif italic text-[clamp(3rem,12vw,6.8rem)] leading-[0.94] text-ink mt-12 sm:mt-12 lg:mt-8 flex flex-wrap items-baseline gap-x-3 sm:gap-x-5 gap-y-2"
            >
              <span>into</span>
              <span
                id="profits-bbox"
                className="relative inline-block px-3 sm:px-4 py-0.5 border-[1.5px] border-cobalt bg-cobalt/[0.035] select-none transition-transform duration-300"
                style={{
                  transformOrigin: 'center',
                  transform: profitsPulsed ? 'scale(1.06)' : 'scale(1)',
                }}
              >
                <button
                  type="button"
                  onClick={handleProfitsClick}
                  className="bbox-handle -top-1.5 -left-1.5 cursor-nwse-resize"
                  aria-label="Pulse Profits"
                />
                <button
                  type="button"
                  onClick={handleProfitsClick}
                  className="bbox-handle -top-1.5 -right-1.5 cursor-nesw-resize"
                  aria-label="Pulse Profits"
                />
                <button
                  type="button"
                  onClick={handleProfitsClick}
                  className="bbox-handle -bottom-1.5 -left-1.5 cursor-nesw-resize"
                  aria-label="Pulse Profits"
                />
                <button
                  type="button"
                  onClick={handleProfitsClick}
                  className="bbox-handle -bottom-1.5 -right-1.5 cursor-nwse-resize"
                  aria-label="Pulse Profits"
                />
                <span
                  id="profits-dims"
                  className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-cobalt text-white font-sans font-semibold text-[10px] leading-tight whitespace-nowrap tabular-nums shadow-sm"
                >
                  {profitsPulsed ? '364 × 126' : '340 × 118'}
                </span>
                <span>Profits.</span>
                <span className="absolute -bottom-7 right-0 sm:-right-4 flex items-center gap-1 pointer-events-none">
                  <svg className="w-3 h-3 text-cobalt" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 2l16 9-7 2-3 8z" />
                  </svg>
                  <span className="px-2 py-0.5 rounded-full bg-cobalt text-white font-sans font-semibold text-[10px] leading-tight whitespace-nowrap shadow-sm">
                    AARNA Studio
                  </span>
                </span>
              </span>
            </motion.div>
          </div>

          {/* Crisp subtitle + Dual Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 sm:mt-14 pt-6 border-t border-ink/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
              A student-led creative collective across 8 wings — turning raw campus sketches into real films, interfaces, campaigns, and live experiences.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticBrushButton
                variant="vermilion"
                onClick={(e) => {
                  spawnSparks(e.clientX, e.clientY);
                  onOpenApply();
                }}
                className="px-6 py-3 text-sm"
              >
                Join the Club &rarr;
              </MagneticBrushButton>
              <MagneticBrushButton
                variant="hairline"
                href="#portfolios"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('portfolios');
                }}
                className="px-6 py-3 text-sm"
              >
                Explore 8 Wings
              </MagneticBrushButton>
            </div>
          </motion.div>

          {/* NEW AUTO-SLIDING IMAGE SHOWCASE (replaces the removed Home ID card!) */}
          <div className="mt-12 sm:mt-16">
            <InkReveal variant="wipe">
              <AutoImageSlider
                onNavigate={onNavigate}
                onJumpToTeamWing={onJumpToTeamWing}
              />
            </InkReveal>
          </div>
        </div>
      </div>

      {/* =========================================================
          ACT 2 — THE NARRATIVE SHIFT (Compact Scroll-Drawn Ink Thread + Morphing Art)
          ========================================================= */}
      <div
        ref={act2Ref}
        className="grid-paper-soft border-y border-ink/8 py-20 sm:py-28 relative overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sticky editorial lead-in + morphing floating art */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <InkReveal>
              <p className="font-hand text-2xl text-vermilion leading-none mb-2">
                02 / how we work
              </p>
              <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] leading-[0.98] text-ink">
                From rough ink to{' '}
                <span className="font-serif italic font-normal text-[1.12em]">
                  real impact.
                </span>
              </h2>
              <div className="h-[2px] w-full max-w-[200px] bg-ink/10 rounded-full overflow-hidden mt-6">
                <motion.div
                  style={{ scaleX: act2BarScale }}
                  className="h-full w-full bg-cobalt origin-left"
                />
              </div>
            </InkReveal>

            <div className="mt-8 flex justify-center lg:justify-start">
              <FloatingArtStage
                slot={artAssetSlots.floatSwap}
                activeFrameOverride={act2Frame}
                parallaxRange={28}
                showHint
                className="w-44 sm:w-52 lg:w-60"
              />
            </div>
          </div>

          {/* Right: Scroll-drawn ink thread + 3 narrative beats */}
          <div className="lg:col-span-7 relative pl-10 sm:pl-14">
            <ScrollInkThread
              strokeColor="#1B49A8"
              className="absolute left-0 top-2 bottom-2 w-7 sm:w-9"
            />

            <div className="divide-y divide-ink/10">
              {STORY_BEATS.map((beat, idx) => (
                <InkReveal
                  key={beat.num}
                  delay={idx * 0.06}
                  className="py-8 sm:py-10 first:pt-2 last:pb-2"
                >
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className={`font-serif italic text-3xl sm:text-4xl leading-none tabular-nums ${beat.accent}`}>
                      {beat.num}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-muted">
                      {beat.label}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-xl sm:text-2xl tracking-[-0.025em] text-ink leading-snug">
                    {beat.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed max-w-xl">
                    {beat.body}
                  </p>
                </InkReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          ACT 3 — INTERACTIVE STUDIO PLAYGROUND (Paper White)
          ========================================================= */}
      <div className="grid-paper pt-20 sm:pt-24 pb-16 overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* 3 Clean Hairline Studio Snapshots */}
          <InkReveal>
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <p className="font-hand text-xl sm:text-2xl text-cobalt leading-none mb-1">
                  03 / studio snapshots
                </p>
                <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                  Craft on the Desk
                </h2>
              </div>
              <span className="md:hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Swipe &rarr;
              </span>
            </div>
          </InkReveal>

          <div className="flex md:grid md:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-4 md:pb-0">
            {/* PHOTO 01 */}
            <InkReveal delay={0} className="photo-slot tactile shrink-0 w-[82vw] sm:w-[58vw] md:w-auto snap-center relative group">
              <div className="relative p-2.5 bg-paper rounded-2xl border border-ink/12 shadow-[0_14px_30px_rgba(14,14,16,0.05)]">
                <span className="bbox-handle -top-1 -left-1" />
                <span className="bbox-handle -top-1 -right-1" />
                <span className="bbox-handle -bottom-1 -left-1" />
                <span className="bbox-handle -bottom-1 -right-1" />
                <div className="relative aspect-square rounded-xl overflow-hidden bg-paper-soft">
                  <img
                    id="home-photo-1"
                    src={homePhoto1}
                    alt="In Motion"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.opacity = '0';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => onUploadRequest('home-photo-1')}
                    title="Upload photo"
                    className="photo-upload-btn absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </button>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted mt-3 px-1">
                  01 &mdash; In Motion
                </p>
              </div>
            </InkReveal>

            {/* PHOTO 02 */}
            <InkReveal delay={0.07} className="photo-slot tactile shrink-0 w-[82vw] sm:w-[58vw] md:w-auto snap-center relative group">
              <div className="relative p-2.5 bg-paper rounded-2xl border border-cobalt/35 shadow-[0_14px_30px_rgba(27,73,168,0.06)]">
                <span className="bbox-handle -top-1 -left-1" />
                <span className="bbox-handle -top-1 -right-1" />
                <span className="bbox-handle -bottom-1 -left-1" />
                <span className="bbox-handle -bottom-1 -right-1" />
                <div className="relative aspect-square rounded-xl overflow-hidden bg-ink p-4 flex flex-col justify-between">
                  {homePhoto2 && (
                    <img
                      id="home-photo-2"
                      src={homePhoto2}
                      alt="Live UI Build"
                      className="absolute inset-0 w-full h-full object-cover z-10"
                    />
                  )}
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-vermilion" />
                      <span className="w-2 h-2 rounded-full bg-ochre" />
                      <span className="w-2 h-2 rounded-full bg-emerald" />
                    </div>
                    <span className="text-[9px] font-semibold text-white/50 tracking-[0.12em]">
                      AARNA_UI.fig
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 my-auto py-3">
                    <div className="h-20 rounded-lg bg-white/5 border border-white/10 p-2.5">
                      <div className="w-8 h-1.5 rounded bg-cobalt mb-2" />
                      <div className="w-full h-1.5 rounded bg-white/15 mb-1.5" />
                      <div className="w-2/3 h-1.5 rounded bg-white/15" />
                    </div>
                    <div className="h-20 rounded-lg bg-gradient-to-br from-cobalt/50 to-vermilion/35 border border-white/15 p-2.5 flex items-end">
                      <span className="text-[9px] font-semibold tracking-[0.1em] text-white">
                        SHIPPED &#10003;
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[9px] font-semibold">
                    <span className="px-2 py-0.5 rounded-full bg-cobalt text-white">Design</span>
                    <span className="px-2 py-0.5 rounded-full bg-vermilion text-white">Technical</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUploadRequest('home-photo-2')}
                    title="Upload UI build"
                    className="photo-upload-btn absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-ink/90 border border-white/20 text-white flex items-center justify-center hover:bg-cobalt z-20"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </button>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted mt-3 px-1">
                  02 &mdash; Live UI Build
                </p>
              </div>
            </InkReveal>

            {/* PHOTO 03 */}
            <InkReveal delay={0.14} className="photo-slot tactile shrink-0 w-[82vw] sm:w-[58vw] md:w-auto snap-center relative group">
              <div className="relative p-2.5 bg-paper rounded-2xl border border-ink/12 shadow-[0_14px_30px_rgba(14,14,16,0.05)]">
                <span className="bbox-handle -top-1 -left-1" />
                <span className="bbox-handle -top-1 -right-1" />
                <span className="bbox-handle -bottom-1 -left-1" />
                <span className="bbox-handle -bottom-1 -right-1" />
                <div className="relative aspect-square rounded-xl overflow-hidden bg-paper-soft">
                  <img
                    id="home-photo-3"
                    src={homePhoto3}
                    alt="Studio Sprint"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.opacity = '0';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => onUploadRequest('home-photo-3')}
                    title="Upload photo"
                    className="photo-upload-btn absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </button>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted mt-3 px-1">
                  03 &mdash; Studio Sprint
                </p>
              </div>
            </InkReveal>
          </div>

          {/* Playful "Experiences, together." blushing button */}
          <InkReveal className="mt-16 sm:mt-20 py-12 sm:py-14 px-5 sm:px-8 rounded-[28px] bg-paper-soft border border-ink/9 text-center">
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
              Experiences,{' '}
              <span className="font-serif italic font-normal text-[1.08em]">
                together.
              </span>
            </h2>
            <p className="max-w-lg mx-auto text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
              From Friday build sprints to live showcase nights, there&apos;s always something happening at AARNA.
            </p>

            <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-5">
              <button
                type="button"
                id="blush-exp-btn"
                onTouchStart={() => setBlushState('blushing')}
                onClick={handleBlushClick}
                className={`blush-btn ${blushState === 'blushing' ? 'blushing' : ''} ${
                  blushState === 'calmed' ? 'calmed' : ''
                } px-8 py-3.5 rounded-full bg-ink text-paper font-semibold text-sm sm:text-base shadow-lg cursor-pointer`}
              >
                Explore Events &rarr;
              </button>

              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
                <svg
                  className="w-9 h-9 md:w-14 md:h-9 text-ink/75 rotate-90 md:rotate-0 shrink-0"
                  viewBox="0 0 64 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M58 26 C 44 10, 24 8, 8 15" />
                  <path d="M16 9 L 6 15 L 15 22" />
                </svg>
                <p id="blush-note" className="font-hand text-xl sm:text-2xl text-ink leading-snug max-w-[230px] md:text-left">
                  {blushState === 'calmed'
                    ? 'Phew, much better! Opening Events...'
                    : 'Your presence is making this button blush — tap to calm it.'}
                </p>
              </div>
            </div>
          </InkReveal>

          {/* Clean Hairline 4-Page Index Portals */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/10 rounded-2xl overflow-hidden bg-paper">
            {[
              { num: '02', route: 'team', title: 'The Team', desc: 'Leads, Co-Leads & all 8 wings', accent: 'text-cobalt' },
              { num: '03', route: 'events', title: 'Events', desc: 'Upcoming schedule & past archive', accent: 'text-vermilion' },
              { num: '04', route: 'portfolios', title: 'Portfolios', desc: 'Eight wings & deliverables', accent: 'text-cobalt' },
              { num: '05', route: 'gallery', title: 'Gallery', desc: 'Scroll-driven visual archive', accent: 'text-ochre' },
            ].map((p, idx) => (
              <InkReveal key={p.route} delay={idx * 0.05}>
                <a
                  href={`#${p.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(p.route);
                  }}
                  className="block h-full p-6 border-r border-b border-ink/10 hover:bg-paper-soft active:bg-paper-soft transition-colors group"
                >
                  <div className={`flex items-center justify-between text-[11px] font-bold tracking-[0.16em] tabular-nums mb-5 ${p.accent}`}>
                    <span>{p.num}</span>
                    <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                      &#8599;
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-lg tracking-[-0.02em] text-ink">
                    {p.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1">{p.desc}</p>
                </a>
              </InkReveal>
            ))}
          </div>
        </div>

        {/* Diagonal Scroll-Velocity Marquee */}
        <MarqueeStrip marqueeRef={marqueeRef} />

        {/* Gallery Teaser Strip */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <p className="font-hand text-xl text-cobalt leading-none mb-1">visual culture</p>
              <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Inside the Archive
              </h2>
            </div>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gallery');
              }}
              className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt hover:text-vermilion transition-colors"
            >
              Explore Full Gallery &rarr;
            </a>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
            {[
              { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80', alt: 'Studio Sprint' },
              { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80', alt: 'Design Critique' },
              { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80', alt: 'Collaboration' },
              { src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80', alt: 'Production' },
            ].map((item) => (
              <a
                key={item.alt}
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('gallery');
                }}
                className="tactile shrink-0 w-60 sm:w-72 aspect-[4/3] rounded-2xl overflow-hidden border border-ink/10 snap-start group"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          ACT 4 — THE CLIMAX (Dramatic Obsidian Ink Contrast Band)
          ========================================================= */}
      <div className="grid-ink text-paper pt-20 sm:pt-28 pb-20 sm:pb-24 relative overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <InkReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ochre mb-2">
                04 // Eight Active Portfolios
              </p>
              <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[0.95] text-paper">
                One Club.{' '}
                <span className="font-serif italic font-normal text-[1.08em]">
                  Eight Wings.
                </span>
              </h2>
            </div>
            <p className="text-sm text-ink-dark-muted max-w-xs leading-relaxed">
              Tap any wing to jump straight to its Lead &amp; Co-Lead roster on the Team page.
            </p>
          </InkReveal>

          <div
            id="home-wings-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12 rounded-2xl overflow-hidden"
          >
            {wingsData.map((w, idx) => (
              <InkReveal key={w.id} delay={idx * 0.035}>
                <button
                  type="button"
                  onClick={() => onJumpToTeamWing(w.id)}
                  className="w-full h-full p-6 text-left border-r border-b border-white/12 bg-white/[0.02] hover:bg-white/[0.07] active:bg-white/[0.09] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.16em] tabular-nums text-vermilion mb-6">
                    <span>{w.num}</span>
                    <span className="text-paper/50 group-hover:text-paper group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                      &#8599;
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-lg tracking-[-0.02em] text-paper">
                    {w.name}
                  </h3>
                  <p className="text-xs text-ink-dark-muted mt-1">
                    {w.lead.name} &amp; {w.coLead.name}
                  </p>
                </button>
              </InkReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
