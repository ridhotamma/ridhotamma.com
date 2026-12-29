/**
 * Runtime mirror of the raw values in `src/styles/tokens.css`.
 *
 * Material UI needs literal colours for a few internal computations (ripples,
 * disabled states, focus helpers), so the palette lives here as well. The CSS
 * custom properties remain the source of truth for every stylesheet; keep the
 * two lists in sync when a token changes.
 */
export const colors = {
  primary: '#0d0d0d',
  primaryHover: '#2a2a2a',
  onPrimary: '#ffffff',
  canvas: '#ffffff',
  muted: '#5f5c55',
  surfaceSoft: '#f4f2ec',
  surfaceSoftStrong: '#eae7de',
  hairline: '#d9d5cc',
  hairlineSoft: '#e9e6df',
  blockLime: '#d9f36a',
  blockCream: '#f5eadb',
  blockCoral: '#ff8f7c',
  accentMagenta: '#c41e6a',
} as const;

export const fonts = {
  sans: "'Geist Variable', 'Geist', 'SF Pro Display', system-ui, helvetica, sans-serif",
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  bold: 700,
} as const;
