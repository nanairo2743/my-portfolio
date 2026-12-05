# P4 デザイン強化（写真・画像を使って寂しさを解消）と細部の修正

状態: 完了

## 目的
公開版を見た本人から「デザインが少し寂しい」との指摘（2026-12-05）。本人の写真・研究の図・生成画像を使って、
人柄と作品が伝わるページにする。既存の構成（下線付き見出し、日付付きリスト、カード、フェードイン）と配色の方向性は保つ。

## 前提
- 作業ブランチ: `feat/visual-refresh`（Claude が作成済み）
- Claude が用意済みの素材（**EXIF / 位置情報は除去済み。元画像をリポジトリに追加しない**）:
  - `src/assets/photos/profile-uluru.jpg`（縦長。本人がウルルの前でピース。プロフィール写真に最適）
  - `src/assets/photos/uluru.jpg`（夕焼けのウルルの風景。ヒーロー背景向け）
  - `src/assets/photos/uluru-sunset.jpg`（本人とウルル、ジュースを持っている）
  - `src/assets/photos/beach.jpg`（本人が水辺で手を広げる笑顔の自撮り）
  - `src/assets/photos/rooftop.jpg`（本人が街を見下ろす屋上でピース）
  - `src/assets/photos/bike.jpg`（愛車のバイク Kawasaki Ninja）
  - `src/assets/photos/ramen.jpg`（塩ラーメン）、`src/assets/photos/hamburg.jpg`（鉄板ハンバーグ）
  - `src/assets/works/rikka.png`（rikka の実際の出力：フロアマップ上のパーティクルフィルタ軌跡）
- 写真の撮影地は、ウルル以外は**キャプションに地名を書かない**（位置の特定を避ける）。

## やること

### 1. ヒーロー（ページ最上部）を新設
- 背景に `uluru.jpg`（暗めのオーバーレイで文字を読みやすく）。その上に丸く切り抜いた `profile-uluru.jpg`、
  名前「長尾夏希」、ハンドル「nanairo」、一言「屋内位置推定を研究する大学院生 / Web とセンシングでものづくり」、
  所属「愛知工業大学大学院 経営情報科学研究科 M1」、SNS アイコンボタン（GitHub / X / Mail。`links.yaml` から読む）。
- ヒーロー用の文言は `src/content/profile/about.md` の frontmatter に `tagline`、`affiliation` を追加して持たせる（スキーマも更新）。
- 現在の About セクションは h1 をヒーローへ移し、About は h2 の通常セクションにする（h1 はページに 1 つ）。
- スマホではヒーローを縦積み、高さは画面の 70〜80% 程度。

### 2. About にプロフィールの要点カード
本文の横（スマホでは上）に、アイコン付きの小さな表: 所属 / 研究（屋内位置推定）/ 出身（岐阜県）/ 誕生日（2003.07.04）/ 趣味（旅行・バイク・ご飯・筋トレ）。
値は `about.md` の frontmatter から読む（`hobbies` 配列を追加）。

### 3. Works のサムネイル
- `rikka.md` に `thumbnail: ../../assets/works/rikka.png`。
- **`particle-filter-visualization.md` の `category` を `research` に変更**（本人指示）。
- サムネイルが無い `xdr-challenge-2025`、`particle-filter-visualization`、`mahjong-sensing` は、**画像生成ツールでイメージ画像を作る**
  （使えない場合は同じ方針の SVG イラストを手で作る）。
  - 共通スタイル: フラットなイラスト、16:10、文字・ロゴ・実在人物の顔を入れない、サイトのアクセント色に合う落ち着いた配色、3 枚で統一感
  - xdr: 博物館の展示フロアの見取り図の上に、スマートフォン・電波（UWB）・カメラ（VIO）・足跡（PDR）のアイコンと推定軌跡の線
  - particle-filter: 建物のフロアマップ上に散らばる多数の小さな点（パーティクル）と、それが収束していく歩行軌跡
  - mahjong: 麻雀卓と牌をセンサやカメラで読み取るイメージ（ハッカソンのプロトタイプらしいラフさ）
  - 保存先 `src/assets/works/<slug>.png`（または .webp）。`thumbnailAlt` も書く。報告に「生成画像である」ことを書く。
- サムネイルが無い場合のフォールバック（カテゴリ色のグラデーション + アイコン）も用意し、カードの高さが揃うようにする。
- 作品カードにカテゴリのバッジ（色分け）を付ける。

### 4. 新セクション「Life」（Experiences の後）
- 趣味を写真で見せるギャラリー。グループ: 旅行（uluru-sunset, beach, rooftop）/ バイク（bike）/ ご飯（ramen, hamburg）/ 筋トレ（写真なし、アイコンと一言）。
- データは `src/content/profile/life.yaml`（`id`, `title`, `description`, `photos: [{ src(image), alt, caption }]`）で管理し、スキーマも追加。
- キャプション例: 「オーストラリア留学中に訪れたウルル」「旅先で」「愛車の Ninja でツーリング」「ラーメン」「ハンバーグ」。地名はウルルだけ。
- 写真は `astro:assets` の `<Image>` / `<Picture>` で WebP / AVIF に変換し、`loading="lazy"`、適切な `sizes`。
- グリッドはスマホ 2 列、PC 3〜4 列。ホバーで少し拡大（reduced-motion では無効）。

### 5. 細部の修正（Claude が公開版を見て気づいた点）
- ヘッダー: 左に小さな丸いプロフィール画像 + 「nanairo」。ナビを About / Works / Career / Life に（スマホで折り返さない。必要なら横スクロール）。
  ヒーローの上では透明、スクロール後に今の半透明 + blur に切り替える（JS は外部スクリプトで。JS 無効でも読める配色に）。
- Jobs と Experiences をまとめて「Career」見出しの下に 2 カラム（スマホは縦積み）で並べる。
- Skills: アイコンを少し大きく、カードに軽い影。Java のフォールバック表示を他と見た目を揃える。
- フッターを追加: © 2026 長尾夏希 / SNS アイコン / 「Built with Astro」。
- 作品詳細ページ: タイトル上にサムネイルを大きく表示。前後の作品へのリンク、一覧へ戻るボタン。
- OGP 画像: `profile-uluru` と名前を合成した 1200×630 の画像を作り（ImageMagick `magick` がローカルにある）、`public/og.png` として BaseLayout の `og:image` / `twitter:card=summary_large_image` に設定。
- favicon: プロフィール写真の丸切り抜き（32/180px PNG）か、今の SVG を維持（どちらか良い方）。

## やらないこと
- 写真の元ファイル（EXIF 付き）を追加しない。外部画像・外部フォント・外部スクリプトを使わない（CSP を広げない）。
- 掲載文の事実関係の変更（上記の文言追加以外）。依存の追加。コミット。

## 受け入れ条件
- [x] `npm run build` / `npm run check` / `npm run lint` が通る（ビルドは `ASTRO_TELEMETRY_DISABLED=1`）
- [x] `dist/**/*.html` に src の無い `<script>` が無い
- [x] `src/assets/` の全 JPEG に GPS の EXIF が無い（`magick identify -verbose` で `GPS` がヒットしない）
- [x] 360px / 768px / 1280px で横スクロールが出ない。ライト / ダーク両方で文字が読める
- [x] ページの h1 は 1 つ。すべての画像に意味のある alt（装飾画像は空 alt）

## 報告してほしいこと
- 生成した画像と、使ったツール / プロンプト
- 追加したスキーマのフィールド
- 判断に迷った点

## 実施結果

- 画像生成ツール（ImageGen）で xDR Challenge 2025、パーティクルフィルタ可視化、麻雀センシングのイメージ画像を作成し、1280×800 の WebP として `src/assets/works/` に保存。rikka は用意済みの出力画像を使用。
- プロフィールのスキーマに `tagline`、`affiliation`、`research`、`hobbies` を追加。Life のスキーマに `id`、`title`、`description`、`photos[].{src, alt, caption}` を定義。
- ImageMagick でプロフィール写真と名前を合成し、1200×630 の共通 OGP 画像を作成。作品詳細では各作品のサムネイルを OGP に使用。favicon は既存の SVG を採用。
- テレメトリーを無効にしてビルドと型検査を実行し、lint も通過。生成 HTML 7 ページのスクリプト、h1、画像の alt と、JPEG 8 枚の GPS メタデータを確認。
- Chrome のローカル検証で全7ページを 360px・768px・1280px とライト／ダークの組み合わせで確認。42パターンで横スクロールなし。文字のコントラスト、スクロール時のヘッダー切り替え、JavaScript 無効時のヘッダー背景も確認。
