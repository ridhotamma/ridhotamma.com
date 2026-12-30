export type IllustrationName =
  | 'hero-system'
  | 'hero-work'
  | 'hero-about'
  | 'hero-contact'
  | 'ai-automation'
  | 'app-rescue'
  | 'scalable-systems'
  | 'ai-integration'
  | 'ui-ux';

export type IllustrationMeta = {
  width: number;
  height: number;
  alt: string;
};

/**
 * Bespoke transparent SVG spot illustrations drawn in one ink-line style with
 * the site palette. Source files live in `public/illustrations/`.
 */
export const illustrations: Record<IllustrationName, IllustrationMeta> = {
  'hero-system': {
    width: 560,
    height: 560,
    alt: 'Line illustration of software panels and a sparkle badge linked by dotted lines, with a check badge and stacked layers',
  },
  'hero-work': {
    width: 560,
    height: 560,
    alt: 'Line illustration of overlapping project cards with mountain image placeholders and a pencil',
  },
  'hero-about': {
    width: 560,
    height: 560,
    alt: 'Line illustration of four puzzle pieces with the bottom-right piece about to connect',
  },
  'hero-contact': {
    width: 560,
    height: 560,
    alt: 'Line illustration of two overlapping chat bubbles',
  },
  'ai-automation': {
    width: 160,
    height: 160,
    alt: 'Two workflow cards linked by a curved line around a central sparkle',
  },
  'app-rescue': {
    width: 160,
    height: 160,
    alt: 'A UI card with a check mark overlapping its bottom right corner',
  },
  'scalable-systems': {
    width: 160,
    height: 160,
    alt: 'Three stacked layers widening from top to bottom',
  },
  'ai-integration': {
    width: 160,
    height: 160,
    alt: 'A lime puzzle piece with an AI brain inside',
  },
  'ui-ux': {
    width: 160,
    height: 160,
    alt: 'Two interface cards with a cursor hovering at the bottom of the left card',
  },
};
