// Creates reproducible SVG review boards from the actual old and additional shelf assets.
// Run from the repository root; writes only comparison.svg and additions.svg beside this file.
import { readFile, writeFile } from 'node:fs/promises';
const themes = ['honey', 'peach', 'strawberry'];
const kinds = [['button', 'peek-button'], ['frame', 'keepsake-frame'], ['avatar', 'charm-icon']];
const dir = new URL('./', import.meta.url);
const root = new URL('../../../', dir);
async function artwork(theme, file, x, y, width, height) {
  const source = await readFile(new URL(`static/templates/collections/${theme}/${file}.svg`, root), 'utf8');
  return source.replace('<svg ', `<svg x="${x}" y="${y}" `).replace(/width="\d+" height="\d+"/, `width="${width}" height="${height}"`);
}
function board(width, height, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n<rect width="100%" height="100%" fill="#fff9ed"/>\n<g font-family="sans-serif" fill="#512d20"><text x="32" y="42" font-size="24" font-weight="bold">${title}</text>${body}</g>\n</svg>\n`;
}
let comparison = '', additions = '';
for (const [themeIndex, theme] of themes.entries()) {
  for (const [kindIndex, [oldFile, newFile]] of kinds.entries()) {
    const index = themeIndex * 3 + kindIndex;
    const y = 85 + index * 190;
    comparison += `<text x="32" y="${y}" font-size="17">${theme} / ${oldFile === 'avatar' ? 'icon' : oldFile}</text>`;
    comparison += await artwork(theme, oldFile, 240, y + 8, 224, 152);
    comparison += await artwork(theme, newFile, 580, y + 8, 224, 152);
    const x = 28 + kindIndex * 290, top = 84 + themeIndex * 260;
    additions += `<rect x="${x}" y="${top}" width="272" height="240" rx="18" fill="#fffdf8" stroke="#ead5bf"/><text x="${x + 16}" y="${top + 28}" font-size="16">${theme} / ${newFile}</text>`;
    additions += await artwork(theme, newFile, x + 24, top + 48, 224, 168);
    additions += await artwork(theme, newFile, x + 232, top + 196, 32, 32);
  }
}
comparison = '<text x="280" y="70" font-size="18">Existing candidate</text><text x="620" y="70" font-size="18">Added candidate</text>' + comparison;
await writeFile(new URL('comparison.svg', dir), board(900, 1800, 'UInya — existing + new choices', comparison));
await writeFile(new URL('additions.svg', dir), board(920, 890, 'UInya — 9 additional designs (with 32px previews)', additions));
