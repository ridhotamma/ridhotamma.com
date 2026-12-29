import { useEffect } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { scheduleAnalytics, trackPageView } from '~/lib/analytics';

/** Queues a GA4 page_view on every route change; GA loads after the page settles. */
export function PageViewTracker() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    scheduleAnalytics();
  }, []);

  useEffect(() => {
    trackPageView({
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}
