# 技術スタック

- Node.js 22以上（Harness）、SvelteKit 2、Svelte 4、TypeScript 5、Vite 5、Fabric.js 5、Tailwind CSS 3。
- GitHub Pagesに静的配信する。配信設定は `.github/workflows/` にある。
- 保存機能はブラウザーのローカルストレージを使う。素材はSVGまたはPNGとして書き出す。
- SVG素材は `static/` に置く。専用のデザインツールの指定はない。

## 計測

GA4は公開先 https://czmirror.github.io/UInya/ のエディターと日英の冬特集のみで使う。ヘッダー下で許可を得てから読み込み、フッターから変更できる。広告と拡張計測は無効。送信範囲は `docs/specs/analytics.md` にある。
