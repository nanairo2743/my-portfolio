# ロードマップ

2025-01 に途中で止まった Vite 版ポートフォリオを、Astro + Cloudflare で公開できる形に作り直す。

## 決定事項（2026-12-05 本人判断）

| 項目 | 決定 |
|---|---|
| フレームワーク | Astro（静的出力）。Vite / Next.js の残骸は破棄 |
| 公開先 | Cloudflare（Workers Static Assets、personal-finance-os と同じ流れ） |
| コンテンツ管理 | Markdown / YAML（`src/content/`）。esa 連携はやめる |
| 編集権限 | オーナー（本人）だけが編集できる。他人は編集不可。セキュリティはある程度しっかり |
| デザイン | 既存のセクション構成と見た目を活かして整え、レスポンシブにする |
| 公開する個人情報 | AGENTS.md「公開してよい個人情報」のとおり（住所は出さない） |
| 掲載作品 | ハッカソン・学会で発表したもの（rikka など研究関連も可） |

## フェーズ

| 番号 | 内容 | 担当 | 状態 |
|---|---|---|---|
| P0 | AGENTS.md / CLAUDE.md / roadmap / タスク票テンプレート / security.md | Claude | 完了 |
| P1 | （タスク票 P1-astro-migration で P2 と一体で実施）Astro への移行: ルートに Astro プロジェクトを作り、旧コードを `legacy/` に退避。既存セクション（About / Links / Awards / Skills / Works / Experiences / Products）とデザインを移植 | Codex | 完了（ecdba2b） |
| P2 | コンテンツ層: content collections（zod スキーマ）、作品一覧と `/works/[slug]` 詳細、404、Markdown サニタイズ | Codex | 完了（ecdba2b） |
| P3 | 最新情報の反映: Vault から掲載文を下書き → 本人確認 → `src/content/` に反映 | Claude 下書き / Codex 反映 | 完了（366a448、本番デプロイは未実施） |
| P4 | 見た目と品質: レスポンシブ、ダークモード、a11y、reduced-motion、OGP / meta / sitemap、`_headers` | Codex（Claude が実画面確認） | 未着手 |
| P5 | 公開設定: Wrangler、GitHub Actions での品質検査（build/check/lint/audit）、Dependabot。公開は本人の端末から Wrangler の OAuth 認証で実施 | Codex + 本人（ログイン・公開） | 完了（366a448、2026-12-05 workers.dev に公開） |
| P6 | 編集権限の固め: GitHub ブランチ保護、（希望があれば）`/admin` ブラウザ編集画面 + Cloudflare Access | 本人 + Claude | 未着手 |
| P7 | 後片付け: `legacy/` 削除、README 整備 | Codex | 未着手 |

## 本人の判断待ち

- カスタムドメインを使うか（使わなければ `*.workers.dev`）
- `/admin`（ブラウザから Markdown を編集する画面）が必要か。不要なら GitHub 上 / ローカルで編集する運用だけにする
