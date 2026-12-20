# Controls

ゲームの入力処理・操作説明・キー割り当てを設計・変更する場合と、新しい入力デバイス・platform（スマホ、ゲームパッド等）に対応する場合に適用します。
目的は、開発者の手元の1つの操作環境で動いたことを、遊ぶ人の環境でも遊べることの代わりにしないことです。
エンジン固有のAPIは各stackのルールに、Web UIのタッチ操作は[Web](../stacks/web.md)にあります。

2026-11-12の見直しで軽くしました。行動（action）への割り当て、キー割り当ての変更、操作説明、タッチ操作の細かい項目は、ルールがなくてもモデルが行っていたため外しました（Rule review（共通Harnessの`docs/rule-review.md`））。

## 対応範囲

- キーボード・マウス・ゲームパッド・タッチのどれに対応するかを決める。決めていない場合は、現状をコードから調べて人間に確認する。
- 決めた範囲は、ステアリング`.harness/steering/tech.md`の「対応する入力」に書く。ステアリングがない導入先では`AGENTS.md`に書く。

## 中断と復帰

- タブの切り替え、ウィンドウのフォーカス喪失、スマホのバックグラウンドへの移動で、ゲームを一時停止する。一時停止しない場合はその理由を仕様に書く。
- 復帰したときに、押したままになったキーの状態を消す。
- エンジンの通知（Godotの`NOTIFICATION_APPLICATION_FOCUS_OUT`、Unityの`OnApplicationPause`・`OnApplicationFocus`等）がWeb出力でも届くかは、対象のブラウザーで確かめる。届かない場合はブラウザーの`visibilitychange`・`blur`を使う。

## ブラウザーの制約

- 音声は、利用者がページを操作した後でないと再生できない（自動再生の制限）。最初のクリック・キー入力で音声を開始する（Web Audio APIなら`AudioContext`の`resume()`）。
- iframeに埋め込むと、クリックするまでキー入力が届かない。開始時にクリック・タップを求める画面を置く。

## 検証

- 対応すると決めた入力ごとに、[Runtime verification](runtime-verification.md)の「描画・操作」として実際に操作して確かめる。
- 実機・対象ブラウザーで試せない入力は、未検証として残す。エミュレーターや開発者ツールの端末表示で確かめた場合は、そう書く。

## 一次資料

- [MDN: Autoplay guide for media and Web Audio APIs](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)
- [MDN: Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
