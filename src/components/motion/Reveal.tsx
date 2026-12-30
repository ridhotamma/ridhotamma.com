import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'framer-motion';
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { itemReveal, textReveal, wordGroup, wordReveal } from '~/components/motion/variants';

const REVEAL_ROOT_MARGIN = '0px 0px -8% 0px';
const REVEAL_STAGGER_MS = 60;
const REVEAL_MAX_DELAY_MS = 420;

type QueuedReveal = {
  element: Element;
  onScheduled: (delay: number) => void;
};

let revealQueue: QueuedReveal[] = [];
let revealFrame = 0;
let revealQueueAt = 0;

/**
 * Batches reveals from the same frame, sorts them in document order, and
 * returns one shared stagger delay per item so simultaneous arrivals animate
 * top-to-bottom and left-to-right instead of firing arbitrarily.
 */
function queueReveal(element: Element, onScheduled: (delay: number) => void) {
  revealQueue.push({ element, onScheduled });
  if (revealFrame) return;

  revealFrame = window.requestAnimationFrame(() => {
    const batch = revealQueue
      .filter((item) => item.element.isConnected)
      .sort((a, b) => {
        const relation = a.element.compareDocumentPosition(b.element);
        if (relation & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
        if (relation & Node.DOCUMENT_POSITION_PRECEDING) return 1;
        return 0;
      });
    revealQueue = [];
    revealFrame = 0;

    const now = performance.now();
    const base = Math.max(now, revealQueueAt);
    const lastIndex = batch.length - 1;
    batch.forEach((item, index) => {
      const scheduled = base + Math.min(index * REVEAL_STAGGER_MS, REVEAL_MAX_DELAY_MS);
      item.onScheduled(Math.max(0, scheduled - now) / 1000);
    });
    if (lastIndex >= 0) {
      revealQueueAt =
        base + Math.min(lastIndex * REVEAL_STAGGER_MS, REVEAL_MAX_DELAY_MS) + REVEAL_STAGGER_MS;
    }
  });
}

type RevealPhase = 'pending' | 'hidden' | 'visible';

/**
 * Progressive reveal trigger: HTML starts visible (so prerendering and no-JS
 * stay readable), the first observer callback arms below-fold elements, and
 * the first intersection reveals them once — revisiting never replays.
 */
function useRevealPhase(
  ref: RefObject<Element | null>,
  rootMargin = REVEAL_ROOT_MARGIN,
  onBeforeReveal?: (element: Element, reveal: () => void) => void,
) {
  const reducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<RevealPhase>('pending');
  const phaseRef = useRef<RevealPhase>('pending');

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          const reveal = () => {
            phaseRef.current = 'visible';
            setPhase('visible');
          };
          if (phaseRef.current === 'hidden' && onBeforeReveal) {
            onBeforeReveal(element, reveal);
          } else {
            reveal();
          }
          observer.disconnect();
        } else if (phaseRef.current === 'pending') {
          phaseRef.current = 'hidden';
          setPhase('hidden');
        }
      },
      { rootMargin, threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [onBeforeReveal, reducedMotion, ref, rootMargin]);

  return { phase, reduced: reducedMotion };
}

function withDelay(variants: Variants, delay: number): Variants {
  if (delay <= 0) return variants;
  const visible = variants.visible;
  if (!visible || typeof visible === 'function') return variants;
  const existing = 'transition' in visible ? visible.transition : undefined;
  const transition = typeof existing === 'object' && existing !== null ? existing : {};
  return {
    ...variants,
    visible: { ...visible, transition: { ...transition, delay } },
  };
}

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
};

/**
 * Scroll-triggered section orchestrator. Prerendered HTML stays visible:
 * groups arm after hydration and stagger their children one by one on first
 * entry, then stay revealed when the visitor revisits.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0.04,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { phase, reduced } = useRevealPhase(ref);
  const waiting = phase === 'hidden' && !reduced;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={waiting ? 'hidden' : 'visible'}
      variants={{
        hidden: { transition: { staggerChildren: 0, staggerDirection: -1 } },
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

const motionTags = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  li: motion.li,
  article: motion.article,
  dl: motion.dl,
  dt: motion.dt,
  dd: motion.dd,
  aside: motion.aside,
  figure: motion.figure,
} as const;

type RevealTag = keyof typeof motionTags;

type RevealElementProps = Omit<HTMLMotionProps<'div'>, 'variants'> & {
  as?: RevealTag;
  variants?: Variants;
};

function isHeading(as: RevealTag): boolean {
  return as === 'h1' || as === 'h2' || as === 'h3';
}

/** Text block that inherits its parent group's stagger; string headings split word by word. */
export function RevealText({
  as = 'p',
  children,
  variants = textReveal,
  ...rest
}: RevealElementProps) {
  const Comp = motionTags[as] as typeof motion.div;

  if (isHeading(as) && typeof children === 'string' && children.trim().length > 0) {
    const words = children.trim().split(/\s+/);
    return (
      <Comp variants={wordGroup} {...rest}>
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <motion.span className="reveal-word" variants={wordReveal}>
              {word}
            </motion.span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </Comp>
    );
  }

  return (
    <Comp variants={variants} {...rest}>
      {children}
    </Comp>
  );
}

/** Non-text block (actions, fact, meta row) that inherits the group stagger. */
export function RevealItem({
  as = 'div',
  children,
  variants = itemReveal,
  ...rest
}: RevealElementProps) {
  const Comp = motionTags[as] as typeof motion.div;

  return (
    <Comp variants={variants} {...rest}>
      {children}
    </Comp>
  );
}

type RevealOnViewProps = RevealElementProps & {
  rootMargin?: string;
  onRevealScheduled?: (delay: number) => void;
};

/**
 * Self-observing list item: each card or row reveals individually when it
 * enters the viewport, with a small stagger for items arriving together, and
 * never replays when revisited.
 */
export function RevealOnView({
  as = 'div',
  children,
  variants = itemReveal,
  rootMargin = REVEAL_ROOT_MARGIN,
  onRevealScheduled,
  ...rest
}: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [delay, setDelay] = useState(0);
  const handleBeforeReveal = useCallback(
    (element: Element, reveal: () => void) => {
      queueReveal(element, (nextDelay) => {
        setDelay(nextDelay);
        onRevealScheduled?.(nextDelay);
        reveal();
      });
    },
    [onRevealScheduled],
  );
  const { phase, reduced } = useRevealPhase(ref, rootMargin, handleBeforeReveal);
  const waiting = phase === 'hidden' && !reduced;
  const delayedVariants = useMemo(() => withDelay(variants, delay), [delay, variants]);
  const Comp = motionTags[as] as typeof motion.div;

  return (
    <Comp
      ref={ref}
      {...rest}
      inherit={false}
      initial={false}
      variants={delayedVariants}
      animate={waiting ? 'hidden' : 'visible'}
    >
      {children}
    </Comp>
  );
}
