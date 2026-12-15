/** Builds warm cat design variations from the same finished assets used by the shelves.
 * Coordinates use a centered unit square; SVG colors and proportions remain unchanged.
 * This module selects layouts only and performs no canvas mutation or network I/O.
 */
import { templateCollections } from './cat';
import { catParts } from './catParts';

/** Choices shared by the native selector and runtime validation. */
export const generationPurposes = ['auto', 'face', 'button', 'frame', 'icon'] as const;
/** Requested purpose; auto selects from every supported category. */
export type GenerationPurpose = (typeof generationPurposes)[number];
/** Concrete category retained by remake and undo history. */
export type GeneratedPurpose = Exclude<GenerationPurpose, 'auto'>;

/** Accepts only the five UI choices, including when values arrive from DOM events. */
export function isGenerationPurpose(value: unknown): value is GenerationPurpose {
  return generationPurposes.some(purpose => purpose === value);
}

export interface PlacedPart {
  svgFile: string;
  x: number;
  y: number;
  scale: number;
}

export interface RandomResult {
  themeId: string;
  purpose: GeneratedPurpose;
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

/** Picks a shelf-backed design for the requested purpose; omitted purpose means auto.
 * Remakes exclude the previous variant and prefer the previous theme. If that theme
 * has no other matching design, another theme supplies the same purpose instead.
 * The random source returns [0, 1). Unknown themes fall back; unknown purposes throw.
 */
export function generateRandomLayout(
  themeId?: string, previousVariantId?: string, random: () => number = Math.random,
  purpose: GenerationPurpose = 'auto',
): RandomResult {
  if (!isGenerationPurpose(purpose)) throw new RangeError('Unknown generation purpose');
  const preferredTheme = themes.find(candidate => candidate.id === themeId) ?? pick(themes, random);
  const variants = themes.flatMap(theme => {
    const templates = templateCollections[theme.id].filter(template =>
      template.category === 'button' || template.category === 'frame' || template.category === 'icon');
    const faceVariants = catParts.filter(part => theme.faces.some(id => id === part.id)).map(part => ({
      id: part.id, svgFile: part.svgFile, themeId: theme.id, purpose: 'face' as const,
      x: 0.2, y: 0.2, scale: 0.6,
    }));
    return [
      ...faceVariants,
      ...templates.map(template => ({
        id: template.id, svgFile: template.svgFile, themeId: theme.id,
        purpose: template.category as GeneratedPurpose,
        x: 0.12, y: 0.2, scale: 0.76,
      })),
    ];
  });
  const matching = variants.filter(variant => variant.id !== previousVariantId &&
    (purpose === 'auto' || variant.purpose === purpose));
  const preferred = matching.filter(variant => variant.themeId === preferredTheme.id);
  const selected = pick(preferred.length ? preferred : matching, random);
  return {
    themeId: selected.themeId,
    purpose: selected.purpose,
    variantId: selected.id,
    parts: [{ svgFile: selected.svgFile, x: selected.x, y: selected.y, scale: selected.scale }],
  };
}
