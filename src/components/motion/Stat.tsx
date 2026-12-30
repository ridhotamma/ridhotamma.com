import { useCallback, useState } from 'react';
import { CountUp } from '~/components/motion/CountUp';
import { RevealOnView } from '~/components/motion/Reveal';
import { statReveal } from '~/components/motion/variants';

type StatProps = {
  label: string;
  value: string;
  className?: string;
  labelClassName?: string;
};

/** Fact row that slides up with a spring and counts up again each time it returns. */
export function Stat({ label, value, className, labelClassName }: StatProps) {
  const [cycle, setCycle] = useState(0);
  const [countDelay, setCountDelay] = useState(0);

  const handleScheduled = useCallback((delay: number) => {
    setCountDelay(delay);
    setCycle((current) => current + 1);
  }, []);

  return (
    <RevealOnView className={className} variants={statReveal} onRevealScheduled={handleScheduled}>
      <dt className={labelClassName}>{label}</dt>
      <dd>
        <CountUp key={cycle} value={value} start={cycle > 0} delay={countDelay} />
      </dd>
    </RevealOnView>
  );
}
