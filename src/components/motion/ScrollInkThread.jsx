import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollInkThread({
  className = '',
  strokeColor = '#1B49A8',
  pathD = 'M24 0 C 6 90, 42 180, 18 280 C 2 350, 40 430, 24 520 C 10 590, 34 650, 24 720',
  viewBox = '0 0 48 720',
  strokeWidth = 2.2,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 82%', 'end 35%'],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg className="w-full h-full overflow-visible" viewBox={viewBox} fill="none" preserveAspectRatio="none">
        <path
          d={pathD}
          stroke={strokeColor}
          strokeOpacity="0.14"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <motion.path
          d={pathD}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
}
