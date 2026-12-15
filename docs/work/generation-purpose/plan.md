# 用途別の猫素材生成

- 要求/承認: 2026-12-15の会話で、5用途の選択、作り直し時の用途維持、日英・モバイル・履歴保持を含む実装差分と検証を明示依頼された。push・マージ・公開は禁止。
- 基点: GitHubからmainの`1a730280c75d42932b224796fb1c42bab9378bf6`を取得。未マージPRなし。以前の一時フォルダには欠落があるため触らず、新規コピー`/private/tmp/uinya-purpose-1215`の`codex/generation-purpose`で作業。
- 既存仕様: PR #56の3テーマ・18候補、追加と直前だけの差し替え、配色/重なり順/背景保持、原子的な読込と履歴復元を再利用する。
- 仕様: `docs/specs/generation-quality.md`のAC6〜AC9に追加。試験は既存functional仕様と新しい`docs/tests/unit/random-cat-ui.md`に対応付ける。
- 方針: 用途選択は次の追加だけに適用する。作り直しは直前の実用途を維持するため、おまかせでも顔からボタンへ変わらない。テーマ内に別案がないボタン等は用途を優先して別テーマを選ぶ。顔は同テーマの別案を優先する。
- 役割: `randomCatUi.ts`が用途と候補選択の正本、Toolbarは次の選択と日英UI、Canvasは最後の実用途と履歴、pageは型付きイベントの接続を担当。保存形式、画像、依存、CIの変更なし。
- 入力境界: native selectは固定5値を使用。純粋生成関数でも許可リストにない用途をRangeErrorで拒否する。任意URLや外部サービスは追加しない。未知themeの既存fallbackは保つ。
- UI: 既定の水準B。既存の暖色と文字・余白を使用する。設計図は同階層の`wireframe.html`。
- 設計図の注釈: ①ラベル付き用途select（初期値おまかせ）、②別の案を追加、③直前の案を作り直す、④現在の作り直す対象。①②③は44px以上を仮のタッチ目安とし、select文字は16px。狭い画面は①を1行、②③を次の行へ折り返す。読込中は①②③を無効、未生成/読込後は③を無効、失敗時は旧案と④を保持する。
- 状態: nextPurposeはToolbar内の選択、lastPurposeはCanvas内の確定した実用途。変更前のlastPurposeも履歴に記録し、undo/redoで復元。clear/loadではlastPurposeを解除する。次の選択をundoで戻すことはしない。
- 検証: 型検査、既存全試験、18候補の実URL、各用途の候補制限とテーマfallback、変更後のselectorを無視する作り直し、手動素材/前の生成物/重なり順/背景、undo/redo、互換save/load、日英390pxのtouch操作とfocus、SVG/PNG、予期しないconsole/pageエラー、Harness検査、独立レビュー。
- 検証の穴: 既存の依存脆弱性検査未設定、linter/formatter未設定は前回記録を継続。品質設定や依存更新をこの差分には含めない。
- 差し戻し: このローカル差分のみを取り除けばPR #56の仕様に戻る。ユーザーの既存変更を破棄しない。外部書込は行わない。

```mermaid
sequenceDiagram
  actor User
  participant Toolbar
  participant Canvas
  participant Catalog
  User->>Toolbar: 用途を選択
  Toolbar->>Canvas: 追加(nextPurpose)
  Canvas->>Catalog: 選択用途から候補を選ぶ
  Catalog-->>Canvas: SVG + 実用途
  Canvas->>Canvas: 読込成功時だけ配置・履歴へ実用途を記録
  User->>Toolbar: 別の用途を選択
  Toolbar->>Canvas: 作り直し
  Canvas->>Catalog: lastPurposeで別候補を選ぶ
  User->>Canvas: undo / redo
  Canvas->>Canvas: 図形とlastPurposeを復元
  Canvas-->>Toolbar: 作り直す対象を表示
```

## 結果（2026-12-15）

- `npm run check`: 成功、エラー0/既存のTailwind `@apply`警告12件。
- `npm run test:browser`: 成功、25件（約2分）。GitHub Pagesと同じ`/UInya/`を使う静的ビルドも成功。既存のSvelte export警告は残る。
- AC6: 18候補の実URL/配置、3テーマ×4用途×乱数境界、未知用途拒否を確認。新たなSVGや外部URLは不要。
- AC7: 全5用途で生成後の選択変更、元の実用途を維持した別案への差し替え、生成数不変を確認。おまかせも実用途を維持。
- AC8: 手動矩形/前の生成物の内容と順序、背景、undo/redo後の用途と対象の復元、従来形式のsave/load、SVG/PNGの511×129px出力を確認。PR #56の失敗時保持と取消し試験も成功。
- AC9: 日英それぞれ390×844px、touch対応Chromiumでtap操作、全選択肢、44px以上の操作域、画面内の収まり、focusと切替後の選択維持を確認。
- 実画面: インアプリブラウザで猫の顔を追加後に選択欄をボタンへ変更して作り直し、対象が猫の顔のままであることを確認。デスクトップと日英モバイルの画像を目視確認した。
- 設計図比較: ①native select、②追加、③作り直し、④対象表示はいずれも設計どおり。狭い画面では①と②③を分け、補足を折り返す。参考画像はチャット側の`uinya-generation-purpose-desktop.jpg`、`uinya-generation-purpose-mobile-ja.png`、`uinya-generation-purpose-mobile-en.png`。
- Harness: 設定/冒頭説明/文字コード・改行/秘密情報検査と`git diff --check`が成功。単独linter/formatter、依存脆弱性検査の未設定は既存記録どおり。
- 独立レビュー: 用途・おまかせ・作り直し・undo/redo・clear/load・入力境界・コメントを確認し指摘なし。自己レビューでも用途の定義を共有し、素材カタログと履歴を二重管理していないことを照合した。
- 未検証: iOS/Android実機のネイティブ選択UIと読み上げ、Safari/Firefox、人間による見た目の好み。実機確認済み・アクセシビリティ適合とは主張しない。
- 範囲外で見つけたこと: 既知のSvelte/Tailwind警告と未設定検査のみ。無関係な依存・CIは変更していない。
- 次の候補: 候補数が少ないボタン・フレーム・アイコンを増やす。ただし今回の目的は用途選択であり、素材は既存18候補を維持する。
- 状態: HumanReview待ち。ローカル差分のみ。push・PR作成・マージ・公開を行っていない。

## PR化の承認

前項はローカル差分完成時点の記録。その後の会話で「pr作ってください、問題無ければマージお願いします」と依頼され、PR作成・CI確認後のマージが承認された。リモートmainは基点と同じ`1a73028`で、重複PRはない。コードの変更はないため、既存の25試験の結果に加えて同じコミットのCIを確認する。
