import clsx from 'clsx';
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

export type ColorBlockTone = 'lime' | 'cream' | 'coral';

type ColorBlockProps<T extends ElementType = 'div'> = {
  as?: T;
  tone: ColorBlockTone;
  className?: string;
  children: ReactNode;
};

/** Full-content-width pastel panel with the design system's 24px corners. */
export function ColorBlock<T extends ElementType = 'div'>({
  as,
  tone,
  className,
  children,
  ...rest
}: ColorBlockProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ColorBlockProps<T>>) {
  const Component = (as ?? 'div') as ElementType;
  return (
    <Component className={clsx('color-block', `color-block--${tone}`, className)} {...rest}>
      {children}
    </Component>
  );
}
