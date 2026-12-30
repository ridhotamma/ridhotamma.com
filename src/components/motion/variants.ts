import type { Transition, Variants } from 'framer-motion';

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_STAT: Transition = {
  type: 'spring',
  stiffness: 130,
  damping: 20,
  mass: 1,
};

export const textReveal: Variants = {
  hidden: { opacity: 0, y: 20, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease: EASE_OUT } },
};

export const itemReveal: Variants = {
  hidden: { opacity: 0, y: 26, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.56, ease: EASE_OUT } },
};

export const statReveal: Variants = {
  hidden: { opacity: 0, y: 28, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: SPRING_STAT },
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: 18, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

export const wordGroup: Variants = {
  hidden: { transition: { staggerChildren: 0 } },
  visible: { transition: { staggerChildren: 0.03 } },
};
