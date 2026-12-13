/** Builds warm cat design variations from the same finished assets used by the shelves.
 * Coordinates use a centered unit square; SVG colors and proportions remain unchanged.
 * This module selects layouts only and performs no canvas mutation or network I/O.
 */
import { templateCollections } from './cat';
import { catParts } from './catParts';

export interface PlacedPart {
  svgFile: string;
  x: number;
  y: number;
  scale: number;
}

export interface RandomResult {
  themeId: string;
  variantId: string;
  parts: PlacedPart[];
}

const themes = [
  { id: 'honey', faces: ['face-calico-smile', 'face-ginger-wink', 'face-cream-sleep'] },
  { id: 'peach', faces: ['face-peach-kitten', 'face-siamese', 'face-white-surprise'] },
  { id: 'strawberry', faces: ['face-calico-peek', 'face-tuxedo', 'face-black-cat'] },
] as const;

function pick<T>(values: readonly T[], random: () => number): T {
  return values[Math.floor(random() * values.length)];
}

/** Picks a shelf-backed composition, excluding the previous variation when supplied.
 * The optional random source returns a value in [0, 1), allowing deterministic checks.
 * Unknown theme IDs fall back to a current collection; paths never come from user input.
 */
export function generateRandomLayout(
  themeId?: string, previousVariantId?: string, random: () => number = Math.random,
): RandomResult {
  const theme = themes.find(candidate => candidate.id === themeId) ?? pick(themes, random);
  const templates = templateCollections[theme.id].filter(template =>
    template.category === 'button' || template.category === 'frame' || template.category === 'icon');
  const faceVariants = catParts.filter(part => theme.faces.some(id => id === part.id)).map(part => ({
    id: part.id, svgFile: part.svgFile, x: 0.2, y: 0.2, scale: 0.6,
  }));
  const variants = [
    ...faceVariants,
    ...templates.map(template => ({
      id: template.id, svgFile: template.svgFile, x: 0.12, y: 0.2, scale: 0.76,
    })),
  ];
  const selected = pick(variants.filter(variant => variant.id !== previousVariantId), random);
  return {
    themeId: theme.id,
    variantId: selected.id,
    parts: [
      { svgFile: selected.svgFile, x: selected.x, y: selected.y, scale: selected.scale },
    ],
  };
}
