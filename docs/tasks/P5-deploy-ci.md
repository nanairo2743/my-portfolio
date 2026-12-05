# P5 デプロイ設定と CI

状態: 完了（未コミット）

## 目的
Cloudflare Workers Static Assets で公開できるようにし、GitHub Actions で品質検査を自動化する。

## 方針（personal-finance-os と同じ）
- デプロイは本人の端末から `npm run deploy`（wrangler の OAuth ログインを使う）。
  **GitHub に Cloudflare の API トークンを置かない**（漏えい経路を作らない）。
- GitHub Actions は検査専用（`permissions: contents: read`）。

## 前提
- Claude が `wrangler` を devDependencies に追加済み。

## やること
1. `wrangler.jsonc`: `name: "nanairo-portfolio"`、`compatibility_date: "2026-11-01"`、`assets.directory: "./dist"`、
   `assets.not_found_handling: "404-page"`、`workers_dev: true`、`preview_urls: false`。Worker スクリプト（`main`）は置かない（静的アセットのみ）。
2. `package.json` の scripts に `"deploy": "npm run build && wrangler deploy"` を追加。
3. `.github/workflows/ci.yml`: pull_request と main への push で、Node 24、`npm ci`、`npm run check`、`npm run lint`、`npm run build`、
   `npm audit --audit-level=high` を実行。ジョブ名は `check`。`permissions: contents: read`。actions はバージョンタグ固定。
4. `.github/dependabot.yml`: npm と github-actions を weekly。
5. `astro.config.mjs` の `site` を `https://nanairo-portfolio.nanairo2743.workers.dev` に（TODO コメントは「カスタムドメインを決めたら変更」に）。
   workers.dev のサブドメインが違っていたら Claude が直す。
6. `public/robots.txt`（全許可 + sitemap の URL）。
7. README に「公開手順」（`npx wrangler login` → `npm run deploy`）を追記。

## やらないこと
- 実際のデプロイ、GitHub の設定変更、コミット

## 受け入れ条件
- [x] `npm run build` / `npm run check` / `npm run lint` が通る
- [x] `npx wrangler deploy --dry-run` が成功する

Node 24 で検証し、Wrangler 4.171.0 が静的ファイル 27 件を読み込んで dry-run を正常終了した。ビルドと型検査では `ASTRO_TELEMETRY_DISABLED=1` を指定した。CI と Dependabot の YAML、および生成された robots.txt・サイトマップ・canonical をローカルで確認した。

`npm ci` と `npm audit --audit-level=high` は、この環境から npm レジストリを名前解決できず `getaddrinfo ENOTFOUND registry.npmjs.org` で終了した。GitHub Actions の実行結果と Cloudflare アカウントの workers.dev サブドメインは未確認。
