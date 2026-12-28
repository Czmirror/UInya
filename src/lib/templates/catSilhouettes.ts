// Lists the classic and rounded single-color cat silhouettes for the editor.
export interface CatSilhouette {
  id: string;
  name: string;
  nameJa: string;
  svgFile: string;
}

/**
 * 猫シルエット定義
 * - 完成済みの単体素材として扱う
 * - SVGファイルは static/silhouettes/ に配置
 */
export const catSilhouettes: CatSilhouette[] = [
  { id: 'cat-reading-map', name: 'Map-Reading Cat', nameJa: '地図を読む猫', svgFile: '/silhouettes/cat-reading-map.svg' },
  { id: 'cat-cocoa-hug', name: 'Cocoa Hugging Cat', nameJa: 'ココアを抱っこする猫', svgFile: '/silhouettes/cat-cocoa-hug.svg' },
  { id: 'cat-gift-peek', name: 'Gift Box Peeking Cat', nameJa: 'プレゼントからひょっこり猫', svgFile: '/silhouettes/cat-gift-peek.svg' },
  { id: 'cat-santa-sit', name: 'Sitting Santa Cat', nameJa: 'サンタ帽のおすわり猫', svgFile: '/silhouettes/cat-santa-sit.svg' },
  { id: 'cat-side-sit-soft', name: 'Side Sitting Cat', nameJa: '横向きおすわり猫', svgFile: '/silhouettes/cat-side-sit-soft.svg' },
  { id: 'cat-wave-soft', name: 'Waving Cat', nameJa: 'おててを上げる猫', svgFile: '/silhouettes/cat-wave-soft.svg' },
  {
    id: 'cat-face',
    name: 'Cat Face',
    nameJa: '猫顔シルエット',
    svgFile: '/silhouettes/cat-face.svg'
  },
  {
    id: 'cat-sit',
    name: 'Sitting Cat',
    nameJa: '座り猫',
    svgFile: '/silhouettes/cat-sit.svg'
  },
  {
    id: 'cat-walk',
    name: 'Walking Cat',
    nameJa: '歩き猫',
    svgFile: '/silhouettes/cat-walk.svg'
  },
  {
    id: 'cat-loaf',
    name: 'Cat Loaf',
    nameJa: '香箱猫',
    svgFile: '/silhouettes/cat-loaf.svg'
  },
  {
    id: 'cat-sleep',
    name: 'Sleeping Cat',
    nameJa: '眠り猫',
    svgFile: '/silhouettes/cat-sleep.svg'
  },
  {
    id: 'cat-stretching',
    name: 'Stretching Cat',
    nameJa: '伸び猫',
    svgFile: '/silhouettes/cat-stretching.svg'
  },
  {
    id: 'cat-grooming',
    name: 'Grooming Cat',
    nameJa: '毛づくろい猫',
    svgFile: '/silhouettes/cat-grooming.svg'
  },
  {
    id: 'cat-laying',
    name: 'Laying Cat',
    nameJa: '寝そべり猫',
    svgFile: '/silhouettes/cat-laying.svg'
  },
  {
    id: 'cat-looking-back',
    name: 'Looking Back Cat',
    nameJa: '振り向き猫',
    svgFile: '/silhouettes/cat-looking-back.svg'
  },
  {
    id: 'cat-looking-up',
    name: 'Looking Up Cat',
    nameJa: '見上げ猫',
    svgFile: '/silhouettes/cat-looking-up.svg'
  },
  {
    id: 'cat-rolling',
    name: 'Rolling Cat',
    nameJa: 'ゴロゴロ猫',
    svgFile: '/silhouettes/cat-rolling.svg'
  },
  {
    id: 'cat-tailwrap',
    name: 'Tail Wrap Cat',
    nameJa: 'しっぽ巻き猫',
    svgFile: '/silhouettes/cat-tailwrap.svg'
  },
  {
    id: 'cat-running',
    name: 'Running Cat',
    nameJa: '走り猫',
    svgFile: '/silhouettes/cat-running.svg'
  }
];

export const roundCatSilhouettes: CatSilhouette[] = [
  { id: 'cat-carrying-flag', name: 'Flag-Carrying Kitten', nameJa: '旗を持つ子猫', svgFile: '/silhouettes/cat-carrying-flag.svg' },
  { id: 'round-tap', name: 'Button Tap Kitten', nameJa: 'ボタンを押す子猫', svgFile: '/silhouettes/round-tap.svg' },
  { id: 'round-check', name: 'Checkmark Kitten', nameJa: 'チェックを抱く子猫', svgFile: '/silhouettes/round-check.svg' },
  { id: 'round-prize', name: 'Gift-Hugging Kitten', nameJa: '贈りものを抱く子猫', svgFile: '/silhouettes/round-prize.svg' },
  { id: 'round-beckon', name: 'Beckoning Kitten', nameJa: '福を招く子猫', svgFile: '/silhouettes/round-beckon.svg' },
  { id: 'round-catch', name: 'Lucky Angler Kitten', nameJa: '大漁こねこ', svgFile: '/silhouettes/round-catch.svg' },
  { id: 'round-baguette', name: 'Baguette Kitten', nameJa: 'バゲットを抱く子猫', svgFile: '/silhouettes/round-baguette.svg' },
  { id: 'round-post-cat', name: 'Courier Kitten', nameJa: 'お届け子猫', svgFile: '/silhouettes/round-post-cat.svg' },
  { id: 'round-star-hug', name: 'Star-Hugging Kitten', nameJa: '星を抱く子猫', svgFile: '/silhouettes/round-star-hug.svg' },
  { id: 'round-crown', name: 'Royal Kitten', nameJa: '王冠の子猫', svgFile: '/silhouettes/round-crown.svg' },
  { id: 'round-wizard', name: 'Wizard Kitten', nameJa: '魔法使いの子猫', svgFile: '/silhouettes/round-wizard.svg' },
  { id: 'round-loaf', name: 'Loaf Kitten', nameJa: '香箱座り', svgFile: '/silhouettes/round-loaf.svg' },
  { id: 'round-sleep', name: 'Curled-up Kitten', nameJa: '丸まって眠る', svgFile: '/silhouettes/round-sleep.svg' },
  { id: 'round-stretch', name: 'Stretching Kitten', nameJa: 'のび', svgFile: '/silhouettes/round-stretch.svg' },
  { id: 'round-peek', name: 'Peeking Kitten', nameJa: 'ひょっこり', svgFile: '/silhouettes/round-peek.svg' },
];
