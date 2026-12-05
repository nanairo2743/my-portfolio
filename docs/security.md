# セキュリティ設計

「本人だけが編集でき、他人は編集できない」「公開サイトに攻撃面を持たない」を目標にする。

## 1. 脅威と対策

| 脅威 | 対策 |
|---|---|
| 他人がサイトの内容を書き換える | 公開サイトは静的ファイルのみで、書き込み口が存在しない。内容の変更経路は GitHub `main` → CI → Cloudflare だけ |
| GitHub 経由での改ざん | リポジトリの書き込み権限は本人のみ（コラボレーターなし）。`main` にブランチ保護（force push / 削除禁止、CI 必須）。本人アカウントは 2FA 必須 |
| デプロイ経路の乗っ取り | Cloudflare API トークンは「Workers Scripts: Edit」の最小権限・このアカウント限定で発行し、GitHub Actions の Environment secret（`production`、`main` のみ）に保存。PR（fork 含む）からは deploy ジョブを動かさない |
| `/admin` 編集画面への不正アクセス（作る場合） | Cloudflare Access で本人のメールアドレスだけ許可（One-time PIN または GitHub IdP）。さらに CMS からのコミットには本人の GitHub 権限が必要なので二重に守られる |
| XSS（Markdown 本文の生 HTML） | ビルド時に rehype-sanitize でサニタイズ。CSP で inline script と外部スクリプトを禁止 |
| クリックジャッキング | `X-Frame-Options: DENY` と CSP `frame-ancestors 'none'` |
| 依存パッケージの脆弱性 | CI で `npm audit --audit-level=high`。Dependabot（GitHub）で更新通知 |
| 個人情報の過剰公開 | AGENTS.md「公開してよい個人情報」を正とする。住所・GPA・選考情報は載せない |
| メールアドレスの収集 | 公開は本人了承済み。mailto リンクで表示（必要なら後で難読化） |

## 2. セキュリティヘッダー（`public/_headers`）

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
```

- `style-src 'unsafe-inline'` は Astro のスコープ付きスタイルのため。外せる構成になったら外す。
- 外部画像（旧 esa の画像など）は使わず、`src/assets/` に取り込む方針。取り込み後は `img-src` を `'self' data:` に絞る。

## 3. 本人が行う設定（P5 / P6）

- [ ] GitHub: 2FA 有効、コラボレーターなしの確認、`main` のブランチ保護
- [ ] GitHub: Environment `production` を作り、`CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を登録
- [ ] Cloudflare: 最小権限の API トークン発行
- [ ] （`/admin` を作る場合）Cloudflare Zero Trust で Access アプリを作り、本人メールのみ許可
