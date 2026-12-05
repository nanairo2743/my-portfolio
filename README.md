# nanairo ポートフォリオ

長尾夏希（nanairo）のプロフィールと作品を掲載する個人ポートフォリオです。Astro で静的 HTML を生成します。掲載データは `src/content/` の Markdown と YAML で管理します。

## ローカル開発

Node.js 22 以上と npm を使います。

```sh
npm install
npm run dev
npm run build
npm run check
npm run lint
npm run preview
```

| コマンド | 用途 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動する |
| `npm run build` | `dist/` に静的ファイルを生成する |
| `npm run check` | Astro と TypeScript の型を検査する |
| `npm run lint` | ESLint を実行する |
| `npm run preview` | ビルド済みの `dist/` を表示する |

## 掲載データの編集

| 編集するファイル | 反映先 |
| --- | --- |
| `src/content/profile/about.md` | About の名前と自己紹介、ヘッダーのハンドル |
| `src/content/profile/links.yaml` | Links の表示名、URL、アイコン |
| `src/content/profile/awards.yaml` | Awards の受賞歴 |
| `src/content/profile/skills.yaml` | Skills のアイコンカード |
| `src/content/works/*.md` | Works の作品カードと `/works/<ファイル名>/` の作品詳細 |
| `src/content/profile/jobs.yaml` | Jobs のアルバイト歴 |
| `src/content/profile/experiences.yaml` | Experiences の経歴 |

プロフィールの YAML はリスト形式です。各項目にファイル内で一意の `id` を付け、年月は `"YYYY-MM"` と書きます。生年月日には `"YYYY-MM-DD"` を使います。作品の日付には `"YYYY-MM"` または `"YYYY-MM-DD"` を使えます。

作品の本文は Markdown で書き、見出しは `##` から始めます。サムネイルは `src/assets/works/` に置き、Markdown からの相対パスを `thumbnail` に指定します。画像の代替テキストは `thumbnailAlt` に書きます。`featured: true` の作品は一覧の先頭に並び、`draft: true` の作品はビルドしたサイトの一覧と詳細ページに出ません。使えるアイコンキーは [src/lib/icons.ts](src/lib/icons.ts)、全フィールドの定義は [src/content.config.ts](src/content.config.ts) にあります。

編集後は `npm run build`、`npm run check`、`npm run lint` を実行してください。

## 公開手順

掲載内容を `main` にマージし、オーナーの端末で公開する `main` の内容を取得してから、次のコマンドを実行します。

```sh
npx wrangler login
npm run deploy
```

`wrangler login` はブラウザで Cloudflare の OAuth 認証を行います。`npm run deploy` はビルドの成功後に `dist/` を Cloudflare Workers Static Assets に公開します。GitHub Actions は品質検査専用です。Cloudflare の API トークンは GitHub に登録しません。

公開 URL が変わった場合は、[astro.config.mjs](astro.config.mjs) の `site` と [public/robots.txt](public/robots.txt) のサイトマップ URL を更新してください。
