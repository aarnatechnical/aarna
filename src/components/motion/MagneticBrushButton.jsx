import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticBrushButton({
  children,
  onClick,
  href,
  variant = 'vermilion', // 'vermilion' | 'ink' | 'hairline'
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [swept, setSwept] = useState(false);

  const handleMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.16, y: dy * 0.18 });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    setSwept(false);
  };

  const handleTapStart = () => {
    setSwept(true);
  };

  const handleTapEnd = () => {
    window.setTimeout(() => setSwept(false), 320);
  };

  const baseStyles =
    variant === 'vermilion'
      ? 'bg-vermilion text-white border border-vermilion shadow-[0_14px_30px_rgba(224,62,45,0.24)]'
      : variant === 'ink'
        ? 'bg-ink text-paper border border-ink shadow-[0_14px_30px_rgba(14,14,16,0.18)]'
        : 'bg-paper/90 text-ink border border-ink/15 hover:border-ink/40';

  const sweepBg =
    variant === 'vermilion' ? 'bg-ink' : variant === 'ink' ? 'bg-cobalt' : 'bg-ink';

  const textSweepClass =
    variant === 'hairline' && swept ? 'text-paper' : variant === 'hairline' ? 'group-hover:text-paper' : '';

  const sharedProps = {
    ref,
    onMouseMove: handleMove,
    onMouseEnter: () => setSwept(true),
    onMouseLeave: handleLeave,
    onTapStart: handleTapStart,
    onTapCancel: handleTapEnd,
    onTap: handleTapEnd,
    animate: { x: offset.x, y: offset.y },
    whileTap: { scale: 0.96 },
    transition: { type: 'spring', stiffness: 360, damping: 24 },
    className: `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold cursor-pointer select-none whitespace-nowrap transition-colors duration-300 ${baseStyles} ${className}`,
    'aria-label': ariaLabel,
  };

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full ${sweepBg} origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          swept ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
      <span className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-300 ${textSweepClass}`}>
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...sharedProps}>
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} {...sharedProps}>
      {inner}
    </motion.button>
  );
}
