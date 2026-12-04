<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/kwy404/installkite@main/assets/mascot-dark.svg">
    <img src="https://cdn.jsdelivr.net/gh/kwy404/installkite@main/assets/mascot.svg" width="150" alt="installkite のマスコット Skye: 航空便の縁取りがある青い凧で、しっぽに封筒を運んでいる">
  </picture>
</p>

<h1 align="center">installkite</h1>

<p align="center">コマンドひとつで、ウェブサイトをインストールできてオフラインでも動くようにします。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/installkite"><img src="https://img.shields.io/npm/v/installkite?color=2b8ff0&label=npm" alt="npm のバージョン"></a>
  <a href="https://github.com/kwy404/installkite/actions/workflows/ci.yml"><img src="https://github.com/kwy404/installkite/actions/workflows/ci.yml/badge.svg" alt="CI の状態"></a>
  <a href="https://github.com/kwy404/installkite/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/installkite?color=2b8ff0" alt="MIT ライセンス"></a>
</p>

<p align="center">
  <a href="https://kwy404.github.io/installkite/ja/">ウェブサイト</a> &middot;
  <a href="https://kwy404.github.io/installkite/app/">サイトを診断</a> &middot;
  <a href="https://kwy404.github.io/installkite/generator.html">アイコン生成</a> &middot;
  <a href="https://kwy404.github.io/installkite/docs.html">ドキュメント</a>
</p>

<p align="center">
  <a href="https://github.com/kwy404/installkite/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/installkite/blob/main/i18n/README.pt.md">Português</a> &middot;
  <a href="https://github.com/kwy404/installkite/blob/main/i18n/README.es.md">Español</a> &middot;
  日本語
</p>

サイトのフォルダーで `npx installkite init` を実行してください。PNG か SVG ひとつから、ウェブアプリマニフェスト、すべてのサイズのアイコン、オフラインページ付きの service worker、HTML の head タグを書き出します。これでブラウザーはサイトをスマートフォンやパソコンに、専用のアイコンとウィンドウでインストールし、ネットワークがなくても開けるようになります。ふつうに閲覧する人には何も変わりません。

## クイックスタート

```bash
npx installkite init --dry-run   # 変更の差分を先に確認
npx installkite init             # いくつかの質問に答える、または --yes
npx installkite doctor           # ブラウザーが求める条件をチェック
```

HTTPS で公開してください。その後サイトをビルドするたびに、キャッシュするファイルの一覧を更新します。

```bash
npx installkite build
```

素の HTML フォルダーのほか、Vite、Next.js (静的エクスポート)、Astro、WordPress、Laravel のサイトで動きます。それぞれの手順は[レシピ](https://kwy404.github.io/installkite/docs.html#recipes)にあります。

## 書き出されるもの

| ファイル | 内容 |
| --- | --- |
| `manifest.webmanifest` | 名前、色、開始 URL、表示モード、アイコン、ショートカット |
| `icons/`、`apple-touch-icon.png`、`favicon.ico` | 10 サイズ、セーフゾーンの余白付き maskable アイコン、iPhone 用アイコン、favicon |
| `sw.js` | コンテンツのハッシュ付きでページをキャッシュする service worker |
| `offline.html` | ネットワークがないときに表示する、サイトの色のページ |
| `installkite.js` | 4.4 kB のスクリプト: インストールボタン、iPhone のインストール手順、更新の通知、オフラインのバッジ |
| `installkite.config.json` | init が決めた内容。次回からは何も聞かれません |

head タグは各ページの `<!-- installkite:start -->` と `<!-- installkite:end -->` の間に入ります。init をもう一度実行すると、そのブロックだけをその場で更新し、もともとあったタグは残します。

## コマンド

```text
npx installkite init        すべてを書き出し、head タグを追加
npx installkite build       ビルド後にキャッシュ一覧を更新 (CI では --check)
npx installkite doctor      ディスク上のファイルをチェック
npx installkite doctor <url> 公開中のサイトをチェック (例: example.com)
npx installkite icons <img> アイコンだけを書き出す
npx installkite remove      HTML から installkite のタグを取り除く
```

すべてのオプションは [CLI のドキュメント](https://kwy404.github.io/installkite/docs.html#init) (英語) にあります。

## 自分のインストールボタン

```html
<script src="/installkite.js" data-sw="/sw.js" data-install="auto" defer></script>
<button data-installkite-install hidden>アプリをインストール</button>
```

ボタンはブラウザーがサイトをインストールできるようになるまで隠れています。iPhone と iPad では、代わりにホーム画面に追加する手順を表示します。もっと細かく制御するには:

```js
installkite.on('installable', () => showMyButton());
const outcome = await installkite.install(); // 'accepted'、'dismissed'、'instructions'、'unavailable'
installkite.on('update', ({ apply }) => showBanner('新しいバージョン', apply));
```

[ランタイム API](https://kwy404.github.io/installkite/docs.html#runtime-api) と [Node API](https://kwy404.github.io/installkite/docs.html#node-api) も参照してください。

## 制限

- SVG のロゴは小さな内蔵レンダラーで描画します。テキスト、マスク、フィルター、パターンは警告を出してスキップするので、テキストは先にアウトライン化してください。
- CLI が読めるのは PNG と SVG です。オンラインの生成ツールは JPEG と WebP も読めます。
- iPhone と iPad にはインストールのプロンプトがなく、デスクトップ版 Firefox はサイトをインストールしません。オフラインページはそこでも動きます。

## ウェブサイト

[ウェブサイト](https://kwy404.github.io/installkite/ja/)では、ビフォーアフター、init が書き出す各ファイル、オフラインで動くサイトを見られます。[サイト診断](https://kwy404.github.io/installkite/app/)、[マニフェストとアイコンの生成ツール](https://kwy404.github.io/installkite/generator.html)、[ドキュメント](https://kwy404.github.io/installkite/docs.html)、ガイドもあります。ホームページは英語、ポルトガル語、スペイン語、日本語で、ドキュメントとガイドは英語です。サイト自体も installkite でインストールできるので、オフラインでも開けます。

## ガイド (英語)

- [What makes a website installable](https://kwy404.github.io/installkite/make-website-installable.html)
- [Installing a website on iPhone and iPad](https://kwy404.github.io/installkite/add-to-home-screen-ios.html)
- [An offline page with a service worker](https://kwy404.github.io/installkite/service-worker-offline-page.html)
- [App icon sizes and maskable icons](https://kwy404.github.io/installkite/pwa-icon-sizes.html)

## kwy404 のほかのプロジェクト

[Monsoon](https://kwy404.github.io/monsoon/)、[Voodoo.js](https://kwy404.github.io/Voodoo.js/)、[breakhound](https://kwy404.github.io/breakhound/)、[vueleap](https://kwy404.github.io/vueleap/)、[graphemely](https://kwy404.github.io/graphemely/)、[numberparrot](https://kwy404.github.io/numberparrot/)、[edgegoat](https://kwy404.github.io/edgegoat/)、[cookieowl](https://kwy404.github.io/cookieowl/)、[a11ymedic](https://kwy404.github.io/a11ymedic/)、[fontsketch](https://kwy404.github.io/fontsketch/)、[kastor](https://kwy404.github.io/kastor/)。

## 作者

**Alexandre Kohler** ([GitHub](https://github.com/kwy404)、[LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/))。ウェブサイトは [Monsoon](https://kwy404.github.io/monsoon/) で作られ、インタラクティブな部分は [Voodoo.js](https://kwy404.github.io/Voodoo.js/)、アイコンは [glyphfox](https://github.com/kwy404/glyphfox) を使っています。

## ライセンス

[MIT](https://github.com/kwy404/installkite/blob/main/LICENSE)
