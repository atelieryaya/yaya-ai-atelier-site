# YAYA ATELIER（弥々やや）公式サイト

Wixで作っていたサイトを、見た目はそのままに静的HTML（HTML / CSS / Vanilla JS）へ移したもの。
八花ノノサイトと同じ運用（GitHub Pages＋Web3Forms）。

## 構成

```
/
├── index.html              1ページ完結（Hero / Portfolio / Projects / About / Awards / Skills / Contact）
├── robots.txt
└── assets/
    ├── css/style.css
    ├── js/
    │   ├── works-data.js     ★作品データはここ1か所で管理
    │   └── main.js
    └── images/
```

## 作品を追加・変更する

1. `assets/js/works-data.js` に1件足す（title / description / image / url）
   - `featured: true` の作品が「連載中」の大きい枠（Portfolio）に出る。1件だけにする
   - それ以外は Projects のカードに上から順に並ぶ
   - `url: null` にするとリンクなしのカードになる
2. 画像を `assets/images/` に入れる（カードは縦3:4で切り抜かれる）
3. JS・CSSを変えたら、`index.html` 末尾と `<head>` の `?v=日付` を上げる（ブラウザに古いファイルが残るのを防ぐ）

About / Awards / Skills / Contact の文章は `index.html` を直接書き換える。

## フォント

- 英字見出し：Cormorant Garamond（Googleフォント）
- 日本語：游明朝・游ゴシック（パソコンに入っているものを使用）
- Wix版はAdobeフォントの游明朝・游ゴシックを使っていた。完全に揃えたい場合は、Adobe Fontsでこのドメイン用のWebプロジェクトを作って読み込む

## 元画像

Wixから回収した原寸画像は `../yaya-ai-atelier-site_wix原寸画像/` にある（サイトにはWeb用に縮めたものを置いている）。
