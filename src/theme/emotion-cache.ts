import createCache from '@emotion/cache';

/**
 * Shared Emotion cache for Material UI.
 *
 * A single cache instance is intentional: the custom server entry extracts
 * critical styles from it after SSR, and the browser hydrates against the
 * same `mui` cache key.
 */
export const emotionCache = createCache({ key: 'mui', prepend: true });
