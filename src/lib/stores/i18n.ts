// Defines the editor labels and locale store used by the Svelte interface.
import { writable, derived } from 'svelte/store';

export type Locale = 'ja' | 'en';

const STORAGE_KEY = 'uinya-locale';

function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'ja';
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'ja' || saved === 'en') return saved;
  const nav = navigator.language ?? '';
  return nav.startsWith('ja') ? 'ja' : 'en';
}

export const locale = writable<Locale>('ja');

/** Initialize locale from localStorage / navigator (call in onMount) */
export function initLocale() {
  const detected = detectLocale();
  locale.set(detected);
}

export function setLocale(l: Locale) {
  locale.set(l);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, l);
  }
}

// ── 辞書 ──

const dict = {
  ja: {
    // Header / welcome
    subtitle: 'ねこの仕立て台',
    welcomeTitle: 'かわいい猫ゲームUIを作ろう',
    welcomeSub: 'テンプレートを選ぶか、空のキャンバスで始めましょう',
    welcomeSkip: 'スキップ — 空のキャンバスで始める',

    // Tabs
    templates: 'テンプレート',
    parts: 'パーツ',
    presetUi: '用途別UI',
    all: 'すべて',

    // Template panel
    templateHeader: 'ねこ素材棚',
    templateCollections: '素材のコレクション',
    'collection.featured': 'おすすめ',
    'collection.strawberry': 'いちご',
    'collection.honey': 'はちみつ',
    'collection.peach': 'もも',
    'collection.classic': 'クラシック',
    silhouetteSeries: 'シルエットのシリーズ',
    silhouetteRound: 'ころん猫',
    partsHeader: '🐱 パーツ',
    presetHeader: '🎮 用途別UI',
    presetDesc: '1クリックで完成UIをキャンバスに追加',
    noTemplates: 'テンプレートがありません',
    noParts: 'パーツがありません',

    // Toolbar
    add: '追加:',
    addRect: '矩形を追加',
    addRoundedRect: '角丸矩形を追加',
    addCircle: '円を追加',
    addText: 'テキストを追加',
    addLine: 'ラインを追加',
    addBezier: 'ベジエ曲線を追加',
    undo: '元に戻す',
    redo: 'やり直す',
    group: 'グループ化',
    ungroup: 'グループ解除',
    bringToFront: '最前面へ',
    bringForward: '前面へ',
    sendBackwards: '背面へ',
    sendToBack: '最背面へ',
    flipX: '水平反転',
    flipY: '垂直反転',
    grid: 'グリッド',
    snap: 'スナップ',
    generationControls: '猫素材の生成',
    generationPurpose: '追加する素材',
    'generationPurpose.auto': 'おまかせ',
    'generationPurpose.face': '猫の顔',
    'generationPurpose.button': 'ボタン',
    'generationPurpose.frame': 'フレーム',
    'generationPurpose.icon': 'アイコン',
    generationRemakeTarget: '作り直す対象',
    randomCatUI: '別の案を追加',
    randomCatUIHelp: '今ある素材を残して、猫素材棚から別の案を追加します。',
    shuffleCatUIHelp: '直前に生成した案だけを差し替えます。手動で置いた素材は残ります。',
    generationHint: '用途の選択は次の追加に適用します。作り直しは直前の案の用途を保ちます。',
    generationFailed: '素材を読み込めませんでした。元の案は残っています。',
    shuffleCatUI: '直前の案を作り直す',
    deleteSelected: '選択を削除',
    clearAll: '全消去',
    saveCanvas: '保存',
    loadCanvas: '読み込み',
    clearSave: '保存削除',
    saveSuccess: '保存しました',
    saveFailed: '保存に失敗しました',
    loadSuccess: '読み込みました',
    loadFailed: '読み込みに失敗しました',
    loadNoData: '保存データがありません',
    clearSaveSuccess: '保存データを削除しました',
    clearSaveFailed: '削除に失敗しました',

    // Properties panel
    properties: 'プロパティ',
    bgColor: '背景色',
    selectPrompt: '図形またはテンプレートを選択してください',
    fill: '塗り色',
    strokeColor: '線の色',
    strokeWidth: '線の太さ',
    borderRadius: '角丸',
    opacity: '透明度',
    shadow: '影',
    shadowColor: '影の色',
    blur: 'ぼかし',
    xOffset: 'X オフセット',
    yOffset: 'Y オフセット',

    // Font
    fontFamily: 'フォント',

    // Export
    exportWidth: '書き出し幅（px）',
    exportHeight: '書き出し高さ（px）',
    exportSizeError: '幅と高さを{min}〜{max}pxの整数で入力してください。',
    transparentPng: '透過PNG',

    // Context menu
    delete: '削除',

    // Part categories
    'cat.face': '顔',
    'cat.body': '胴体',
    'cat.marking': '毛柄・頬',
    'cat.ear': '耳',
    'cat.eye': '目',
    'cat.nose': '鼻',
    'cat.mouth': '口',
    'cat.paw': '肉球',
    'cat.tail': 'しっぽ',
    'cat.whisker': 'ひげ',
    'cat.expression': '表情',
    'cat.accent': 'アクセント',

    // Template categories
    'tpl.button': 'ボタン',
    'tpl.frame': 'フレーム',
    'tpl.gauge': 'ゲージ',
    'tpl.icon': 'アイコン',
    'tpl.textbox': 'テキスト',

    // Part names
    'part.face-round-basic': 'まる顔（ベーシック）',
    'part.face-round-soft': 'まる顔（ソフト）',
    'part.ear-point-left': 'とがり耳（左）',
    'part.ear-point-right': 'とがり耳（右）',
    'part.ear-round-left': 'まる耳（左）',
    'part.ear-round-right': 'まる耳（右）',
    'part.eye-dot': 'まんまる目',
    'part.eye-sleep': 'おやすみ目',
    'part.eye-angry': 'おこり目',
    'part.eye-happy': 'にこにこ目',
    'part.nose-triangle': 'さんかく鼻',
    'part.nose-heart': 'ハート鼻',
    'part.mouth-flat': 'まっすぐ口',
    'part.mouth-smile': 'にっこり口',
    'part.mouth-cat': 'にゃんこ口',
    'part.paw-simple': 'シンプル肉球',
    'part.tail-curve': 'カーブしっぽ',
    'part.tail-up': 'ぴんとしっぽ',
    'part.whisker-left': 'ひげ（左）',
    'part.whisker-right': 'ひげ（右）',
    'part.whisker-pair': 'ひげ',

    // Expression parts
    'part.expression-happy': 'にっこり',
    'part.expression-sleepy': 'ねむい',
    'part.expression-surprised': 'びっくり',
    'part.expression-angry': 'おこり',
    'part.expression-crying': 'ないてる',
    'part.expression-smug': 'どや顔',

    // Accent parts
    'part.accent-star': '星',
    'part.accent-heart': 'ハート',
    'part.accent-rainbow': '虹',
    'part.accent-cloud': '雲',
    'part.accent-sparkle': 'きらきら',
    'part.accent-moon': '月',

    // Template names
    'tpl.paw-button': '肉球ボタン',
    'tpl.cat-ear-frame': '猫耳フレーム',
    'tpl.tail-gauge': 'しっぽゲージ',
    'tpl.whisker-textbox': 'ひげテキストボックス',
    'tpl.cat-icon-frame': 'にゃんこアイコンフレーム',

    // Template descriptions
    'tplDesc.paw-button': '丸いボタンに肉球の凹凸をSVGで表現したかわいいUIボタン',
    'tplDesc.cat-ear-frame': 'ダイアログやウィンドウ枠に猫耳がついたデザインフレーム',
    'tplDesc.tail-gauge': 'HPバーやMPバーがしっぽの形をしたゲージUI',
    'tplDesc.whisker-textbox': 'ひげが装飾として付いた入力欄風のテキストボックス',
    'tplDesc.cat-icon-frame': 'キャラクターアイコン用の猫耳付き丸フレーム',

    // Preset names
    'preset.lucky-shrine': '招き猫のおみくじ',
    'presetDesc.lucky-shrine': '見出しと運勢を書き換えられる絵馬',
    'preset.kitten-fishing': 'ねこの釣果記録',
    'presetDesc.kitten-fishing': '釣った魚の名前とサイズを編集できます',
    'preset.honey-bakery': 'ねこパン屋の値札',
    'presetDesc.honey-bakery': 'パンの絵を動かせて、商品名と価格も編集できます',
    'preset.star-post-inbox': '星ねこ郵便の受信箱',
    'presetDesc.star-post-inbox': '見出しと未読数を編集できる配達ねこのボタン',
    'preset.starlight-save': '星空のセーブスロット',
    'presetDesc.starlight-save': '三日月ねこの枠と編集できるセーブ番号・地名',
    'preset.cat-trail-quest': '足あと探しのクエスト',
    'presetDesc.cat-trail-quest': 'クエスト手帳と編集できる見出し・進捗',
    'preset.winter-cafe-menu': '冬ねこの休憩メニュー',
    'presetDesc.winter-cafe-menu': 'ねこ耳ココアと編集できるカフェの案内',
    'preset.winter-gift-notice': '冬のプレゼント通知',
    'presetDesc.winter-gift-notice': '冬ねこカードと編集できる贈りものメッセージ',
    'preset.christmas-greeting': 'クリスマスのごあいさつ',
    'presetDesc.christmas-greeting': 'ねこ耳リースと編集できるメッセージ',
    'preset.mail-notice': 'お手紙通知',
    'presetDesc.mail-notice': 'ねこ封筒と編集できる通知ラベル',
    'preset.reward-notice': 'ごほうび通知',
    'presetDesc.reward-notice': '肉球カードと編集できるごほうびラベル',
    'preset.rpg-hp-bar': 'RPG HPバー',
    'preset.dialog-window': '会話ウィンドウ',
    'preset.skill-button': 'スキルボタン',
    'preset.icon-frame': 'アイコンフレーム',

    // Preset descriptions
    'presetDesc.rpg-hp-bar': '残量が見えるしっぽゲージ',
    'presetDesc.dialog-window': '文字を置ける猫耳ダイアログ',
    'presetDesc.skill-button': 'ラベルを変えられるもも猫ボタン',
    'presetDesc.icon-frame': '三毛猫がのぞくアバター枠',

    // Silhouettes
    silhouettes: 'シルエット',
    silhouetteHeader: '🐈\u200D⬛ シルエット',
    silhouetteDesc: '完成済みの猫シルエット素材',
    noSilhouettes: 'シルエットがありません',
    'sil.cat-face': '猫顔シルエット',
    'sil.cat-sit': '座り猫',
    'sil.cat-walk': '歩き猫',
    'sil.cat-loaf': '香箱猫',
    'sil.cat-sleep': '眠り猫',
    'sil.cat-stretching': '伸び猫',
    'sil.cat-grooming': '毛づくろい猫',
    'sil.cat-laying': '寝そべり猫',
    'sil.cat-looking-back': '振り向き猫',
    'sil.cat-looking-up': '見上げ猫',
    'sil.cat-rolling': 'ゴロゴロ猫',
    'sil.cat-tailwrap': 'しっぽ巻き猫',
    'sil.cat-running': '走り猫',
  },
  en: {
    subtitle: 'Cat UI Workshop',
    welcomeTitle: 'Create cute cat game UI',
    welcomeSub: 'Pick a template or start from scratch',
    welcomeSkip: 'Skip — start with empty canvas',

    templates: 'Templates',
    parts: 'Parts',
    presetUi: 'Preset UI',
    all: 'All',

    templateHeader: 'Cat Asset Shelf',
    templateCollections: 'Template collections',
    'collection.featured': 'Featured',
    'collection.strawberry': 'Strawberry',
    'collection.honey': 'Honey',
    'collection.peach': 'Peach',
    'collection.classic': 'Classic',
    silhouetteSeries: 'Silhouette series',
    silhouetteRound: 'Round Kittens',
    partsHeader: '🐱 Parts',
    presetHeader: '🎮 Preset UI',
    presetDesc: 'Add a ready-made UI to canvas with one click',
    noTemplates: 'No templates found',
    noParts: 'No parts found',

    add: 'Add:',
    addRect: 'Add Rectangle',
    addRoundedRect: 'Add Rounded Rect',
    addCircle: 'Add Circle',
    addText: 'Add Text',
    addLine: 'Add Line',
    addBezier: 'Add Bezier Curve',
    undo: 'Undo',
    redo: 'Redo',
    group: 'Group',
    ungroup: 'Ungroup',
    bringToFront: 'Bring to Front',
    bringForward: 'Bring Forward',
    sendBackwards: 'Send Backwards',
    sendToBack: 'Send to Back',
    flipX: 'Flip Horizontal',
    flipY: 'Flip Vertical',
    grid: 'Grid',
    snap: 'Snap',
    generationControls: 'Generate cat artwork',
    generationPurpose: 'Artwork to add',
    'generationPurpose.auto': 'Surprise me',
    'generationPurpose.face': 'Cat face',
    'generationPurpose.button': 'Button',
    'generationPurpose.frame': 'Frame',
    'generationPurpose.icon': 'Icon',
    generationRemakeTarget: 'Remake target',
    randomCatUI: 'Add another design',
    randomCatUIHelp: 'Add a design from the cat collection while keeping existing artwork.',
    shuffleCatUIHelp: 'Replace only the last generated design. Manually placed artwork stays.',
    generationHint: 'The choice applies to the next addition. Remake keeps the last design’s purpose.',
    generationFailed: 'Could not load the artwork. Your previous design is unchanged.',
    shuffleCatUI: 'Remake last design',
    deleteSelected: 'Delete Selected',
    clearAll: 'Clear All',
    saveCanvas: 'Save',
    loadCanvas: 'Load',
    clearSave: 'Clear Save',
    saveSuccess: 'Saved',
    saveFailed: 'Failed to save',
    loadSuccess: 'Loaded',
    loadFailed: 'Failed to load',
    loadNoData: 'No saved data',
    clearSaveSuccess: 'Save data cleared',
    clearSaveFailed: 'Failed to clear',

    properties: 'Properties',
    bgColor: 'Background',
    selectPrompt: 'Select a shape or template',
    fill: 'Fill',
    strokeColor: 'Stroke',
    strokeWidth: 'Stroke Width',
    borderRadius: 'Border Radius',
    opacity: 'Opacity',
    shadow: 'Shadow',
    shadowColor: 'Shadow Color',
    blur: 'Blur',
    xOffset: 'X Offset',
    yOffset: 'Y Offset',

    fontFamily: 'Font',

    exportWidth: 'Export width (px)',
    exportHeight: 'Export height (px)',
    exportSizeError: 'Enter a whole number from {min} to {max} px for both dimensions.',
    transparentPng: 'Transparent',

    delete: 'Delete',

    'cat.face': 'Face',
    'cat.body': 'Body',
    'cat.marking': 'Markings & cheeks',
    'cat.ear': 'Ears',
    'cat.eye': 'Eyes',
    'cat.nose': 'Nose',
    'cat.mouth': 'Mouth',
    'cat.paw': 'Paws',
    'cat.tail': 'Tail',
    'cat.whisker': 'Whiskers',
    'cat.expression': 'Expressions',
    'cat.accent': 'Accents',

    'tpl.button': 'Buttons',
    'tpl.frame': 'Frames',
    'tpl.gauge': 'Gauges',
    'tpl.icon': 'Icons',
    'tpl.textbox': 'Text',

    'part.face-round-basic': 'Round Face (Basic)',
    'part.face-round-soft': 'Round Face (Soft)',
    'part.ear-point-left': 'Pointed Ear (L)',
    'part.ear-point-right': 'Pointed Ear (R)',
    'part.ear-round-left': 'Round Ear (L)',
    'part.ear-round-right': 'Round Ear (R)',
    'part.eye-dot': 'Dot Eye',
    'part.eye-sleep': 'Sleeping Eye',
    'part.eye-angry': 'Angry Eye',
    'part.eye-happy': 'Happy Eye',
    'part.nose-triangle': 'Triangle Nose',
    'part.nose-heart': 'Heart Nose',
    'part.mouth-flat': 'Flat Mouth',
    'part.mouth-smile': 'Smile Mouth',
    'part.mouth-cat': 'Cat Mouth',
    'part.paw-simple': 'Simple Paw',
    'part.tail-curve': 'Curved Tail',
    'part.tail-up': 'Up Tail',
    'part.whisker-left': 'Whisker (L)',
    'part.whisker-right': 'Whisker (R)',
    'part.whisker-pair': 'Whiskers',

    // Expression parts
    'part.expression-happy': 'Happy',
    'part.expression-sleepy': 'Sleepy',
    'part.expression-surprised': 'Surprised',
    'part.expression-angry': 'Angry',
    'part.expression-crying': 'Crying',
    'part.expression-smug': 'Smug',

    // Accent parts
    'part.accent-star': 'Star',
    'part.accent-heart': 'Heart',
    'part.accent-rainbow': 'Rainbow',
    'part.accent-cloud': 'Cloud',
    'part.accent-sparkle': 'Sparkle',
    'part.accent-moon': 'Moon',

    'tpl.paw-button': 'Paw Button',
    'tpl.cat-ear-frame': 'Cat Ear Frame',
    'tpl.tail-gauge': 'Tail Gauge',
    'tpl.whisker-textbox': 'Whisker Textbox',
    'tpl.cat-icon-frame': 'Cat Icon Frame',

    'tplDesc.paw-button': 'Cute round button with paw pad relief in SVG',
    'tplDesc.cat-ear-frame': 'Dialog/window frame with cat ears',
    'tplDesc.tail-gauge': 'HP/MP gauge bar shaped like a cat tail',
    'tplDesc.whisker-textbox': 'Text box decorated with cat whiskers',
    'tplDesc.cat-icon-frame': 'Round frame with cat ears for character icons',

    'preset.lucky-shrine': 'Lucky Cat Fortune',
    'presetDesc.lucky-shrine': 'Edit the title and fortune on the wooden plaque',
    'preset.kitten-fishing': 'Kitten Catch Record',
    'presetDesc.kitten-fishing': 'Edit the fish name and length',
    'preset.honey-bakery': 'Kitten Bakery Price Tag',
    'presetDesc.honey-bakery': 'Move the toast or edit the item name and price',
    'preset.star-post-inbox': 'Star Post Inbox',
    'presetDesc.star-post-inbox': 'Courier cat button with an editable label and unread count',
    'preset.starlight-save': 'Starlight Save Slot',
    'presetDesc.starlight-save': 'Moon kitten frame with an editable slot number and location',
    'preset.cat-trail-quest': 'Pawprint Trail Quest',
    'presetDesc.cat-trail-quest': 'Quest journal with an editable title and progress counter',
    'preset.winter-cafe-menu': 'Winter Cat Cafe Menu',
    'presetDesc.winter-cafe-menu': 'Cat cocoa button with editable cafe labels',
    'preset.winter-gift-notice': 'Winter Gift Notice',
    'presetDesc.winter-gift-notice': 'Winter cat card with editable gift labels',
    'preset.christmas-greeting': 'Christmas Greeting',
    'presetDesc.christmas-greeting': 'Cat wreath with editable greeting labels',
    'preset.mail-notice': 'Mail Notice',
    'presetDesc.mail-notice': 'Cat envelope with an editable message',
    'preset.reward-notice': 'Reward Notice',
    'presetDesc.reward-notice': 'Paw card with editable reward labels',
    'preset.rpg-hp-bar': 'RPG HP Bar',
    'preset.dialog-window': 'Dialog Window',
    'preset.skill-button': 'Skill Button',
    'preset.icon-frame': 'Icon Frame',

    'presetDesc.rpg-hp-bar': 'Tail gauge with an editable HP label',
    'presetDesc.dialog-window': 'Cat-ear dialog with room for text',
    'presetDesc.skill-button': 'Peach cat button with an editable label',
    'presetDesc.icon-frame': 'Avatar frame with a peeking calico',

    // Silhouettes
    silhouettes: 'Silhouettes',
    silhouetteHeader: '🐈\u200D⬛ Silhouettes',
    silhouetteDesc: 'Ready-made cat silhouette assets',
    noSilhouettes: 'No silhouettes found',
    'sil.cat-face': 'Cat Face',
    'sil.cat-sit': 'Sitting Cat',
    'sil.cat-walk': 'Walking Cat',
    'sil.cat-loaf': 'Cat Loaf',
    'sil.cat-sleep': 'Sleeping Cat',
    'sil.cat-stretching': 'Stretching Cat',
    'sil.cat-grooming': 'Grooming Cat',
    'sil.cat-laying': 'Laying Cat',
    'sil.cat-looking-back': 'Looking Back',
    'sil.cat-looking-up': 'Looking Up',
    'sil.cat-rolling': 'Rolling Cat',
    'sil.cat-tailwrap': 'Tail Wrap Cat',
    'sil.cat-running': 'Running Cat',
  }
} as const;

export type TranslationKey = keyof typeof dict.ja;

export const t = derived(locale, ($locale) => dict[$locale]);
