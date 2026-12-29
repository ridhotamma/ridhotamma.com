import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * App-wide motion defaults. `reducedMotion="user"` makes Framer Motion respect
 * the visitor's `prefers-reduced-motion` setting for every animation.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
