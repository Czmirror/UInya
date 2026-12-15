# 用途別候補の選択

対象は`tests/browser/generation-catalog.spec.ts`が直接呼ぶ`generateRandomLayout`。

- 既存18候補の実URLと配置範囲を維持する（全18候補試験）。
- 3テーマ×4用途、乱数0/0.5/0.999999で用途を限定し、同じ候補を除外する（explicit purposes試験）。
- 顔は同テーマを優先し、単一候補のbutton/frame/iconは別テーマの同用途へ切り替える（同上）。
- 空文字・null・配列・object・未知値を拒否する（unknown purposes試験）。

結果は作業計画に記録する。期待値を実装の候補抽出から計算せず、用途とSVGパスの対応を明示して検証する。
