/** Reads a palette colour (set in index.css) as "r,g,b" for canvas drawing. */
export function paletteColour(name: 'bg' | 'accent' | 'gold') {
  return getComputedStyle(document.documentElement).getPropertyValue(`--c-${name}`).trim().split(/\s+/).join(',')
}
