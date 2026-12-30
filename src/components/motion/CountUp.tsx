import { animate, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SPRING_STAT } from '~/components/motion/variants';

type CountUpProps = {
  value: string;
  start?: boolean;
  delay?: number;
};

/**
 * Counts numeric stats up from zero with a soft spring once the stat row starts
 * sliding in. Prerendered HTML and reduced-motion users keep the final value.
 */
export function CountUp({ value, start = false, delay = 0 }: CountUpProps) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const numeric = Boolean(match);
  const reduced = useReducedMotion() ?? false;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start || !numeric || reduced) return;

    const controls = animate(0, target, {
      ...SPRING_STAT,
      delay,
      restDelta: 0.01,
      onUpdate: (latest) => setDisplay(Math.min(target, Math.round(latest))),
      onComplete: () => setDisplay(target),
    });

    return () => controls.stop();
  }, [delay, numeric, reduced, start, target]);

  if (!numeric) return <>{value}</>;

  const shown = start && !reduced ? display : target;

  return (
    <>
      <span aria-hidden="true">
        {shown}
        {suffix}
      </span>
      <span className="visually-hidden">{value}</span>
    </>
  );
}
