# P1 Astro への移行とコンテンツ層の作成（roadmap の P1 + P2）

状態: 未着手

## 目的
`legacy/`（旧 Vite + React 版、動かない箇所あり）を、リポジトリ直下の Astro 静的サイトとして作り直す。
既存のセクション構成と見た目を継承しつつ、掲載データをすべて `src/content/` の Markdown / YAML に移す。

## 前提
- 作業ブランチ: `feat/portfolio-rebuild`（Claude が作成済み）
- Claude が済ませたこと:
  - 旧コードを `legacy/` に移動（参照用。**編集・削除しない**）
  - ルートの `package.json` と依存のインストール（astro 7, @astrojs/sitemap, rehype-sanitize, simple-icons, @astrojs/check, typescript, sass, eslint, eslint-plugin-astro, typescript-eslint, @eslint/js, globals）。**ネットワークは使えないので依存を追加しない**。必要なら報告に書く
  - `src/assets/works/utamatch.png`（うたまっちのサムネイル。旧 esa 画像をローカル化したもの）
  - ルートの `.gitignore`

## やること
1. 設定ファイルを作る: `astro.config.mjs`（`output: 'static'`、sitemap 統合、`site` は仮に `https://example.com` とし TODO コメント、Markdown に rehype-sanitize を適用）、`tsconfig.json`（`astro/tsconfigs/strict` を継承）、`eslint.config.js`（flat config、typescript-eslint + eslint-plugin-astro、`legacy/` と `dist/` と `.astro/` を除外）。
2. コンテンツコレクション `src/content.config.ts` を zod スキーマ付きで定義する。
   - `works`（glob: `src/content/works/*.md`）: `title`, `summary`, `category`（`hackathon` / `conference` / `research` / `personal` の enum）, `date`（date）, `techs`（アイコンキーの配列。未知のキーはビルドエラー）, `thumbnail`（`image()`、任意）, `thumbnailAlt`（任意）, `award`（任意）, `links`（`{label, url}` の配列、任意）, `featured`（bool, 既定 false）, `draft`（bool, 既定 false。true はビルドに含めない）
   - `profile` 系は YAML（file ローダー）: `links.yaml`、`skills.yaml`、`awards.yaml`、`experiences.yaml`、`jobs.yaml`。About は `src/content/profile/about.md`（frontmatter: `name`, `handle`, `birthday`, `hometown`、本文が自己紹介文）。
3. 旧データを移す（**文言は変えない**。最新化は P3 で別途行う）:
   - `legacy/src/const/about.ts` → `about.md`（name: 長尾夏希、handle: nanairo、birthday: 2003-07-04、hometown: 岐阜県）
   - `links.ts` / `skills.ts` / `award.ts` / `experience.ts` → 各 YAML
   - `legacy/src/const/works.ts`（アルバイト歴）→ `jobs.yaml`
   - `legacy/articles/7143.html.md`（うたまっち）→ `src/content/works/utamatch.md`（category: hackathon、award: Open Hack U 2024 TOKYO 優秀賞、techs: python / react / vite と、Spotify は simple-icons に `spotify` があればそれを使う。本文は「概要」「なぜこれを作ったのか」「使用技術」「リポジトリ」を移し、中身のない「なぜreactなのか」見出しは削除）
   - `7145` / `7147`（テスト記事）は移さない
4. アイコン: `legacy/src/components/shares/icon/index.tsx` の IconMap を参考に、`simple-icons` から SVG を出す `Icon.astro` を作る。キーの一覧は TypeScript の型としても使い、`techs` / `skills` のスキーマで検証する。simple-icons に無いもの（例: C 言語、メール）はフォールバック表示（文字のバッジ等）にする。
5. ページとコンポーネント:
   - `src/pages/index.astro`: セクション順は **About → Links → Awards → Skills → Works（作品）→ Jobs（アルバイト）→ Experiences**。旧版の「Works」はアルバイト歴だったので「Jobs」に、旧「Products」を「Works」に名前を変える。
   - `src/pages/works/[slug].astro`: 作品詳細（タイトル、日付、カテゴリ、受賞、技術アイコン、サムネイル、本文、リンク）。`getStaticPaths` で生成。
   - `src/pages/404.astro`
   - 共通レイアウト `BaseLayout.astro`（`<html lang="ja">`、title / description / OGP の meta、canonical、favicon）と `SectionLayout.astro`。
   - ヘッダー: 旧 `components/header` の見た目（左に「nanairo」、半透明 + blur の sticky ヘッダー）。ナビは Home と Works（`/#works`）。
6. デザインの継承とレスポンシブ化:
   - 旧版の SCSS（`legacy/src/layouts/**`、`legacy/src/components/**/*.module.scss`）の見た目を移植する: 下線が右に伸びるセクション見出し、最大幅 1200px、日付付きリスト、アイコンカードのグリッド、作品カード。
   - 色・余白・フォントは `src/styles/tokens.scss`（CSS 変数）にまとめ、`prefers-color-scheme` でライト / ダーク両対応（旧 `index.css` の Vite 雛形の色はそのまま使わない。白基調・黒文字・アクセント 1 色の落ち着いた配色に）。
   - 360px〜1440px で崩れないこと。スマホではヘッダーのナビが折り返さないよう調整、カードは 1 列に。
   - フェードイン: framer-motion の代わりに IntersectionObserver + CSS の小さな外部スクリプト（`src/scripts/fadein.ts` を `<script>` で読み込み）。`prefers-reduced-motion: reduce` ではアニメーションしない。JS が無効でも内容が表示されること。
7. セキュリティ:
   - `public/_headers` を `docs/security.md` の 2 節どおりに作る。ただし `img-src` は `'self' data:` にする（外部画像なし）。
   - **ビルド成果物の HTML にインラインスクリプト（`src` の無い `<script>`）が残らないこと**。Astro がスクリプトをインライン化する場合は設定で外部ファイル化する（`vite.build.assetsInlineLimit: 0` 等）。
   - 外部リンクには `rel="noopener noreferrer"`、`target="_blank"`。
   - `public/favicon.svg` を簡素なもの（「n」の文字など）で作る。
8. `README.md`（ルート）を、概要・コマンド・コンテンツの編集方法（どのファイルを直せば何が変わるか）で書き直す。

## 対象ファイル
- 作成: `astro.config.mjs`, `tsconfig.json`, `eslint.config.js`, `src/**`, `public/_headers`, `public/favicon.svg`
- 変更: `README.md`, `package.json`（scripts のみ。依存は変えない）
- 削除: なし

## やらないこと
- `legacy/` の編集・削除（P7 で削除する）
- 掲載文の書き換え・最新化（P3）
- wrangler / GitHub Actions の設定（P5）
- 依存パッケージの追加・更新、コミット

## 受け入れ条件
- [ ] `npm run build` / `npm run check` / `npm run lint` が通る
- [ ] `dist/index.html`、`dist/works/utamatch/index.html`、`dist/404.html` が生成される
- [ ] `grep -L 'src=' ` 相当の確認で、`dist/**/*.html` に src 無しの `<script>` が無い
- [ ] `dist/_headers` が存在する
- [ ] `src/` 内のコンポーネントに経歴・作品の文言がハードコードされていない（すべて `src/content/` から読む）
- [ ] `src/content/` に住所・GPA が含まれていない

## 報告してほしいこと
- 作成したファイルの構成と要点
- スキーマのフィールド一覧（P3 で使う）
- simple-icons に無くてフォールバックにしたアイコンキー
- 判断に迷った点・本人の判断が必要な点
