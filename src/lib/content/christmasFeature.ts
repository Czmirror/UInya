// Selects published winter assets from the editor catalogs and supplies localized feature copy.
// This is build-time content only: it performs no network requests and never reads editor state.
import { featuredTemplates } from '$lib/templates/cat';
import { catParts } from '$lib/templates/catParts';
import { catSilhouettes } from '$lib/templates/catSilhouettes';
import { uiPresets, type UIPreset } from '$lib/templates/presets';

export type FeatureLanguage = 'ja' | 'en';
export type FeatureShelf = 'templates' | 'parts' | 'silhouettes' | 'presets';
export interface FeatureAsset {
  id: string;
  name: string;
  nameJa: string;
  shelf: FeatureShelf;
  svgFile?: string;
  preset?: UIPreset;
}

/** Resolves fixed editorial selections; missing entries fail the build rather than publish broken previews. */
function selectAssets<T extends { id: string; name: string; nameJa: string; svgFile: string }>(
  catalog: T[], ids: string[], shelf: FeatureShelf,
): FeatureAsset[] {
  return ids.map(id => {
    const asset = catalog.find(entry => entry.id === id);
    if (!asset) throw new Error(`Missing winter feature asset: ${id}`);
    return { ...asset, shelf };
  });
}

function presetAsset(id: string, name: string, nameJa: string): FeatureAsset {
  const preset = uiPresets.find(entry => entry.id === id);
  if (!preset) throw new Error(`Missing winter feature preset: ${id}`);
  return { id, name, nameJa, shelf: 'presets', preset };
}

export const winterAssets: FeatureAsset[] = [
  ...selectAssets(featuredTemplates, ['cat-christmas-wreath', 'cat-holiday-gift', 'cat-winter-postcard'], 'templates'),
  presetAsset('christmas-greeting', 'Christmas Greeting', 'クリスマスのごあいさつ'),
  presetAsset('winter-gift-notice', 'Winter Gift Notice', '冬のプレゼント通知'),
  ...selectAssets(catParts, [
    'accent-holly-ribbon', 'accent-fish-stocking', 'accent-gingerbread-cat', 'accent-cat-snow-globe',
    'accent-paw-candy-cane', 'accent-holiday-bells', 'accent-cat-star-ornament',
    'accent-cat-christmas-tree', 'accent-paw-mittens',
  ], 'parts'),
  ...selectAssets(catSilhouettes, ['cat-santa-sit', 'cat-gift-peek'], 'silhouettes'),
];

export const featureCopy = {
  ja: {
    title: 'クリスマス・冬の猫素材16点｜無料SVG・PNGエディター UInya',
    description: '猫耳リース、猫ボタン、冬のカードなど16点の素材と活用例。無料のUInyaで色・文字を編集してSVG・PNG出力。ゲームUIやグリーティングカードに、商用利用もできます。',
    eyebrow: 'WINTER COLLECTION', heading: '冬の贈りものに、\nねこのひと手間。',
    intro: 'クリスマスのゲームUIから、大切な人へのカードまで。ねこ耳リースや肉球の飾りを組み合わせて、あなたらしい冬を作りましょう。',
    cta: '無料エディタで作る', browse: '素材16点を見る', skip: '本文へ移動', language: '表示言語', editor: 'エディタ',
    badges: ['登録不要', 'SVG・PNG出力', '商用利用可'],
    collectionTitle: '冬のねこ素材、16点。', collectionIntro: '見本と同じ素材をエディタの棚から選べます。サンタ帽やプレゼント箱など、既存のパーツとも組み合わせられます。',
    shelves: { templates: 'テンプレート → おすすめ', parts: 'パーツ → アクセント', presets: '用途別UI', silhouettes: 'シルエット → クラシック' },
    examplesTitle: 'こんな冬を、作ってみよう。',
    examples: [
      { title: 'ゲームの冬イベントに', text: '「用途別UI」の「冬のプレゼント通知」を配置。文字を「ログインボーナス」や報酬名に変え、くつしたや鈴を添えれば、冬らしいお知らせに。', preview: '冬の贈りもの', label: '受け取る' },
      { title: 'グリーティングカードに', text: '「クリスマスのごあいさつ」の文字を宛名やメッセージに変更。猫耳リースの色を合わせて、SNSに添える画像やデジタルカードに。', preview: 'Merry Christmas', label: 'いつもありがとう' },
    ],
    stepsTitle: '選んで、仕立てて、書き出す。',
    steps: [
      { title: '素材を選ぶ', text: 'エディタを開き、テンプレートの「おすすめ」や「用途別UI」から素材をクリック。飾りは「パーツ → アクセント」、猫の影は「シルエット → クラシック」にあります。' },
      { title: '色や文字を自分らしく', text: '図形を選んで塗り色・線の色や大きさを調整します。用途別UIの文字はキャンバスでダブルクリックして編集。グループ内の図形は「グループ解除」で個別に変更できます。' },
      { title: 'SVG・PNGで書き出す', text: '右上のW・Hで出力サイズを指定し、「SVG」または「PNG」をクリック。背景を抜くなら「透過PNG」をオンにします。素材はキャンバス内に収めてから出力してください。' },
    ],
    formats: 'SVGはベクターの再編集に、PNGは画像としての取り込みに。Unity・Godotなどでは、使う環境が対応する形式を選んでください。',
    licenseTitle: '商用のゲームにも、あなたのカードにも。',
    license: 'UInyaで書き出した画像は、商用作品を含めて利用できます。この特集のSVG素材は第三者の画像を取り込まず、UInya向けに作図したものです。リポジトリのコードや素材を再配布する場合は、MITライセンスの著作権表示と許諾文を保持してください。',
    ownContent: '自分で追加した文字・画像・フォントについては、それぞれの利用条件を確認してください。',
    licenseLink: 'MITライセンスを読む', finalTitle: '次の冬のひとコマを、UInyaで。',
    finalText: '素材はそのままでも、組み合わせても。編集と書き出しはブラウザー内で完結します。',
    footer: 'ねこの仕立て台', previewLabel: 'クリスマス素材の組み合わせ見本',
  },
  en: {
    title: '16 Christmas & Winter Cat Assets | Free SVG & PNG Editor UInya',
    description: 'Explore 16 Christmas cat assets, from wreaths and buttons to winter cards. Customize colors and text in the free UInya editor, then export SVG or PNG for game UI and greetings, including commercial projects.',
    eyebrow: 'WINTER COLLECTION', heading: 'A little cat magic\nfor your winter.',
    intro: 'From a festive game event to a card for someone special. Mix cat-ear wreaths, cozy paws and tiny decorations to make winter your own.',
    cta: 'Create in the free editor', browse: 'Explore all 16 assets', skip: 'Skip to content', language: 'Page language', editor: 'Editor',
    badges: ['No sign-up', 'SVG & PNG export', 'Commercial use'],
    collectionTitle: '16 small joys for winter.', collectionIntro: 'Find these exact assets on the editor shelves. Mix them with existing Santa hats, gift boxes and other cat parts. Preset labels may start in Japanese; double-click to replace them.',
    shelves: { templates: 'Templates → Featured', parts: 'Parts → Accents', presets: 'Preset UI', silhouettes: 'Silhouettes → Classic' },
    examplesTitle: 'Make a little winter scene.',
    examples: [
      { title: 'For a seasonal game event', text: 'Add “Winter Gift Notice” from Preset UI. Replace the labels with a login bonus or reward name, then add stockings or bells for a festive announcement.', preview: 'Winter gifts', label: 'Collect' },
      { title: 'For a greeting card', text: 'Start with “Christmas Greeting” and replace the text with a name or message. Match the wreath colors to make a digital card or an image for a social post.', preview: 'Merry Christmas', label: 'With love' },
    ],
    stepsTitle: 'Pick. Make it yours. Export.',
    steps: [
      { title: 'Choose your assets', text: 'Open the editor and switch JA / EN to English if needed. Click an asset in Templates → Featured or Preset UI. Decorations are in Parts → Accents; cat silhouettes are in Silhouettes → Classic.' },
      { title: 'Customize colors and text', text: 'Select a shape to adjust its fill, stroke or size. Double-click preset text on the canvas to edit it. Use Ungroup to change individual shapes inside a group.' },
      { title: 'Export SVG or PNG', text: 'Set W and H in the top-right corner, then click SVG or PNG. Enable Transparent for a clear background. Keep your artwork inside the canvas before exporting.' },
    ],
    formats: 'Choose SVG for further vector editing, or PNG to import as an image. In Unity, Godot or other tools, choose a format supported by your setup.',
    licenseTitle: 'For your commercial game. Or your next card.',
    license: 'Images exported from UInya can be used in commercial projects. The SVG assets in this collection were drawn for UInya without importing third-party images. If you redistribute repository code or assets, keep the MIT copyright and permission notice.',
    ownContent: 'Check the separate usage terms for any text, images or fonts you add yourself.',
    licenseLink: 'Read the MIT license', finalTitle: 'Make your next winter moment in UInya.',
    finalText: 'Use an asset as it is, or combine a few. Editing and exporting happen in your browser.',
    footer: 'The little cat atelier', previewLabel: 'Example arrangement of Christmas assets',
  },
} as const;
