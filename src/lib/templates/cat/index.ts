// Defines the editor’s SVG template collections and the starting shelf.
import type { CatTemplate } from '$lib/types/ui';

const classicTemplates: CatTemplate[] = [
  {
    id: 'paw-button',
    name: 'Paw Button',
    nameJa: '肉球ボタン',
    category: 'button',
    svgFile: '/templates/buttons/paw-button.svg',
    thumbnail: '/templates/buttons/paw-button.svg',
    description: '丸いボタンに肉球の凹凸をSVGで表現したかわいいUIボタン'
  },
  {
    id: 'cat-ear-frame',
    name: 'Cat Ear Frame',
    nameJa: '猫耳フレーム',
    category: 'frame',
    svgFile: '/templates/frames/cat-ear-frame.svg',
    thumbnail: '/templates/frames/cat-ear-frame.svg',
    description: 'ダイアログやウィンドウ枠に猫耳がついたデザインフレーム'
  },
  {
    id: 'tail-gauge',
    name: 'Tail Gauge',
    nameJa: 'しっぽゲージ',
    category: 'gauge',
    svgFile: '/templates/gauges/tail-gauge.svg',
    thumbnail: '/templates/gauges/tail-gauge.svg',
    description: 'HPバーやMPバーがしっぽの形をしたゲージUI'
  },
  {
    id: 'whisker-textbox',
    name: 'Whisker Textbox',
    nameJa: 'ひげテキストボックス',
    category: 'textbox',
    svgFile: '/templates/text/whisker-textbox.svg',
    thumbnail: '/templates/text/whisker-textbox.svg',
    description: 'ひげが装飾として付いた入力欄風のテキストボックス'
  },
  {
    id: 'cat-icon-frame',
    name: 'Cat Icon Frame',
    nameJa: 'にゃんこアイコンフレーム',
    category: 'icon',
    svgFile: '/templates/icons/cat-icon-frame.svg',
    thumbnail: '/templates/icons/cat-icon-frame.svg',
    description: 'キャラクターアイコン用の猫耳付き丸フレーム'
  }
];

const collectionIds = ['strawberry', 'honey', 'peach'] as const;
type NewCollection = (typeof collectionIds)[number];

export const templateCollectionIds = ['featured', ...collectionIds, 'classic'] as const;
export type TemplateCollection = (typeof templateCollectionIds)[number];

const designs = {
  strawberry: [
    ['Paw Button', '肉球ボタン'], ['Strawberry Cat Frame', 'いちご猫耳フレーム'],
    ['Paw Tail Gauge', '肉球しっぽゲージ'], ['Strawberry Whisker Box', 'いちごひげ入力欄'],
    ['Calico Avatar Frame', '三毛猫アバターフレーム'],
  ],
  honey: [
    ['Calico Action Button', '三毛猫ボタン'], ['Honey Cat Dialog', 'はちみつ猫耳ダイアログ'],
    ['Honey Tail Gauge', 'はちみつしっぽゲージ'], ['Honey Whisker Box', 'はちみつひげ入力欄'],
    ['Honey Avatar Frame', 'はちみつアバターフレーム'],
  ],
  peach: [
    ['Peach Cat Button', 'もも猫ボタン'], ['Peach Whisker Frame', 'ももひげフレーム'],
    ['Striped Tail Gauge', 'しましっぽゲージ'], ['Bell Whisker Box', '鈴つきひげ入力欄'],
    ['Peach Avatar Frame', 'ももアバターフレーム'],
  ],
} as const;

const templateKinds = [
  ['button', 'button'], ['frame', 'frame'], ['gauge', 'gauge'],
  ['textbox', 'textbox'], ['avatar', 'icon'],
] as const;

// Each theme keeps its existing designs and adds a second choice per generated UI purpose.
const additionalDesigns = {
  honey: [
    ['peek-button', 'button', 'Peeking Calico Button', 'のぞき三毛ねこボタン'],
    ['keepsake-frame', 'frame', 'Honey Keepsake Frame', 'はちみつねこのメモフレーム'],
    ['charm-icon', 'icon', 'Cat Bell Badge', 'ねこ鈴バッジ'],
  ],
  peach: [
    ['peek-button', 'button', 'Winking Peach Button', 'ウインクももねこボタン'],
    ['keepsake-frame', 'frame', 'Peach Heart Frame', 'ももねこのハートフレーム'],
    ['charm-icon', 'icon', 'Heart Paw Badge', 'ハート肉球バッジ'],
  ],
  strawberry: [
    ['peek-button', 'button', 'Playful Strawberry Button', 'ごきげんいちごねこボタン'],
    ['keepsake-frame', 'frame', 'Strawberry Ribbon Frame', 'いちごねこのリボンフレーム'],
    ['charm-icon', 'icon', 'Cat Fish Badge', 'ねこおさかなバッジ'],
  ],
} as const;

/** Builds shelf entries whose preview and editable SVG refer to the same asset. */
function collectionTemplates(collection: NewCollection): CatTemplate[] {
  const original = templateKinds.map(([file, category], index) => {
    const [name, nameJa] = designs[collection][index];
    const svgFile = `/templates/collections/${collection}/${file}.svg`;
    return { id: `${collection}-${file}`, name, nameJa, category, svgFile, thumbnail: svgFile, description: '' };
  });
  const additions = additionalDesigns[collection].map(([file, category, name, nameJa]) => {
    const svgFile = `/templates/collections/${collection}/${file}.svg`;
    return { id: `${collection}-${file}`, name, nameJa, category, svgFile, thumbnail: svgFile, description: '' };
  });
  return [...original, ...additions];
}

const strawberryTemplates = collectionTemplates('strawberry');
const honeyTemplates = collectionTemplates('honey');

// Keep the calico avatar as the final card on the featured shelf.
const rewardCard: CatTemplate = {
  id: 'paw-reward-card', name: 'Paw Reward Card', nameJa: '肉球のごほうびカード',
  category: 'frame', svgFile: '/templates/frames/paw-reward-card.svg',
  thumbnail: '/templates/frames/paw-reward-card.svg', description: '',
};

const envelopeCard: CatTemplate = {
  id: 'cat-envelope-card', name: 'Cat Envelope Card', nameJa: 'ねこ封筒カード',
  category: 'frame', svgFile: '/templates/frames/cat-envelope-card.svg',
  thumbnail: '/templates/frames/cat-envelope-card.svg', description: '',
};

const christmasWreath: CatTemplate = {
  id: 'cat-christmas-wreath', name: 'Cat Christmas Wreath', nameJa: 'ねこ耳のクリスマスリース',
  category: 'frame', svgFile: '/templates/frames/cat-christmas-wreath.svg',
  thumbnail: '/templates/frames/cat-christmas-wreath.svg', description: '',
};

const holidayTemplates: CatTemplate[] = [
  { id: 'cat-cocoa-button', name: 'Cozy Cocoa Button', nameJa: 'ほっとココアのねこボタン', category: 'button', svgFile: '/templates/buttons/cat-cocoa-button.svg', thumbnail: '/templates/buttons/cat-cocoa-button.svg', description: '' },
  { id: 'cat-holiday-gift', name: 'Holiday Gift Cat Button', nameJa: '贈りものねこボタン', category: 'button', svgFile: '/templates/buttons/cat-holiday-gift.svg', thumbnail: '/templates/buttons/cat-holiday-gift.svg', description: '' },
  { id: 'cat-winter-postcard', name: 'Winter Cat Postcard', nameJa: '冬ねこのポストカード', category: 'frame', svgFile: '/templates/frames/cat-winter-postcard.svg', thumbnail: '/templates/frames/cat-winter-postcard.svg', description: '' },
];

const adventureGauges: CatTemplate[] = [
  { id: 'hero-cat-health', name: 'Hero Cat Health Bar', nameJa: '勇者ねこの体力ゲージ', category: 'gauge', svgFile: '/templates/gauges/hero-cat-health.svg', thumbnail: '/templates/gauges/hero-cat-health.svg', description: '' },
  { id: 'paw-coin-counter', name: 'Paw Coin Counter', nameJa: '肉球コインカウンター', category: 'gauge', svgFile: '/templates/gauges/paw-coin-counter.svg', thumbnail: '/templates/gauges/paw-coin-counter.svg', description: '' },
];

export const featuredTemplates: CatTemplate[] = [
  ...(['normal', 'pressed', 'disabled'] as const).map((state): CatTemplate => ({
    id: `action-${state}`,
    name: `Action Button (${state})`,
    nameJa: `ねこボタン（${{ normal: '通常', pressed: '押下', disabled: '無効' }[state]}）`,
    category: 'button', svgFile: `/templates/buttons/action-${state}.svg`,
    thumbnail: `/templates/buttons/action-${state}.svg`, description: '',
  })),
  {
    id: 'cat-status', name: 'Kitten Status Frame', nameJa: 'ねこの状態ラベル枠',
    category: 'frame', svgFile: '/templates/frames/cat-status.svg',
    thumbnail: '/templates/frames/cat-status.svg', description: '',
  },
  {
    id: 'cat-daily', name: 'Triple Reward Frame', nameJa: 'ねこの三連報酬枠',
    category: 'frame', svgFile: '/templates/frames/cat-daily.svg',
    thumbnail: '/templates/frames/cat-daily.svg', description: '',
  },
  {
    id: 'cat-ema', name: 'Plum Blossom Ema', nameJa: '梅結びの絵馬',
    category: 'frame', svgFile: '/templates/frames/cat-ema.svg',
    thumbnail: '/templates/frames/cat-ema.svg', description: '',
  },
  {
    id: 'cat-catch', name: 'Kitten Catch Card', nameJa: 'ねこの釣果カード',
    category: 'frame', svgFile: '/templates/frames/cat-catch.svg',
    thumbnail: '/templates/frames/cat-catch.svg', description: '',
  },
  {
    id: 'cat-bakery-stall', name: 'Honey Bakery Card', nameJa: 'はちみつベーカリーの商品カード',
    category: 'frame', svgFile: '/templates/frames/cat-bakery-stall.svg',
    thumbnail: '/templates/frames/cat-bakery-stall.svg', description: '',
  },
  {
    id: 'cat-star-post', name: 'Star Cat Inbox Button', nameJa: '星ねこの受信箱ボタン',
    category: 'button', svgFile: '/templates/buttons/cat-star-post.svg',
    thumbnail: '/templates/buttons/cat-star-post.svg', description: '',
  },
  {
    id: 'cat-moon-save', name: 'Moon Kitten Save Frame', nameJa: '三日月ねこのセーブ枠',
    category: 'frame', svgFile: '/templates/frames/cat-moon-save.svg',
    thumbnail: '/templates/frames/cat-moon-save.svg', description: '',
  },
  {
    id: 'cat-trail-signpost', name: 'Cat Trail Signpost', nameJa: 'ねこの道しるべ',
    category: 'frame', svgFile: '/templates/frames/cat-trail-signpost.svg',
    thumbnail: '/templates/frames/cat-trail-signpost.svg', description: '',
  },
  {
    id: 'cat-trail-journal', name: 'Cat Trail Journal', nameJa: 'ねこ足あとのクエスト手帳',
    category: 'frame', svgFile: '/templates/frames/cat-trail-journal.svg',
    thumbnail: '/templates/frames/cat-trail-journal.svg', description: '',
  },
  ...adventureGauges,
  ...holidayTemplates,
  christmasWreath,
  envelopeCard,
  rewardCard,
  ...honeyTemplates.filter(template => template.category !== 'icon'),
  ...strawberryTemplates.filter(template => template.id === 'strawberry-avatar'),
];

export const templateCollections: Record<TemplateCollection, CatTemplate[]> = {
  featured: featuredTemplates,
  strawberry: strawberryTemplates,
  honey: honeyTemplates,
  peach: collectionTemplates('peach'),
  classic: classicTemplates,
};

export const templateCategories = [
  { id: 'button', label: 'ボタン', emoji: '🐾' },
  { id: 'frame', label: 'フレーム', emoji: '🖼️' },
  { id: 'gauge', label: 'ゲージ', emoji: '📊' },
  { id: 'icon', label: 'アイコン', emoji: '😺' },
  { id: 'textbox', label: 'テキスト', emoji: '✍️' }
] as const;
