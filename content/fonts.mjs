import { readFileSync } from 'node:fs';

const fonts = JSON.parse(readFileSync(new URL('./fonts.json', import.meta.url), 'utf8'));

export function fontHead(lang) {
  const font = fonts[lang] ?? fonts[lang.split('-')[0]];
  if (!font) return '';
  const [family, max] = font;
  const query = family.replaceAll(' ', '+') + ':wght@400..' + max;
  return `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${query}&amp;display=swap" media="print" onload="this.media='all'">
<style>:root{--page-font:"${family}"}</style>`;
}
