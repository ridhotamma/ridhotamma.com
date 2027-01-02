import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  ssr: {
    noExternal: ['@mui/*'],
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      srcDirectory: 'src',
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        concurrency: 8,
        retryCount: 2,
        retryDelay: 500,
        failOnError: true,
      },
      pages: [
        { path: '/', prerender: { enabled: true, outputPath: '/index.html' } },
        { path: '/projects', prerender: { enabled: true, outputPath: '/projects/index.html' } },
        { path: '/services', prerender: { enabled: true, outputPath: '/services/index.html' } },
        { path: '/about', prerender: { enabled: true, outputPath: '/about/index.html' } },
        { path: '/contact', prerender: { enabled: true, outputPath: '/contact/index.html' } },
      ],
    }),
    viteReact(),
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
