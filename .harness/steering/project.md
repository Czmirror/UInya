# 案件情報

UInyaは猫モチーフのゲームUI素材を作るSVGエディター。主な利用者は、UnityやGodotなどでゲームを作るクリエイター。

## ソースの地図

- 用途別UIの出発ボタンと冒険の旗・道しるべ・子猫は[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。3状態のPNG合成は `src/lib/components/Editor/buttonStrip.ts` が担当する。

- [アクションボタン](../../docs/specs/all-shelf-expansion.md)は `static/templates/buttons/action-*.svg` とパーツ、文字を組み合わせる。状態選択は `TemplatePanel.svelte`、配置は `presets.ts` が担当する。
- 報酬の状態ラベルは `static/templates/frames/cat-status.svg` とパーツ、編集用文字を組み合わせる。[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。
- ねこのログインボーナスは `static/templates/frames/cat-daily.svg` と金貨・宝石・福袋のパーツを使う。[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。
- 招き猫のおみくじは `static/templates/frames/cat-ema.svg` と `static/parts/accents/accent-daruma.svg` を使う。[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。
- ねこの釣果記録には `static/templates/frames/cat-catch.svg` と `static/parts/accents/accent-gilt-fish.svg` を使う。[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。
- `src/routes/+page.svelte` はエディター画面の入口。
- `src/routes/christmas/` と `src/routes/en/christmas/` は冬素材の特集ページ。掲載文と素材選定は `src/lib/content/christmasFeature.ts`、共通表示は `src/lib/components/Feature/` にある。
- `src/hooks.server.ts` と `src/lib/i18n/routeLanguage.ts` は静的HTMLと言語切り替え後の文書言語を揃える。
- `src/lib/components/` は素材選択、キャンバス、プロパティ、ツールバー、書き出しのUIを担当する。`TemplatePanel/PresetArtwork.svelte` は素材棚と特集でプリセットの見本描画を共有する。
- `src/lib/stores/` は編集状態と言語設定を保持する。
- `src/lib/templates/` と `static/` はテンプレート定義とSVG素材を保持する。
- `static/templates/collections/` は素材棚で切り替えられる3つのSVGコレクションを保持する。
- `static/templates/buttons/cat-cocoa-button.svg` と `static/parts/accents/` のカフェ素材、`static/silhouettes/cat-cocoa-hug.svg` は冬ねこのカフェセット。仕様と出典は `docs/specs/cozy-winter-cafe.md` にある。
- `static/templates/frames/cat-trail-journal.svg`、`static/parts/accents/accent-cat-trail-compass.svg`、`static/silhouettes/cat-reading-map.svg`は足あと探しのクエスト素材。[仕様と出典](../../docs/specs/cat-trail-quest.md)を参照。
- 星あつめのセーブ枠は `static/templates/frames/cat-moon-save.svg`。小びん、ヘアピン、星を抱く子猫と合わせた[仕様と出典](../../docs/specs/all-shelf-expansion.md)を参照。
- 星ねこ郵便局のボタンは `static/templates/buttons/cat-star-post.svg`。手紙、帽子、切手、お届け子猫と既存の通知は[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。
- はちみつベーカリーの値札は `static/templates/frames/cat-bakery-stall.svg` と `static/parts/accents/accent-cat-toast.svg` を組み合わせる。[素材仕様](../../docs/specs/all-shelf-expansion.md)を参照。
- `src/lib/templates/randomCatUi.ts` は現在の棚から生成する案を選ぶ。用途の選択肢もこのファイルで定義する。用途別生成の計画は `docs/work/generation-purpose/plan.md`、生成の操作と履歴の仕様は `docs/specs/generation-quality.md` にある。
- `static/brand/` はエディターのマスコット画像を保持する。
- `.harness/` は開発ルールと検証設定を保持する。

製品の説明は `README.md`、既存の仕様とデザイン方針は `CLAUDE.md` にある。既知の問題はGitHub Issueで管理する。

アクセス解析の選択欄は `src/lib/components/AnalyticsNotice.svelte`、計測対象の判定とGoogleへの送信は `src/lib/analytics/` が担当する。
