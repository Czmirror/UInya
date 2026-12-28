// Defines the SVG parts used in the asset shelf and by cat composition tools.
import type { CatPart, CatPartCategory } from '$lib/types/ui';

/**
 * 猫パーツ定義
 * - 全パーツ viewBox="0 0 100 100" に統一
 * - SVGファイルは static/parts/<category>/ に配置
 */
export const catParts: CatPart[] = [
  { id: 'accent-claim', name: 'Claim Tray', nameJa: '受取トレイ', category: 'accent', svgFile: '/parts/accents/accent-claim.svg' },
  { id: 'accent-claim-all', name: 'Claim All Tray', nameJa: '一括受取トレイ', category: 'accent', svgFile: '/parts/accents/accent-claim-all.svg' },
  { id: 'accent-buy', name: 'Shopping Basket', nameJa: 'お買い物かご', category: 'accent', svgFile: '/parts/accents/accent-buy.svg' },
  { id: 'accent-equip', name: 'Paw Shield', nameJa: '肉球の盾', category: 'accent', svgFile: '/parts/accents/accent-equip.svg' },
  { id: 'accent-claimed', name: 'Claimed Check', nameJa: '受取済みチェック', category: 'accent', svgFile: '/parts/accents/accent-claimed.svg' },
  { id: 'accent-locked', name: 'Locked Padlock', nameJa: '未解放の錠前', category: 'accent', svgFile: '/parts/accents/accent-locked.svg' },
  { id: 'accent-new-tag', name: 'NEW Ribbon', nameJa: 'NEWリボン', category: 'accent', svgFile: '/parts/accents/accent-new-tag.svg' },
  { id: 'accent-rank-1', name: 'One-Star Rarity', nameJa: 'レア度・星1', category: 'accent', svgFile: '/parts/accents/accent-rank-1.svg' },
  { id: 'accent-rank-2', name: 'Two-Star Rarity', nameJa: 'レア度・星2', category: 'accent', svgFile: '/parts/accents/accent-rank-2.svg' },
  { id: 'accent-rank-3', name: 'Three-Star Rarity', nameJa: 'レア度・星3', category: 'accent', svgFile: '/parts/accents/accent-rank-3.svg' },
  { id: 'accent-lucky-bag', name: 'Kitty Lucky Bag', nameJa: 'ねこ耳の福袋', category: 'accent', svgFile: '/parts/accents/accent-lucky-bag.svg' },
  { id: 'accent-rose-gem', name: 'Strawberry Gem', nameJa: 'いちご色の宝石', category: 'accent', svgFile: '/parts/accents/accent-rose-gem.svg' },
  { id: 'accent-paw-ticket', name: 'Paw Exchange Ticket', nameJa: '肉球の交換券', category: 'accent', svgFile: '/parts/accents/accent-paw-ticket.svg' },
  { id: 'accent-daruma', name: 'Lucky Daruma Cat', nameJa: '福を呼ぶねこだるま', category: 'accent', svgFile: '/parts/accents/accent-daruma.svg' },
  { id: 'accent-paw-charm', name: 'Paw Amulet', nameJa: '肉球のお守り', category: 'accent', svgFile: '/parts/accents/accent-paw-charm.svg' },
  { id: 'accent-gilt-fish', name: 'Sunny Goldfish', nameJa: 'おひさま金魚', category: 'accent', svgFile: '/parts/accents/accent-gilt-fish.svg' },
  { id: 'accent-cat-float', name: 'Cat Ear Bobber', nameJa: 'ねこ耳の浮き', category: 'accent', svgFile: '/parts/accents/accent-cat-float.svg' },
  { id: 'accent-cat-toast', name: 'Buttered Cat Toast', nameJa: 'バターのせねこ食パン', category: 'accent', svgFile: '/parts/accents/accent-cat-toast.svg' },
  { id: 'accent-berry-jam', name: 'Strawberry Jam Jar', nameJa: 'いちごジャムの小びん', category: 'accent', svgFile: '/parts/accents/accent-berry-jam.svg' },
  { id: 'accent-baker-hat', name: 'Baker’s Hat', nameJa: 'パン職人の帽子', category: 'accent', svgFile: '/parts/accents/accent-baker-hat.svg' },
  { id: 'accent-winged-letter', name: 'Winged Star Letter', nameJa: '羽つきの星便り', category: 'accent', svgFile: '/parts/accents/accent-winged-letter.svg' },
  { id: 'accent-post-cap', name: 'Star Post Cap', nameJa: '星ねこの郵便帽', category: 'accent', svgFile: '/parts/accents/accent-post-cap.svg' },
  { id: 'accent-fish-stamp', name: 'Fish Postage Stamp', nameJa: 'おさかな切手', category: 'accent', svgFile: '/parts/accents/accent-fish-stamp.svg' },
  { id: 'accent-star-bottle', name: 'Stardust Bottle', nameJa: '星あつめの小びん', category: 'accent', svgFile: '/parts/accents/accent-star-bottle.svg' },
  { id: 'accent-shooting-star-pin', name: 'Shooting Star Hair Clip', nameJa: '流れ星のヘアピン', category: 'accent', svgFile: '/parts/accents/accent-shooting-star-pin.svg' },
  { id: 'accent-flag', name: 'Adventure Flag', nameJa: '冒険の旗', category: 'accent', svgFile: '/parts/accents/accent-flag.svg' },
  { id: 'accent-cat-trail-compass', name: 'Cat-Ear Trail Compass', nameJa: 'ねこ耳の探検コンパス', category: 'accent', svgFile: '/parts/accents/accent-cat-trail-compass.svg' },
  { id: 'accent-paw-coin', name: 'Golden Paw Coin', nameJa: '肉球の金貨', category: 'accent', svgFile: '/parts/accents/accent-paw-coin.svg' },
  { id: 'accent-cat-key', name: 'Cat-Ear Key', nameJa: 'ねこ耳の鍵', category: 'accent', svgFile: '/parts/accents/accent-cat-key.svg' },
  { id: 'accent-cat-chest', name: 'Calico Treasure Chest', nameJa: '三毛ねこの宝箱', category: 'accent', svgFile: '/parts/accents/accent-cat-chest.svg' },
  { id: 'accent-cat-potion', name: 'Kitty Healing Potion', nameJa: 'ねこの回復薬', category: 'accent', svgFile: '/parts/accents/accent-cat-potion.svg' },
  { id: 'accent-cat-cocoa', name: 'Cat Cocoa Mug', nameJa: 'ねこ耳のココアマグ', category: 'accent', svgFile: '/parts/accents/accent-cat-cocoa.svg' },
  { id: 'accent-cat-knit-hat', name: 'Cat Knit Hat', nameJa: 'ねこ耳のニット帽', category: 'accent', svgFile: '/parts/accents/accent-cat-knit-hat.svg' },
  { id: 'accent-paw-snowflake', name: 'Paw Snowflake', nameJa: '肉球の雪の結晶', category: 'accent', svgFile: '/parts/accents/accent-paw-snowflake.svg' },
  { id: 'accent-fish-stocking', name: 'Fish Stocking', nameJa: 'おさかなのくつした', category: 'accent', svgFile: '/parts/accents/accent-fish-stocking.svg' },
  { id: 'accent-gingerbread-cat', name: 'Gingerbread Cat', nameJa: 'ねこのジンジャークッキー', category: 'accent', svgFile: '/parts/accents/accent-gingerbread-cat.svg' },
  { id: 'accent-cat-snow-globe', name: 'Cat Snow Globe', nameJa: 'ねこのスノードーム', category: 'accent', svgFile: '/parts/accents/accent-cat-snow-globe.svg' },
  { id: 'accent-paw-candy-cane', name: 'Paw Candy Cane', nameJa: '肉球のキャンディケーン', category: 'accent', svgFile: '/parts/accents/accent-paw-candy-cane.svg' },
  { id: 'accent-holiday-bells', name: 'Holly Bells', nameJa: 'ひいらぎのふたつ鈴', category: 'accent', svgFile: '/parts/accents/accent-holiday-bells.svg' },
  { id: 'accent-cat-star-ornament', name: 'Cat Star Ornament', nameJa: 'ねこのお星さま飾り', category: 'accent', svgFile: '/parts/accents/accent-cat-star-ornament.svg' },
  { id: 'accent-cat-christmas-tree', name: 'Cat Christmas Tree', nameJa: 'ねこ耳のクリスマスツリー', category: 'accent', svgFile: '/parts/accents/accent-cat-christmas-tree.svg' },
  { id: 'accent-paw-mittens', name: 'Cozy Paw Mittens', nameJa: '肉球のあったかミトン', category: 'accent', svgFile: '/parts/accents/accent-paw-mittens.svg' },
  { id: 'accent-holly-ribbon', name: 'Holly Ribbon', nameJa: 'ひいらぎリボン', category: 'accent', svgFile: '/parts/accents/accent-holly-ribbon.svg' },
  { id: 'accent-cat-santa-hat', name: 'Cat Santa Hat', nameJa: 'ねこのサンタ帽', category: 'accent', svgFile: '/parts/accents/accent-cat-santa-hat.svg' },
  { id: 'accent-paw-gift-box', name: 'Paw Gift Box', nameJa: '肉球のプレゼント箱', category: 'accent', svgFile: '/parts/accents/accent-paw-gift-box.svg' },
  { id: 'accent-paw-wax-seal', name: 'Paw Wax Seal', nameJa: '肉球の封ろう', category: 'accent', svgFile: '/parts/accents/accent-paw-wax-seal.svg' },
  { id: 'accent-leaf-brooch', name: 'Leaf Brooch', nameJa: '葉っぱのブローチ', category: 'accent', svgFile: '/parts/accents/accent-leaf-brooch.svg' },
  { id: 'face-peach-kitten', name: 'Peach Kitten', nameJa: 'もも色の子猫', category: 'face', svgFile: '/parts/face/face-peach-kitten.svg' },
  { id: 'body-cuddle', name: 'Cuddly Body', nameJa: 'ぽてっと抱っこ胴体', category: 'body', svgFile: '/parts/bodies/body-cuddle.svg' },
  { id: 'mark-peach-freckles', alignToMascot: true, name: 'Peach Freckles', nameJa: 'もも色そばかす', category: 'marking', svgFile: '/parts/markings/mark-peach-freckles.svg' },
  { id: 'ear-folded-peach', name: 'Folded Peach Ear', nameJa: 'もも色の折れ耳', category: 'ear', svgFile: '/parts/ears/ear-folded-peach.svg' },
  { id: 'eye-gentle-lashes', alignToMascot: true, name: 'Gentle Lashes', nameJa: 'やさしいまつげ目', category: 'eye', svgFile: '/parts/eyes/eye-gentle-lashes.svg' },
  { id: 'nose-peach-heart', alignToMascot: true, name: 'Peach Heart Nose', nameJa: 'もも色ハート鼻', category: 'nose', svgFile: '/parts/nose/nose-peach-heart.svg' },
  { id: 'mouth-tiny-tongue', alignToMascot: true, name: 'Tiny Tongue', nameJa: 'ぺろっと小さな舌', category: 'mouth', svgFile: '/parts/mouth/mouth-tiny-tongue.svg' },
  { id: 'paw-soft-pair', name: 'Soft Paw Pair', nameJa: 'ふわふわ前足セット', category: 'paw', svgFile: '/parts/paws/paw-soft-pair.svg' },
  { id: 'tail-soft-loop', name: 'Soft Loop Tail', nameJa: 'ふんわり輪っかしっぽ', category: 'tail', svgFile: '/parts/tails/tail-soft-loop.svg' },
  { id: 'whisker-upturned', alignToMascot: true, name: 'Upturned Whiskers', nameJa: 'ぴんと上向きひげ', category: 'whisker', svgFile: '/parts/whiskers/whisker-upturned.svg' },
  { id: 'expression-shy-paws', name: 'Shy Blush', nameJa: 'てれちゃう頬マーク', category: 'expression', svgFile: '/parts/expressions/expression-shy-paws.svg' },
  { id: 'accent-cat-scarf', name: 'Cat Scarf', nameJa: 'もも色のふんわりマフラー', category: 'accent', svgFile: '/parts/accents/accent-cat-scarf.svg' },
  { id: 'accent-cat-outing-bag', name: 'Cat Outing Bag', nameJa: 'ねこ耳のおでかけバッグ', category: 'accent', svgFile: '/parts/accents/accent-cat-outing-bag.svg' },
  { id: 'accent-paw-water-bottle', name: 'Paw Water Bottle', nameJa: '肉球の水筒', category: 'accent', svgFile: '/parts/accents/accent-paw-water-bottle.svg' },
  { id: 'accent-cat-food-bowl', name: 'Cat Food Bowl', nameJa: 'ねこ耳のごはん皿', category: 'accent', svgFile: '/parts/accents/accent-cat-food-bowl.svg' },
  { id: 'accent-paw-treat-pouch', name: 'Paw Treat Pouch', nameJa: '肉球のおやつ袋', category: 'accent', svgFile: '/parts/accents/accent-paw-treat-pouch.svg' },
  { id: 'accent-cozy-cat-bed', name: 'Cozy Cat Bed', nameJa: 'ふかふか猫ベッド', category: 'accent', svgFile: '/parts/accents/accent-cozy-cat-bed.svg' },
  { id: 'accent-fish-cushion', name: 'Fish Cushion', nameJa: 'おさかなクッション', category: 'accent', svgFile: '/parts/accents/accent-fish-cushion.svg' },
  { id: 'accent-yarn-ball', name: 'Yarn Ball', nameJa: 'ころころ毛糸玉', category: 'accent', svgFile: '/parts/accents/accent-yarn-ball.svg' },
  { id: 'accent-paw-pincushion', name: 'Paw Pincushion', nameJa: 'ぷにぷに肉球の針山', category: 'accent', svgFile: '/parts/accents/accent-paw-pincushion.svg' },
  { id: 'accent-cat-scissors', name: 'Cat-ear Thread Snips', nameJa: 'ねこ耳の糸切りばさみ', category: 'accent', svgFile: '/parts/accents/accent-cat-scissors.svg' },
  { id: 'accent-fish-button', name: 'Fish-shaped Button', nameJa: 'おさかなボタン', category: 'accent', svgFile: '/parts/accents/accent-fish-button.svg' },
  { id: 'accent-stitched-cat-tag', name: 'Stitched Cat Tag', nameJa: 'ねこ耳の縫い付けタグ', category: 'accent', svgFile: '/parts/accents/accent-stitched-cat-tag.svg' },
  { id: 'accent-paw-pocket', name: 'Paw Pocket', nameJa: '肉球ポケット', category: 'accent', svgFile: '/parts/accents/accent-paw-pocket.svg' },
  { id: 'accent-cat-tape-measure', name: 'Cat Tape Measure', nameJa: 'ころんとねこメジャー', category: 'accent', svgFile: '/parts/accents/accent-cat-tape-measure.svg' },
  { id: 'paw-wave-left', name: 'Waving Paw Left', nameJa: '手を振る前足（左）', category: 'paw', svgFile: '/parts/paws/paw-wave-left.svg' },
  { id: 'paw-wave-right', name: 'Waving Paw Right', nameJa: '手を振る前足（右）', category: 'paw', svgFile: '/parts/paws/paw-wave-right.svg' },
  { id: 'paw-hold', name: 'Holding Paws', nameJa: '小物を抱える前足', category: 'paw', svgFile: '/parts/paws/paw-hold.svg' },
  { id: 'body-standing', name: 'Standing Body', nameJa: '立ち姿の胴体', category: 'body', svgFile: '/parts/bodies/body-standing.svg' },
  { id: 'body-stretch-side', name: 'Reaching Body', nameJa: '手を伸ばす胴体', category: 'body', svgFile: '/parts/bodies/body-stretch-side.svg' },
  { id: 'mark-brown-ear', alignToMascot: true, name: 'Brown Ear Patch', nameJa: 'こげ茶の耳ぶち', category: 'marking', svgFile: '/parts/markings/mark-brown-ear.svg' },
  { id: 'mark-forehead-star', alignToMascot: true, name: 'Forehead Star', nameJa: 'おでこの星模様', category: 'marking', svgFile: '/parts/markings/mark-forehead-star.svg' },
  { id: 'mark-cheek-stripes', alignToMascot: true, name: 'Cheek Stripes', nameJa: 'ほっぺの縞', category: 'marking', svgFile: '/parts/markings/mark-cheek-stripes.svg' },
  { id: 'eye-mascot-wink', alignToMascot: true, name: 'Mascot Wink', nameJa: 'ウインク目', category: 'eye', svgFile: '/parts/eyes/eye-mascot-wink.svg' },
  { id: 'eye-mascot-sleepy', alignToMascot: true, name: 'Half-closed Eyes', nameJa: 'ねむそうな半目', category: 'eye', svgFile: '/parts/eyes/eye-mascot-sleepy.svg' },
  { id: 'mouth-mascot-surprise', alignToMascot: true, name: 'Mascot Surprise', nameJa: 'びっくりの丸い口', category: 'mouth', svgFile: '/parts/mouth/mouth-mascot-surprise.svg' },
  { id: 'tail-fluffy-tip', name: 'Fluffy Tail', nameJa: 'ふさふさしっぽ', category: 'tail', svgFile: '/parts/tails/tail-fluffy-tip.svg' },
  { id: 'accent-round-glasses', alignToMascot: true, name: 'Round Glasses', nameJa: 'まるメガネ', category: 'accent', svgFile: '/parts/accents/accent-round-glasses.svg' },
  { id: 'accent-bell-collar', name: 'Bell Collar', nameJa: '鈴つき首輪', category: 'accent', svgFile: '/parts/accents/accent-bell-collar.svg' },
  { id: 'accent-beret', name: 'Berry Beret', nameJa: 'いちご色ベレー帽', category: 'accent', svgFile: '/parts/accents/accent-beret.svg' },
  { id: 'accent-apron', name: 'Honey Apron', nameJa: 'はちみつ色のエプロン', category: 'accent', svgFile: '/parts/accents/accent-apron.svg' },
  { id: 'accent-fish-toy', name: 'Fish Toy', nameJa: 'おさかなのおもちゃ', category: 'accent', svgFile: '/parts/accents/accent-fish-toy.svg' },
  { id: 'accent-tea-cup', name: 'Tea Cup', nameJa: 'ねこのティーカップ', category: 'accent', svgFile: '/parts/accents/accent-tea-cup.svg' },
  { id: 'face-mascot-base', alignToMascot: true, name: 'Blank Mascot Face', nameJa: 'マスコットの顔ベース', category: 'face', svgFile: '/parts/face/face-mascot-base.svg' },
  { id: 'body-sitting', name: 'Sitting Body', nameJa: 'おすわりの胴体', category: 'body', svgFile: '/parts/bodies/body-sitting.svg' },
  { id: 'body-loaf', name: 'Loaf Body', nameJa: '香箱座りの胴体', category: 'body', svgFile: '/parts/bodies/body-loaf.svg' },
  { id: 'body-sleeping', name: 'Sleeping Body', nameJa: '丸まって眠る胴体', category: 'body', svgFile: '/parts/bodies/body-sleeping.svg' },
  { id: 'mark-calico-left', alignToMascot: true, name: 'Calico Patch Left', nameJa: '三毛の模様（左）', category: 'marking', svgFile: '/parts/markings/mark-calico-left.svg' },
  { id: 'mark-calico-right', alignToMascot: true, name: 'Calico Patch Right', nameJa: '三毛の模様（右）', category: 'marking', svgFile: '/parts/markings/mark-calico-right.svg' },
  { id: 'mark-tabby', alignToMascot: true, name: 'Tabby Stripes', nameJa: '茶トラのしま模様', category: 'marking', svgFile: '/parts/markings/mark-tabby.svg' },
  { id: 'mark-tuxedo', alignToMascot: true, name: 'Tuxedo Blaze', nameJa: 'ハチワレ模様', category: 'marking', svgFile: '/parts/markings/mark-tuxedo.svg' },
  { id: 'mark-cheek-blush', alignToMascot: true, name: 'Rosy Cheeks', nameJa: 'ほんのりピンクの頬', category: 'marking', svgFile: '/parts/markings/mark-cheek-blush.svg' },
  { id: 'mark-cheek-freckles', alignToMascot: true, name: 'Cheek Freckles', nameJa: 'そばかすの頬', category: 'marking', svgFile: '/parts/markings/mark-cheek-freckles.svg' },
  { id: 'eye-peeking', alignToMascot: true, name: 'Peeking Eyes', nameJa: 'のぞき見のまる目', category: 'eye', svgFile: '/parts/eyes/eye-peeking.svg' },
  { id: 'eye-closed-nap', alignToMascot: true, name: 'Sleepy Closed Eyes', nameJa: 'すやすやの閉じ目', category: 'eye', svgFile: '/parts/eyes/eye-closed-nap.svg' },
  { id: 'eye-arc-smile', alignToMascot: true, name: 'Happy Arc Eyes', nameJa: 'ごきげん弧の目', category: 'eye', svgFile: '/parts/eyes/eye-arc-smile.svg' },
  { id: 'mouth-mascot-smile', alignToMascot: true, name: 'Mascot Smile', nameJa: 'マスコットのにっこり口', category: 'mouth', svgFile: '/parts/mouth/mouth-mascot-smile.svg' },
  { id: 'mouth-sleep-pout', alignToMascot: true, name: 'Sleeping Pout', nameJa: 'すやすやの口', category: 'mouth', svgFile: '/parts/mouth/mouth-sleep-pout.svg' },
  { id: 'paw-rest-left', name: 'Resting Paw Left', nameJa: 'ちょこん前足（左）', category: 'paw', svgFile: '/parts/paws/paw-rest-left.svg' },
  { id: 'paw-rest-right', name: 'Resting Paw Right', nameJa: 'ちょこん前足（右）', category: 'paw', svgFile: '/parts/paws/paw-rest-right.svg' },
  { id: 'paw-peeking-pair', name: 'Peeking Paws', nameJa: '棚にかける前足セット', category: 'paw', svgFile: '/parts/paws/paw-peeking-pair.svg' },
  { id: 'tail-mascot-sweep', name: 'Upright Mascot Tail', nameJa: 'くいっと立つしっぽ', category: 'tail', svgFile: '/parts/tails/tail-mascot-sweep.svg' },
  { id: 'tail-mascot-nap', name: 'Sleeping Mascot Tail', nameJa: '眠り猫のまきしっぽ', category: 'tail', svgFile: '/parts/tails/tail-mascot-nap.svg' },
  { id: 'accent-thread-spool', name: 'Pink Thread Spool', nameJa: 'ピンクの糸巻き', category: 'accent', svgFile: '/parts/accents/accent-thread-spool.svg' },
  { id: 'accent-shelf-edge', name: 'Shelf Edge', nameJa: '木の棚のふち', category: 'accent', svgFile: '/parts/accents/accent-shelf-edge.svg' },
  { id: 'accent-sleep-sign', name: 'Sleep Marks', nameJa: 'すやすやマーク', category: 'accent', svgFile: '/parts/accents/accent-sleep-sign.svg' },
  { id: 'accent-peek-rays', name: 'Peeking Rays', nameJa: 'ひょこっと光る合図', category: 'accent', svgFile: '/parts/accents/accent-peek-rays.svg' },
  { id: 'ear-calico-left', name: 'Calico Ear (Left)', nameJa: '三毛猫の耳（左）', category: 'ear', svgFile: '/parts/ears/ear-calico-left.svg' },
  { id: 'ear-calico-right', name: 'Calico Ear (Right)', nameJa: '三毛猫の耳（右）', category: 'ear', svgFile: '/parts/ears/ear-calico-right.svg' },
  { id: 'eye-sparkle', name: 'Sparkling Eyes', nameJa: 'きらきら目', category: 'eye', svgFile: '/parts/eyes/eye-sparkle.svg' },
  { id: 'eye-curious', name: 'Curious Eyes', nameJa: 'きょとん目', category: 'eye', svgFile: '/parts/eyes/eye-curious.svg' },
  { id: 'nose-bean', name: 'Little Bean Nose', nameJa: 'まめ鼻', category: 'nose', svgFile: '/parts/nose/nose-bean.svg' },
  { id: 'mouth-mew', name: 'Little Mew', nameJa: 'ちいさな鳴き口', category: 'mouth', svgFile: '/parts/mouth/mouth-mew.svg' },
  { id: 'mouth-tiny-fang', name: 'Tiny Fang Smile', nameJa: 'ちび牙スマイル', category: 'mouth', svgFile: '/parts/mouth/mouth-tiny-fang.svg' },
  { id: 'tail-honey-curl', name: 'Curled Honey Tail', nameJa: 'はちみつくるんしっぽ', category: 'tail', svgFile: '/parts/tails/tail-honey-curl.svg' },
  { id: 'tail-ginger-tip', name: 'Ginger Tipped Tail', nameJa: '茶トラのしっぽ', category: 'tail', svgFile: '/parts/tails/tail-ginger-tip.svg' },
  { id: 'paw-cream-toes', name: 'Cream Paw', nameJa: 'クリーム色の前足', category: 'paw', svgFile: '/parts/paws/paw-cream-toes.svg' },
  { id: 'whisker-soft-curves', name: 'Soft Curved Whiskers', nameJa: 'ふんわりひげ', category: 'whisker', svgFile: '/parts/whiskers/whisker-soft-curves.svg' },
  { id: 'accent-peach-bow', name: 'Peach Bow', nameJa: 'もも色リボン', category: 'accent', svgFile: '/parts/accents/accent-peach-bow.svg' },
  { id: 'expression-content', name: 'Contented Face', nameJa: 'ごきげん顔', category: 'expression', svgFile: '/parts/expressions/expression-content.svg' },
  { id: 'ear-honey-round', name: 'Honey Round Ear', nameJa: 'はちみつ丸耳', category: 'ear', svgFile: '/parts/ears/ear-honey-round.svg' },
  { id: 'eye-honey-smile', name: 'Honey Smiling Eyes', nameJa: 'はちみつにっこり目', category: 'eye', svgFile: '/parts/eyes/eye-honey-smile.svg' },
  { id: 'tail-honey-striped', name: 'Honey Striped Tail', nameJa: 'はちみつしましっぽ', category: 'tail', svgFile: '/parts/tails/tail-honey-striped.svg' },
  { id: 'paw-honey-beans', name: 'Honey Paw Beans', nameJa: 'はちみつ肉球', category: 'paw', svgFile: '/parts/paws/paw-honey-beans.svg' },
  { id: 'accent-honey-bell', name: 'Honey Bell', nameJa: 'はちみつ鈴', category: 'accent', svgFile: '/parts/accents/accent-honey-bell.svg' },
  // ── 顔 ──
  { id: 'face-calico-smile', name: 'Smiling Calico', nameJa: 'にっこり三毛猫', category: 'face', svgFile: '/parts/face/face-calico-smile.svg' },
  { id: 'face-calico-peek', name: 'Peeking Calico', nameJa: 'ひょっこり三毛猫', category: 'face', svgFile: '/parts/face/face-calico-peek.svg' },
  { id: 'face-cream-sleep', name: 'Sleeping Cream Kitten', nameJa: 'すやすやクリーム猫', category: 'face', svgFile: '/parts/face/face-cream-sleep.svg' },
  { id: 'face-ginger-wink', name: 'Winking Ginger Tabby', nameJa: 'ウインク茶トラ', category: 'face', svgFile: '/parts/face/face-ginger-wink.svg' },
  { id: 'face-black-cat', name: 'Golden-eyed Black Cat', nameJa: '金目の黒猫', category: 'face', svgFile: '/parts/face/face-black-cat.svg' },
  { id: 'face-tuxedo', name: 'Smiling Tuxedo Cat', nameJa: 'にっこりハチワレ', category: 'face', svgFile: '/parts/face/face-tuxedo.svg' },
  { id: 'face-siamese', name: 'Blue-eyed Siamese', nameJa: '青い目のシャム猫', category: 'face', svgFile: '/parts/face/face-siamese.svg' },
  { id: 'face-white-surprise', name: 'Surprised White Cat', nameJa: 'びっくり白猫', category: 'face', svgFile: '/parts/face/face-white-surprise.svg' },
  {
    id: 'face-round-basic',
    name: 'Round Face (Basic)',
    nameJa: 'まる顔（ベーシック）',
    category: 'face',
    svgFile: '/parts/face/face-round-basic.svg'
  },
  {
    id: 'face-round-soft',
    name: 'Round Face (Soft)',
    nameJa: 'まる顔（ソフト）',
    category: 'face',
    svgFile: '/parts/face/face-round-soft.svg'
  },

  // ── 耳 ──
  {
    id: 'ear-point-left',
    name: 'Pointed Ear (Left)',
    nameJa: 'とがり耳（左）',
    category: 'ear',
    svgFile: '/parts/ears/ear-point-left.svg'
  },
  {
    id: 'ear-point-right',
    name: 'Pointed Ear (Right)',
    nameJa: 'とがり耳（右）',
    category: 'ear',
    svgFile: '/parts/ears/ear-point-right.svg'
  },
  {
    id: 'ear-round-left',
    name: 'Round Ear (Left)',
    nameJa: 'まる耳（左）',
    category: 'ear',
    svgFile: '/parts/ears/ear-round-left.svg'
  },
  {
    id: 'ear-round-right',
    name: 'Round Ear (Right)',
    nameJa: 'まる耳（右）',
    category: 'ear',
    svgFile: '/parts/ears/ear-round-right.svg'
  },

  // ── 目 ──
  {
    id: 'eye-dot',
    name: 'Dot Eye',
    nameJa: 'まんまる目',
    category: 'eye',
    svgFile: '/parts/eyes/eye-dot.svg'
  },
  {
    id: 'eye-sleep',
    name: 'Sleeping Eye',
    nameJa: 'おやすみ目',
    category: 'eye',
    svgFile: '/parts/eyes/eye-sleep.svg'
  },
  {
    id: 'eye-angry',
    name: 'Angry Eye',
    nameJa: 'おこり目',
    category: 'eye',
    svgFile: '/parts/eyes/eye-angry.svg'
  },
  {
    id: 'eye-happy',
    name: 'Happy Eye',
    nameJa: 'にこにこ目',
    category: 'eye',
    svgFile: '/parts/eyes/eye-happy.svg'
  },

  // ── 鼻 ──
  {
    id: 'nose-triangle',
    name: 'Triangle Nose',
    nameJa: 'さんかく鼻',
    category: 'nose',
    svgFile: '/parts/nose/nose-triangle.svg'
  },
  {
    id: 'nose-heart',
    name: 'Heart Nose',
    nameJa: 'ハート鼻',
    category: 'nose',
    svgFile: '/parts/nose/nose-heart.svg'
  },

  // ── 口 ──
  {
    id: 'mouth-flat',
    name: 'Flat Mouth',
    nameJa: 'まっすぐ口',
    category: 'mouth',
    svgFile: '/parts/mouth/mouth-flat.svg'
  },
  {
    id: 'mouth-smile',
    name: 'Smile Mouth',
    nameJa: 'にっこり口',
    category: 'mouth',
    svgFile: '/parts/mouth/mouth-smile.svg'
  },
  {
    id: 'mouth-cat',
    name: 'Cat Mouth',
    nameJa: 'にゃんこ口',
    category: 'mouth',
    svgFile: '/parts/mouth/mouth-cat.svg'
  },

  // ── 肉球 ──
  {
    id: 'paw-simple',
    name: 'Simple Paw',
    nameJa: 'シンプル肉球',
    category: 'paw',
    svgFile: '/parts/paws/paw-simple.svg'
  },

  // ── しっぽ ──
  {
    id: 'tail-curve',
    name: 'Curved Tail',
    nameJa: 'カーブしっぽ',
    category: 'tail',
    svgFile: '/parts/tails/tail-curve.svg'
  },
  {
    id: 'tail-up',
    name: 'Up Tail',
    nameJa: 'ぴんとしっぽ',
    category: 'tail',
    svgFile: '/parts/tails/tail-up.svg'
  },

  // ── ひげ ──
  {
    id: 'whisker-left',
    name: 'Whisker (Left)',
    nameJa: 'ひげ（左）',
    category: 'whisker',
    svgFile: '/parts/whiskers/whisker-left.svg'
  },
  {
    id: 'whisker-right',
    name: 'Whisker (Right)',
    nameJa: 'ひげ（右）',
    category: 'whisker',
    svgFile: '/parts/whiskers/whisker-right.svg'
  },
  {
    id: 'whisker-pair',
    name: 'Whiskers',
    nameJa: 'ひげ',
    category: 'whisker',
    svgFile: '/parts/whiskers/whisker-pair.svg'
  },

  // ── 表情 ──
  {
    id: 'expression-happy',
    name: 'Happy',
    nameJa: 'にっこり',
    category: 'expression',
    svgFile: '/parts/expressions/expression-happy.svg'
  },
  {
    id: 'expression-sleepy',
    name: 'Sleepy',
    nameJa: 'ねむい',
    category: 'expression',
    svgFile: '/parts/expressions/expression-sleepy.svg'
  },
  {
    id: 'expression-surprised',
    name: 'Surprised',
    nameJa: 'びっくり',
    category: 'expression',
    svgFile: '/parts/expressions/expression-surprised.svg'
  },
  {
    id: 'expression-angry',
    name: 'Angry',
    nameJa: 'おこり',
    category: 'expression',
    svgFile: '/parts/expressions/expression-angry.svg'
  },
  {
    id: 'expression-crying',
    name: 'Crying',
    nameJa: 'ないてる',
    category: 'expression',
    svgFile: '/parts/expressions/expression-crying.svg'
  },
  {
    id: 'expression-smug',
    name: 'Smug',
    nameJa: 'どや顔',
    category: 'expression',
    svgFile: '/parts/expressions/expression-smug.svg'
  },

  // ── アクセント ──
  {
    id: 'accent-star',
    name: 'Star',
    nameJa: '星',
    category: 'accent',
    svgFile: '/parts/accents/accent-star.svg'
  },
  {
    id: 'accent-heart',
    name: 'Heart',
    nameJa: 'ハート',
    category: 'accent',
    svgFile: '/parts/accents/accent-heart.svg'
  },
  {
    id: 'accent-rainbow',
    name: 'Rainbow',
    nameJa: '虹',
    category: 'accent',
    svgFile: '/parts/accents/accent-rainbow.svg'
  },
  {
    id: 'accent-cloud',
    name: 'Cloud',
    nameJa: '雲',
    category: 'accent',
    svgFile: '/parts/accents/accent-cloud.svg'
  },
  {
    id: 'accent-sparkle',
    name: 'Sparkle',
    nameJa: 'きらきら',
    category: 'accent',
    svgFile: '/parts/accents/accent-sparkle.svg'
  },
  {
    id: 'accent-moon',
    name: 'Moon',
    nameJa: '月',
    category: 'accent',
    svgFile: '/parts/accents/accent-moon.svg'
  }
];

export const catPartCategories: { id: CatPartCategory; label: string }[] = [
  { id: 'face', label: '顔' },
  { id: 'body', label: '胴体' },
  { id: 'marking', label: '毛柄・頬' },
  { id: 'ear', label: '耳' },
  { id: 'eye', label: '目' },
  { id: 'nose', label: '鼻' },
  { id: 'mouth', label: '口' },
  { id: 'paw', label: '肉球' },
  { id: 'tail', label: 'しっぽ' },
  { id: 'whisker', label: 'ひげ' },
  { id: 'expression', label: '表情' },
  { id: 'accent', label: 'アクセント' }
];
