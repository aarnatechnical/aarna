import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

function PainterlyFallback({ kind, frameIdx }) {
  if (kind === 'heroWash') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="washCobalt" cx="35%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#1B49A8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1B49A8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="washOchre" cx="72%" cy="42%" r="42%">
            <stop offset="0%" stopColor="#D4962A" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#D4962A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="washVermilion" cx="56%" cy="62%" r="36%">
            <stop offset="0%" stopColor="#E03E2D" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#E03E2D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="290" cy="210" rx="280" ry="180" fill="url(#washCobalt)" />
        <ellipse cx="560" cy="190" rx="240" ry="155" fill="url(#washOchre)" />
        <ellipse cx="450" cy="285" rx="220" ry="135" fill="url(#washVermilion)" />
      </svg>
    );
  }

  if (kind === 'heroSculpture') {
    return frameIdx % 2 === 0 ? (
      <svg viewBox="0 0 320 400" className="w-full h-full drop-shadow-[0_26px_38px_rgba(14,14,16,0.22)]" fill="none">
        <defs>
          <linearGradient id="sculptCobalt" x1="40" y1="30" x2="260" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3568CF" />
            <stop offset="60%" stopColor="#1B49A8" />
            <stop offset="100%" stopColor="#0E2659" />
          </linearGradient>
          <linearGradient id="sculptVerm" x1="90" y1="80" x2="240" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B57" />
            <stop offset="55%" stopColor="#E03E2D" />
            <stop offset="100%" stopColor="#991F14" />
          </linearGradient>
          <linearGradient id="sculptOchre" x1="120" y1="20" x2="210" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0BC5E" />
            <stop offset="100%" stopColor="#C4821D" />
          </linearGradient>
        </defs>
        {/* Sculptural painted ribbon & studio monolith */}
        <path
          d="M92 64 C 148 16, 250 48, 260 132 C 272 224, 184 268, 174 342 C 166 376, 118 372, 108 326 C 90 250, 44 198, 56 122 C 62 90, 74 78, 92 64 Z"
          fill="url(#sculptCobalt)"
        />
        <path
          d="M118 98 C 170 68, 224 102, 222 156 C 220 212, 134 226, 112 288 C 96 244, 72 192, 86 140 C 92 120, 102 106, 118 98 Z"
          fill="url(#sculptVerm)"
        />
        <circle cx="206" cy="96" r="34" fill="url(#sculptOchre)" />
        <path
          d="M66 266 C 122 232, 212 238, 262 276"
          stroke="#FCFCFA"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <path
          d="M104 128 C 142 102, 198 112, 212 150"
          stroke="#FCFCFA"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
        {/* Crisp ink registration cross */}
        <circle cx="152" cy="186" r="10" stroke="#FCFCFA" strokeWidth="2" />
        <path d="M152 170 V 202 M136 186 H 168" stroke="#FCFCFA" strokeWidth="1.6" strokeOpacity="0.7" />
      </svg>
    ) : (
      <svg viewBox="0 0 320 400" className="w-full h-full drop-shadow-[0_26px_38px_rgba(14,14,16,0.22)]" fill="none">
        <defs>
          <linearGradient id="sculptB1" x1="30" y1="40" x2="290" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B57" />
            <stop offset="55%" stopColor="#E03E2D" />
            <stop offset="100%" stopColor="#8F1D13" />
          </linearGradient>
          <linearGradient id="sculptB2" x1="120" y1="80" x2="240" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26262B" />
            <stop offset="100%" stopColor="#0E0E10" />
          </linearGradient>
        </defs>
        {/* Painterly camera aperture / viewfinder prism */}
        <rect
          x="52"
          y="78"
          width="216"
          height="244"
          rx="42"
          transform="rotate(-8 160 200)"
          fill="url(#sculptB1)"
        />
        <rect
          x="84"
          y="118"
          width="156"
          height="164"
          rx="28"
          transform="rotate(5 162 200)"
          fill="url(#sculptB2)"
        />
        <circle cx="162" cy="198" r="52" stroke="#FCFCFA" strokeWidth="3" />
        <circle cx="162" cy="198" r="30" fill="#1B49A8" />
        <circle cx="174" cy="184" r="9" fill="#FCFCFA" fillOpacity="0.88" />
        <circle cx="222" cy="144" r="14" fill="#D4962A" />
        <path
          d="M72 308 C 134 268, 206 270, 266 306"
          stroke="#FCFCFA"
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      </svg>
    );
  }

  if (kind === 'morphTool') {
    return frameIdx % 2 === 0 ? (
      <svg viewBox="0 0 280 280" className="w-full h-full drop-shadow-[0_24px_30px_rgba(14,14,16,0.2)]" fill="none">
        {/* Stylized painted fountain nib + cobalt ink swirl */}
        <path
          d="M28 196 C 68 242, 166 254, 236 184 C 254 166, 260 120, 224 98"
          stroke="#1B49A8"
          strokeWidth="18"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        <g transform="rotate(34 140 132)">
          <path d="M140 28 L192 152 L140 218 L88 152 Z" fill="#0E0E10" />
          <path d="M140 28 L192 152 L140 156 Z" fill="#2A292E" />
          <rect x="116" y="198" width="48" height="30" rx="6" fill="#D4962A" />
          <path d="M140 28 V 126" stroke="#FCFCFA" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="140" cy="130" r="10" fill="#FCFCFA" />
        </g>
        <circle cx="72" cy="76" r="14" fill="#E03E2D" />
      </svg>
    ) : (
      <svg viewBox="0 0 280 280" className="w-full h-full drop-shadow-[0_24px_30px_rgba(14,14,16,0.2)]" fill="none">
        {/* Stylized painted film reel */}
        <path
          d="M48 214 C 96 254, 206 246, 248 164"
          stroke="#E03E2D"
          strokeWidth="14"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <circle cx="140" cy="136" r="88" fill="#0E0E10" />
        <circle cx="140" cy="136" r="76" stroke="#FCFCFA" strokeWidth="2" strokeOpacity="0.35" strokeDasharray="8 8" />
        <circle cx="140" cy="84" r="18" fill="#FCFCFA" />
        <circle cx="140" cy="188" r="18" fill="#FCFCFA" />
        <circle cx="88" cy="136" r="18" fill="#FCFCFA" />
        <circle cx="192" cy="136" r="18" fill="#FCFCFA" />
        <circle cx="140" cy="136" r="22" fill="#D4962A" />
        <circle cx="140" cy="136" r="7" fill="#0E0E10" />
      </svg>
    );
  }

  // eventsStamp
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full drop-shadow-[0_14px_22px_rgba(14,14,16,0.16)]" fill="none">
      <g transform="rotate(-10 120 80)">
        <rect x="28" y="28" width="184" height="104" rx="22" fill={frameIdx % 2 === 0 ? '#E03E2D' : '#1B49A8'} />
        <rect x="38" y="38" width="164" height="84" rx="15" stroke="#FCFCFA" strokeWidth="2" strokeOpacity="0.85" />
        <circle cx="120" cy="80" r="24" stroke="#FCFCFA" strokeWidth="2.5" />
        <path d="M108 80 L117 89 L134 71" stroke="#FCFCFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export default function FloatingArtStage({
  slot,
  activeFrameOverride = null,
  className = '',
  interactive = true,
  parallaxRange = 36,
  showHint = false,
}) {
  const wrapperRef = useRef(null);
  const [tapIdx, setTapIdx] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState({});
  const [noteVisible, setNoteVisible] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [parallaxRange, -parallaxRange]);
  const scrollRot = useTransform(
    scrollYProgress,
    [0, 1],
    [-slot.tiltIntensity * 0.45, slot.tiltIntensity * 0.45]
  );

  const frameCount = slot.swapFrames.length;
  const frameIdx =
    activeFrameOverride !== null
      ? (activeFrameOverride + tapIdx) % frameCount
      : tapIdx % frameCount;
  const currentFrame = slot.swapFrames[frameIdx];
  const imgFailed = !!failedSrcs[currentFrame.src];

  const handlePointerMove = (e) => {
    if (!interactive || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-ny * slot.tiltIntensity);
    rotateY.set(nx * slot.tiltIntensity);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleTap = () => {
    if (!interactive) return;
    setTapIdx((prev) => prev + 1);
    setNoteVisible(true);
    window.clearTimeout(wrapperRef.current?.__noteTimer);
    if (wrapperRef.current) {
      wrapperRef.current.__noteTimer = window.setTimeout(() => setNoteVisible(false), 1600);
    }
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleTap}
      className={`relative select-none ${interactive ? 'cursor-pointer' : 'pointer-events-none'} ${className}`}
      style={{ perspective: 900, aspectRatio: slot.aspectRatio }}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTap();
              }
            }
          : undefined
      }
      aria-label={interactive ? `${slot.label} — tap to morph` : undefined}
    >
      <motion.div
        style={{
          y: scrollY,
          rotateZ: scrollRot,
          rotateX: springRX,
          rotateY: springRY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={interactive ? { scale: 0.91 } : undefined}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        className="w-full h-full relative"
      >
        {/* Independent organic sinusoidal float loop */}
        <motion.div
          animate={{
            y: [-slot.floatAmp, slot.floatAmp, -slot.floatAmp],
            rotate: [-1.8, 1.8, -1.8],
          }}
          transition={{
            duration: slot.floatDuration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slot.id}-${frameIdx}`}
              initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.06, rotate: 6 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              {!imgFailed ? (
                <img
                  src={currentFrame.src}
                  alt={currentFrame.alt}
                  draggable={false}
                  className="w-full h-full object-contain drop-shadow-[0_24px_34px_rgba(14,14,16,0.2)]"
                  onError={() =>
                    setFailedSrcs((prev) => ({ ...prev, [currentFrame.src]: true }))
                  }
                />
              ) : (
                <PainterlyFallback kind={slot.fallbackKind} frameIdx={frameIdx} />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Handwritten morph annotation popup */}
      <AnimatePresence>
        {noteVisible && currentFrame.note && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, y: -4, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, y: -14, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-ink text-paper font-hand text-lg leading-none whitespace-nowrap shadow-lg z-30"
          >
            {currentFrame.note}
          </motion.span>
        )}
      </AnimatePresence>

      {showHint && interactive && (
        <span className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-paper/90 border border-ink/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted whitespace-nowrap shadow-sm">
          tap to morph
        </span>
      )}
    </div>
  );
}
