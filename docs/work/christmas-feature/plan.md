# 冬素材特集の実装計画

- 要求・承認: 2026-12-05のチャットのAction。日英の特集、見本、活用例、出力手順、利用条件、エディタ導線、検索情報、サイトマップをローカルで実装・検証する。push・merge・公開・Search Console変更は明示的に禁止されている。
- Git同期: fetch済み。main `f36d573`を基点にクリーンな作業コピーで`codex/christmas-feature`を作成。既存のopen PR・Issueなし。履歴の書き換え・ユーザー変更の移動なし。
- 仕様: `docs/specs/christmas-feature.md`。機能試験: `docs/tests/functional/christmas-feature.md`。新規の業務ロジックはなく、独立した単体試験仕様は作らない。
- 既存調査: `+layout.ts`のprerender/SSR、静的adapterとBASE_PATH、`app.html`のトップ専用metadata、4つの素材カタログ、書き出しパネル、LICENSEを確認。
- 構成: 言語ごとの薄いrouteから共通の特集componentを呼ぶ。掲載文と素材の選定は`christmasFeature.ts`、表示は`ChristmasFeature.svelte`。素材名・パス・preset配置は既存カタログを再利用し、表示文と操作の所有者を混ぜない。
- metadata: `app.html`からトップ専用情報をトップpageへ移動して値は維持する。特集は個別情報を持つ。SSR hookとクライアント遷移は同じ`languageForRoute`でHTMLのlangを揃える。認証・保存・APIなし。
- 入力と境界: ルートIDはSvelteKitが決定し、ja/enの固定値のみHTML属性へ出す。カタログ不足はbuildで失敗する。任意HTMLを挿入しない。ユーザーデータ・秘密・新規外部通信・計測なし。
- 適用確認: Web → 初期HTML/metadata/キーボード/ブラウザーエラー。Assets/Credits → 既存SVGとLICENSEを参照。Delivery → /UInya/配下のindex.htmlと画像・リンク。Comments/SRP → 表示とコピーの分離、言語関数の再利用。
- 見た目: 既定のB。既存の暖色themeとTailwindの文字・余白段階を使用。仮の調整値は一覧の2/4列、角丸2rem、Hero見本最大320px、セクション余白56px、見出し36/48px。無意味な新themeやアニメーションは追加しない。
- 画面設計図: `wireframe.html`。①ヘッダー/言語②紹介とCTA③素材16点④作例2点⑤手順3段⑥利用条件とCTA⑦猫フッター。390pxでは素材2列・その他1列。画像失敗でも名前と案内は残る。固定の静的データなので0件/非同期読込の状態UIは作らない。
- 検証: PlaywrightでJSなしの日英初期HTML、固有metadata、画像表示、言語変更、エディタ往復、390px/1440px、画像エラー時の案内を検証。既存5試験を維持。Harness全必須チェック、ベースパスなしbuild、出力サイズとスクリーンショットも確認する。
- 検証の穴: 既存の依存脆弱性検査未設定。依存・CI・品質設定は今回変更しない。実機/Safariと実際の検索流入は未検証。公開禁止のためGitHub Pagesでの新route確認はしない。
- 差し戻し: 新しい特集route/component/data/hook/helperとリンク/サイトマップを外し、metadataを元の配置へ戻せる。編集データの移行なし。

```mermaid
flowchart LR
  J[日本語の静的特集] <--> E[英語の静的特集]
  J --> C[既存エディタ]
  E --> C
  C --> J
  C --> E
  A[既存の公開素材カタログ] --> J
  A --> E
```

AC4・AC5のbrowser testで各ページの遷移と言語・metadataを照合する。外部I/Oは既存の公開素材読み込みとLICENSEリンクのみ。自動投入や任意URLによる状態変更は行わない。

## 検証環境への対応

既定の4187番ポートは別のPythonプロセスが使用していたため停止しない。既定値は変えず、試験用ポートだけを`UINYA_TEST_PORT`で切り替えられるようにする。既存試験のHTTPエラー監視も設定のbaseURLを参照し、対象を維持する。今回の試験は4198番を使う。CIの設定・必須チェック・試験の期待値は弱めない。

### 独立レビューでの修正

英語操作名を実際の「Accents」「Transparent」に統一した。試験のHTTPエラー監視はポート変更後も同一origin全体を対象にし、base外への誤った素材アクセスも検出する。特集の共有画像には既存の`header-cat.png`（226 × 120px）を指定し、固有のaltを付ける。

robots.txtは既存未整備。GitHub Pagesのプロジェクト配下に置く`/UInya/robots.txt`はドメイン直下のrobots.txtとしては機能しない。今回ドメイン直下のサイトや配信設定は変更せず、robotsの全拒否も追加しない。サイトマップへの3URL追加とHTML内リンクで発見可能にする。

素材棚と特集で重複していたプリセットの描画を`PresetArtwork.svelte`へまとめた。512pxの座標系・塗り色・画像/文字配置の正本を共有し、素材棚の既存viewBoxと見た目は引数で維持する。言語保存の確認はダミーキーではなく実際の`uinya-locale`を使う。

## 最終結果とレビュー

- AC1〜AC7の自動確認成功。日英初期HTMLはtitle/description/canonicalが各1件、HTML言語と相互hreflangが一致。JSなしでも16素材・手順・リンクを確認した。
- Harnessの最終実行はpassed、必須6チェック成功。既存5件と新規5件のブラウザー試験が成功した。最終HTMLは日本語22,109 bytes、英語21,006 bytes（非圧縮、本番build、macOS）。速度改善の主張や新しい性能基準は置かない。
- 設計図の①〜⑦を実画像で照合し、すべて設計どおり。エディタのリンクだけは未保存の編集を守るため別タブとし、キャンバスの矩形選択が残ることを試験した。
- 独立レビューの指摘（共有画像、HTTPエラー監視範囲、英語の操作名、実際の保存キーでの確認）を修正し、再レビューは指摘なし。文書の実施結果も反映した。これはAIによるレビューで、人間の承認ではない。
- 責務/コメントレビュー: christmasFeature.tsは固定の掲載内容、ChristmasFeature.svelteは表示、PresetArtwork.svelteは512px座標の描画、languageForRouteはja/enの固定判定。SSR hookとクライアント遷移が同じ判定を利用し、任意入力のHTML挿入や保存操作なし。新たな公開API/DB/依存なし。
- 残課題: 人間の見た目確認、実機/Safari、本番での配信確認、検索表示・エディタ利用への効果。共有画像は既存の小さな猫ロゴで、専用の大きいSNSカード作成は今回は対象外。
- 次に優先する候補: 公開が別途許可された後、新URLの配信とインデックス状況を確認し、検索クリックとサイト全体の閲覧・エディタ利用を分けて評価する。今回は計測サービスも設定変更も追加しない。
- 状態: ローカル差分のHumanReview待ち。push・merge・公開・Search Console変更は未実施。

## 2026-12-07の公開承認

ユーザーがこのチャットで「ページみたいので後悔してください」と依頼。「公開してください」の意味として公開まで進めることを回答し、前回のローカル限定範囲からcommit・push・PR・CI確認・merge・GitHub Pages公開へ範囲を更新する。Search Consoleの設定変更は行わない。
fetchしたmainは引き続きf36d573で、open PRなし。公開準備前の差分は保存済みのレビュー用patchと完全一致した。アプリケーションの再変更はなく、公開承認の記録だけを追記する。
