import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const BEKU_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: BEKU_EASE,
    },
  }),
};

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Calm, unhurried entrance animation matching Beku's editorial rhythm.
 */
export function FadeUp({ children, delay = 0, className = '' }: FadeUpProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface KannadaStampProps {
  className?: string;
  label?: string;
}

/**
 * Subtle Kannada script accent ("ಬೇಕೂ" — meaning want/desire) styled as an editorial bookmark stamp.
 */
export function KannadaStamp({ className = '', label = 'ಬೇಕೂ' }: KannadaStampProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-1.5 font-kannada text-xs tracking-widest text-[#B85D3B]/75 select-none ${className}`}
    >
      <span className="h-[1px] w-4 bg-[#B85D3B]/40" />
      <span>{label}</span>
      <span className="h-[1px] w-4 bg-[#B85D3B]/40" />
    </span>
  );
}
