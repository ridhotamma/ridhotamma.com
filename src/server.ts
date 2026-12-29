import createEmotionServer from '@emotion/server/create-instance';
import {
  createStartHandler,
  defaultStreamHandler,
  defineHandlerCallback,
} from '@tanstack/react-start/server';
import { createServerEntry } from '@tanstack/react-start/server-entry';
import { emotionCache } from './theme/emotion-cache';

const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(emotionCache);

type HandlerResult = Awaited<ReturnType<typeof defaultStreamHandler>>;

function unwrapResult(result: HandlerResult): Response {
  return result instanceof Response ? result : result.response;
}

/**
 * Server entry that inlines Material UI / Emotion critical CSS into the
 * document head before sending HTML. This keeps first paint styled on the
 * prerendered pages without a separate CSS request for Emotion.
 */
const handler = defineHandlerCallback(async (ctx) => {
  const result = await defaultStreamHandler(ctx);
  const response = unwrapResult(result);
  const contentType = response.headers.get('content-type') ?? '';

  if (!response.body || !contentType.includes('text/html')) {
    return result;
  }

  const html = await response.text();

  if (!html.includes('</head>')) {
    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  const emotionChunks = extractCriticalToChunks(html);
  const styleTags = constructStyleTagsFromChunks(emotionChunks);
  const injected = styleTags ? html.replace('</head>', `${styleTags}</head>`) : html;

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.set('content-type', 'text/html; charset=utf-8');

  return new Response(injected, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});

const startHandler = createStartHandler(handler);

export default createServerEntry({
  fetch(request, opts) {
    return startHandler(request, opts);
  },
});
