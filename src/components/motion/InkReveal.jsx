import { motion } from 'framer-motion';

export default function InkReveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.62,
  variant = 'rise', // 'rise' | 'wipe' | 'scale'
  className = '',
}) {
  const initial =
    variant === 'wipe'
      ? { opacity: 0, clipPath: 'inset(0% 0% 18% 0%)', y: 14 }
      : variant === 'scale'
        ? { opacity: 0, scale: 0.94, y: 12 }
        : { opacity: 0, y };

  const target =
    variant === 'wipe'
      ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
      : variant === 'scale'
        ? { opacity: 1, scale: 1, y: 0 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
