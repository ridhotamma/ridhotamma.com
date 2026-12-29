const GA_ID = 'G-02F9JVWKH9';

type PageView = {
  page_path: string;
  page_location: string;
  page_title: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let started = false;
let scheduled = false;
let pending: PageView | null = null;

function flushPending() {
  if (!pending || !window.gtag) return;
  window.gtag('event', 'page_view', pending);
  pending = null;
}

function startAnalytics() {
  if (started || typeof window === 'undefined') return;
  started = true;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // GA's queue expects an Arguments object, not a plain array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  flushPending();
}

/**
 * Loads GA4 after the page has settled (or on the first interaction) so the
 * third-party bundle never competes with hydration or delays interaction.
 */
export function scheduleAnalytics() {
  if (scheduled || typeof window === 'undefined') return;
  scheduled = true;

  const events = ['pointerdown', 'keydown', 'touchstart'] as const;
  const onInteraction = () => {
    cleanup();
    startAnalytics();
  };
  const cleanup = () => {
    for (const event of events) window.removeEventListener(event, onInteraction);
  };

  for (const event of events)
    window.addEventListener(event, onInteraction, { once: true, passive: true });

  const afterLoad = () => {
    window.setTimeout(() => {
      cleanup();
      startAnalytics();
    }, 3000);
  };

  if (document.readyState === 'complete') afterLoad();
  else window.addEventListener('load', afterLoad, { once: true });
}

export function trackPageView(payload: PageView) {
  pending = payload;
  if (started) flushPending();
}
