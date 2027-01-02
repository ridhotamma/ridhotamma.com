import { CacheProvider } from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { SiteFooter } from '~/components/layout/SiteFooter';
import { SiteHeader } from '~/components/layout/SiteHeader';
import { MotionProvider } from '~/components/motion/MotionProvider';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageViewTracker } from '~/components/ui/PageViewTracker';
import { ErrorPage, NotFoundPage } from '~/features/not-found/StatusPage';
import { buildSeo, siteEntitySchemas } from '~/lib/seo';
import { emotionCache } from '~/theme/emotion-cache';
import { muiTheme } from '~/theme/muiTheme';
import '~/routes/routes.css';

const defaultSeo = buildSeo({
  title: 'Ridho Tamma | Senior Software Engineer',
  description:
    'Senior software engineer in Karawang, Indonesia. I build AI workflows, rescue vibecoded apps, scale systems, and ship full-stack software and Roblox games.',
  path: '/',
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { name: 'text-scale', content: 'scale' },
      { name: 'theme-color', content: '#ffffff' },
      ...defaultSeo.meta,
    ],
    links: [
      {
        rel: 'preload',
        href: '/fonts/geist-latin-wght-normal.woff2',
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
      },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'LLM index' },
      {
        rel: 'alternate',
        type: 'text/plain',
        href: '/llms-full.txt',
        title: 'Full site content for LLMs',
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: RootErrorComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootErrorComponent({ reset }: { reset: () => void }) {
  return (
    <RootDocument>
      <ErrorPage onRetry={reset} />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <JsonLd data={siteEntitySchemas()} />
        <CacheProvider value={emotionCache}>
          <ThemeProvider theme={muiTheme}>
            <MotionProvider>
              <CssBaseline enableColorScheme={false} />
              <PageViewTracker />
              <a className="skip-link" href="#main">
                Skip to content
              </a>
              <SiteHeader />
              {children}
              <SiteFooter />
            </MotionProvider>
          </ThemeProvider>
        </CacheProvider>
        <Scripts />
      </body>
    </html>
  );
}
