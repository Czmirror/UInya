# 3状態の書き出し

[仕様](../../specs/all-shelf-expansion.md)のAC1・AC2を対象とする。具体値はPlaywrightのテストで管理する。

- 対象判定は組の有無、複数時の選択、欠落や重複を検証する。
- 座標は各状態の原点と押下差分を、実際の出力画像で確認する。
- 読み込み失敗時に出力を中止し、次の操作で回復することを確認する。

## 実施結果

- 対象判定は button strip rejects mixed states と button strip handles missing で成功。グループ化した別のボタンを誤って書き出さないことも確認。
- 描画は button strip keeps edited lettering と button strip ignores editor viewport で成功。3状態の文字差分、押下時の12pxの移動、画面外移動後のPNGの一致を確認。
- 復旧は button strip handles missing で画像の復号を1回失敗させて成功。再試行後のPNGは失敗前と一致。
