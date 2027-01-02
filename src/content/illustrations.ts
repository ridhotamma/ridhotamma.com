export type IllustrationName =
  | 'hero-system'
  | 'hero-services'
  | 'hero-work'
  | 'hero-about'
  | 'hero-contact'
  | 'ai-automation'
  | 'app-rescue'
  | 'scalable-systems'
  | 'ai-integration'
  | 'ui-ux'
  | 'maintenance'
  | 'full-stack'
  | 'roblox'
  | 'service-ai-workflow'
  | 'service-vibe-rescue'
  | 'service-scalable-systems'
  | 'service-maintenance'
  | 'service-full-stack'
  | 'service-roblox'
  | 'service-ai-workflow-flow'
  | 'service-vibe-rescue-before-after'
  | 'service-scalable-systems-blocks'
  | 'service-maintenance-cycle'
  | 'service-full-stack-layers'
  | 'service-roblox-loop';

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
  'hero-services': {
    width: 560,
    height: 560,
    alt: 'Line illustration of six staggered service tiles linked by a dotted path, showing a sparkle workflow, a rescued card, widening layers, a pulse panel, a full-stack stack, and a blocky R6 avatar',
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
  maintenance: {
    width: 160,
    height: 160,
    alt: 'A status panel with a pulse line and a check badge',
  },
  'full-stack': {
    width: 160,
    height: 160,
    alt: 'Three connected layers for an interface, an API, and data',
  },
  roblox: {
    width: 160,
    height: 160,
    alt: 'Proportional blocky R6 Roblox avatar with lime head and arms, cream torso, and soft legs',
  },
  'service-ai-workflow': {
    width: 560,
    height: 560,
    alt: 'Line illustration of workflow cards flowing into a lime sparkle hub and out to a check badge',
  },
  'service-vibe-rescue': {
    width: 560,
    height: 560,
    alt: 'Line illustration of a messy tilted app panel behind a clean cream panel with a lime check badge',
  },
  'service-scalable-systems': {
    width: 560,
    height: 560,
    alt: 'Line illustration of three widening system layers connected by dotted lines with a coral check badge',
  },
  'service-maintenance': {
    width: 560,
    height: 560,
    alt: 'Line illustration of a system status panel with a pulse line, a clock badge, and a lime check badge',
  },
  'service-full-stack': {
    width: 560,
    height: 560,
    alt: 'Line illustration of an interface card, a lime API band with nodes, and a data layer connected by dotted lines',
  },
  'service-roblox': {
    width: 560,
    height: 560,
    alt: 'Line illustration of a proportional blocky R6 Roblox avatar with a lime head and arms, cream torso, soft legs, and a coral play badge',
  },
  'service-ai-workflow-flow': {
    width: 420,
    height: 300,
    alt: 'Line diagram of an input card flowing through a sparkle hub to two workflow cards',
  },
  'service-vibe-rescue-before-after': {
    width: 420,
    height: 300,
    alt: 'Line illustration of a messy card with a coral cross moving toward a clean cream card with a lime check',
  },
  'service-scalable-systems-blocks': {
    width: 420,
    height: 300,
    alt: 'Line diagram of a client card and lime gateway branching into three service cards',
  },
  'service-maintenance-cycle': {
    width: 420,
    height: 300,
    alt: 'Line diagram of a maintenance loop with watch, patch, backup, and improve nodes around a central lime gear',
  },
  'service-full-stack-layers': {
    width: 420,
    height: 300,
    alt: 'Line diagram of interface, API, and data cards connected by clear arrows with a coral check badge',
  },
  'service-roblox-loop': {
    width: 420,
    height: 300,
    alt: 'Line diagram of a play card, a test card, and an update card connected in a loop by dotted lines',
  },
};
