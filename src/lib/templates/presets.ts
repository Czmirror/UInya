// Defines complete editable layouts and the coordinates shared with their shelf previews.

export const PRESET_TEXT_COLOR = '#512d20';

interface PresetPosition {
  /** Left position for SVGs, center position for text, as a fraction of the canvas width. */
  xRatio: number;
  /** Top position for SVGs, center position for text, as a fraction of the canvas height. */
  yRatio: number;
  /** Width of an SVG or font size of a label, as a fraction of the canvas width. */
  scaleRatio: number;
  idPrefix: string;
}

export type PresetElement = PresetPosition & (
  | { svgFile: string; aspectHeight: number }
  | { text: string }
);

export interface UIPreset {
  actionState?: ActionState;
  id: string;
  elements: PresetElement[];
}

// Keep the icon and label independent so either can be replaced on the canvas.
function statusLabel(id: string, icon: string, text: string): UIPreset {
  return {
    id,
    elements: [
      { svgFile: '/templates/frames/cat-status.svg', aspectHeight: 100 / 260, xRatio: 0.11, yRatio: 0.35, scaleRatio: 0.78, idPrefix: 'preset-status' },
      { svgFile: `/parts/accents/accent-${icon}.svg`, aspectHeight: 1, xRatio: 0.158, yRatio: 0.41, scaleRatio: 0.18, idPrefix: 'preset-badge' },
      { text, xRatio: 0.539, yRatio: 0.5, scaleRatio: 0.067, idPrefix: 'preset-text' },
    ],
  };
}

export const standardPresets: UIPreset[] = [
  statusLabel('status-claimed', 'claimed', '受取済み'),
  statusLabel('status-locked', 'locked', '未解放'),
  statusLabel('status-new', 'sparkle', 'NEW'),
  statusLabel('status-rarity', 'rank-3', 'SSR'),
  {
    id: 'daily-treasures',
    elements: [
      { svgFile: '/templates/frames/cat-daily.svg', aspectHeight: 192 / 300, xRatio: 0.05, yRatio: 0.212, scaleRatio: 0.9, idPrefix: 'preset-daily' },
      { svgFile: '/parts/accents/accent-paw-coin.svg', aspectHeight: 1, xRatio: 0.146, yRatio: 0.422, scaleRatio: 0.18, idPrefix: 'preset-coin' },
      { svgFile: '/parts/accents/accent-rose-gem.svg', aspectHeight: 1, xRatio: 0.41, yRatio: 0.422, scaleRatio: 0.18, idPrefix: 'preset-gem' },
      { svgFile: '/parts/accents/accent-lucky-bag.svg', aspectHeight: 1, xRatio: 0.674, yRatio: 0.422, scaleRatio: 0.18, idPrefix: 'preset-bag' },
      { text: 'ログイン 7日目', xRatio: 0.506, yRatio: 0.321, scaleRatio: 0.055, idPrefix: 'preset-text' },
      { text: '×100', xRatio: 0.236, yRatio: 0.6455, scaleRatio: 0.048, idPrefix: 'preset-text' },
      { text: '×5', xRatio: 0.5, yRatio: 0.6455, scaleRatio: 0.048, idPrefix: 'preset-text' },
      { text: '×1', xRatio: 0.764, yRatio: 0.6455, scaleRatio: 0.048, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'lucky-shrine',
    elements: [
      { svgFile: '/templates/frames/cat-ema.svg', aspectHeight: 172 / 280, xRatio: 0.08, yRatio: 0.242, scaleRatio: 0.84, idPrefix: 'preset-ema' },
      { svgFile: '/parts/accents/accent-daruma.svg', aspectHeight: 1, xRatio: 0.184, yRatio: 0.433, scaleRatio: 0.206, idPrefix: 'preset-daruma' },
      { text: '今日の運勢', xRatio: 0.641, yRatio: 0.449, scaleRatio: 0.05, idPrefix: 'preset-text' },
      { text: '大吉', xRatio: 0.641, yRatio: 0.578, scaleRatio: 0.072, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'kitten-fishing',
    elements: [
      { svgFile: '/templates/frames/cat-catch.svg', aspectHeight: 150 / 280, xRatio: 0.08, yRatio: 0.275, scaleRatio: 0.84, idPrefix: 'preset-catch' },
      { svgFile: '/parts/accents/accent-gilt-fish.svg', aspectHeight: 1, xRatio: 0.179, yRatio: 0.422, scaleRatio: 0.198, idPrefix: 'preset-fish' },
      { text: 'おひさま金魚', xRatio: 0.638, yRatio: 0.46, scaleRatio: 0.044, idPrefix: 'preset-text' },
      { text: '18 cm', xRatio: 0.638, yRatio: 0.575, scaleRatio: 0.054, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'honey-bakery',
    elements: [
      { svgFile: '/templates/frames/cat-bakery-stall.svg', aspectHeight: 176 / 280, xRatio: 0.08, yRatio: 0.236, scaleRatio: 0.84, idPrefix: 'preset-bakery' },
      { svgFile: '/parts/accents/accent-cat-toast.svg', aspectHeight: 1, xRatio: 0.183, yRatio: 0.455, scaleRatio: 0.214, idPrefix: 'preset-toast' },
      { text: 'ねこ食パン', xRatio: 0.635, yRatio: 0.512, scaleRatio: 0.051, idPrefix: 'preset-text' },
      { text: '120 G', xRatio: 0.635, yRatio: 0.629, scaleRatio: 0.054, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'star-post-inbox',
    elements: [
      { svgFile: '/templates/buttons/cat-star-post.svg', aspectHeight: 128 / 280, xRatio: 0.08, yRatio: 0.308, scaleRatio: 0.84, idPrefix: 'preset-post' },
      { text: '受信箱', xRatio: 0.533, yRatio: 0.518, scaleRatio: 0.065, idPrefix: 'preset-text' },
      { text: '3', xRatio: 0.794, yRatio: 0.518, scaleRatio: 0.06, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'starlight-save',
    elements: [
      { svgFile: '/templates/frames/cat-moon-save.svg', aspectHeight: 128 / 280, xRatio: 0.08, yRatio: 0.308, scaleRatio: 0.84, idPrefix: 'preset-starlight' },
      { text: 'セーブ 01', xRatio: 0.62, yRatio: 0.467, scaleRatio: 0.055, idPrefix: 'preset-text' },
      { text: '星降る丘', xRatio: 0.62, yRatio: 0.554, scaleRatio: 0.041, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'cat-trail-quest',
    elements: [
      { svgFile: '/templates/frames/cat-trail-journal.svg', aspectHeight: 158 / 256, xRatio: 0.12, yRatio: 0.27, scaleRatio: 0.76, idPrefix: 'preset-trail' },
      { text: '足あと探し', xRatio: 0.575, yRatio: 0.475, scaleRatio: 0.047, idPrefix: 'preset-text' },
      { text: '2 / 5', xRatio: 0.575, yRatio: 0.552, scaleRatio: 0.037, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'winter-cafe-menu',
    elements: [
      { svgFile: '/templates/buttons/cat-cocoa-button.svg', aspectHeight: 180 / 256, xRatio: 0.1, yRatio: 0.18, scaleRatio: 0.8, idPrefix: 'preset-cafe' },
      { text: '冬ねこカフェ', xRatio: 0.5, yRatio: 0.50, scaleRatio: 0.045, idPrefix: 'preset-text' },
      { text: 'ひとやすみ', xRatio: 0.5, yRatio: 0.59, scaleRatio: 0.03, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'winter-gift-notice',
    elements: [
      { svgFile: '/templates/frames/cat-winter-postcard.svg', aspectHeight: 180 / 256, xRatio: 0.1, yRatio: 0.2, scaleRatio: 0.8, idPrefix: 'preset-winter-gift' },
      { text: '冬の贈りもの', xRatio: 0.5, yRatio: 0.44, scaleRatio: 0.045, idPrefix: 'preset-text' },
      { text: '受け取る', xRatio: 0.5, yRatio: 0.57, scaleRatio: 0.035, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'christmas-greeting',
    elements: [
      { svgFile: '/templates/frames/cat-christmas-wreath.svg', aspectHeight: 1, xRatio: 0.12, yRatio: 0.08, scaleRatio: 0.76, idPrefix: 'preset-christmas' },
      { text: 'Merry Christmas', xRatio: 0.5, yRatio: 0.46, scaleRatio: 0.043, idPrefix: 'preset-text' },
      { text: 'にゃんこからの贈りもの', xRatio: 0.5, yRatio: 0.54, scaleRatio: 0.028, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'mail-notice',
    elements: [
      { svgFile: '/templates/frames/cat-envelope-card.svg', aspectHeight: 180 / 256, xRatio: 0.1, yRatio: 0.2, scaleRatio: 0.8, idPrefix: 'preset-mail' },
      { text: 'お手紙が届いたよ', xRatio: 0.5, yRatio: 0.45, scaleRatio: 0.04, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'reward-notice',
    elements: [
      { svgFile: '/templates/frames/paw-reward-card.svg', aspectHeight: 180 / 256, xRatio: 0.1, yRatio: 0.2, scaleRatio: 0.8, idPrefix: 'preset-reward' },
      { text: 'ごほうび！', xRatio: 0.5, yRatio: 0.49, scaleRatio: 0.05, idPrefix: 'preset-text' },
      { text: '+100', xRatio: 0.5, yRatio: 0.63, scaleRatio: 0.065, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'rpg-hp-bar',
    elements: [
      { svgFile: '/templates/collections/honey/gauge.svg', aspectHeight: 94 / 265, xRatio: 0.08, yRatio: 0.32, scaleRatio: 0.84, idPrefix: 'preset-gauge' },
      { text: '70 / 100', xRatio: 0.68, yRatio: 0.515, scaleRatio: 0.035, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'dialog-window',
    elements: [
      { svgFile: '/templates/collections/honey/frame.svg', aspectHeight: 176 / 256, xRatio: 0.1, yRatio: 0.2, scaleRatio: 0.8, idPrefix: 'preset-frame' },
      { text: 'こんにちは！', xRatio: 0.5, yRatio: 0.51, scaleRatio: 0.045, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'skill-button',
    elements: [
      { svgFile: '/templates/collections/peach/button.svg', aspectHeight: 194 / 256, xRatio: 0.14, yRatio: 0.2, scaleRatio: 0.72, idPrefix: 'preset-button' },
      { text: 'スキル', xRatio: 0.5, yRatio: 0.584, scaleRatio: 0.043, idPrefix: 'preset-text' },
    ],
  },
  {
    id: 'icon-frame',
    elements: [
      { svgFile: '/templates/collections/strawberry/avatar.svg', aspectHeight: 204 / 256, xRatio: 0.1, yRatio: 0.18, scaleRatio: 0.8, idPrefix: 'preset-iconframe' },
    ],
  },
];

export const actionStates = ['normal', 'pressed', 'disabled'] as const;
export type ActionState = (typeof actionStates)[number];

const actions = [
  { id: 'claim', ja: '受け取る', en: 'Claim' },
  { id: 'claim-all', ja: '一括受取', en: 'Claim All' },
  { id: 'buy', ja: '購入', en: 'Buy' },
  { id: 'equip', ja: '装備', en: 'Equip' },
  { id: 'flag', ja: '出発', en: 'Depart' },
] as const;

// The moving face and its contents share this offset in the 280 × 100 artwork.
export function pressOffset(state: ActionState): number {
  return state === 'pressed' ? 6 : 0;
}
export function actionPresets(state: ActionState, language: 'ja' | 'en'): (UIPreset & { label: string })[] {
  const unit = 0.003;
  const centerY = 0.35 + (45 + pressOffset(state)) * unit;
  return actions.map(action => ({
    id: `action-${action.id}-${state}`,
    label: action[language],
    actionState: state,
    elements: [
      { svgFile: `/templates/buttons/action-${state}.svg`, aspectHeight: 100 / 280, xRatio: 0.08, yRatio: 0.35, scaleRatio: 280 * unit, idPrefix: 'preset-button' },
      { svgFile: `/parts/accents/accent-${action.id}.svg`, aspectHeight: 1, xRatio: 0.08 + 20 * unit, yRatio: centerY - 27 * unit, scaleRatio: 54 * unit, idPrefix: 'preset-action' },
      { text: action[language], xRatio: 0.08 + 151 * unit, yRatio: centerY, scaleRatio: 24 * unit, idPrefix: 'preset-text' },
    ],
  }));
}

// Catalog consumers need every stable ID, including states hidden by the shelf selector.
export const uiPresets: UIPreset[] = [
  ...standardPresets,
  ...actionStates.flatMap(state => actionPresets(state, 'ja')),
];
