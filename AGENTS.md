# AGENTS.md — このリポジトリで作業するエージェント向けの指示

Claude Code、Codex CLI など、このリポジトリで作業するすべてのエージェントが最初に読むファイルです（正本）。
Claude Code 固有の補足は [CLAUDE.md](CLAUDE.md) にあります。両者の方針を変えるときは両方を同時に更新してください。

会話、コメント、コミットメッセージ、ドキュメントはすべて日本語で書いてください。識別子とコマンドは英語のままでかまいません。

## プロジェクト概要

長尾夏希（nanairo）の個人ポートフォリオサイトです。

- フレームワーク: **Astro**（静的出力のみ。SSR・API ルートは作らない）
- 公開先: **Cloudflare Workers Static Assets**（`wrangler deploy`）。カスタムドメインは未定
- コンテンツ: Markdown / YAML ファイルで管理（`src/content/`）。外部 CMS（esa など）には依存しない
- 編集できるのはオーナー（本人）だけ。仕組みは「セキュリティ方針」を参照

```
src/content/        掲載データの正本（Markdown / YAML）。オーナーだけが編集する
  works/*.md        作品・研究（frontmatter + 本文）
  profile/          about / links / skills / awards / experiences / jobs
src/components/     UI コンポーネント（.astro。動きが必要な箇所だけ最小限の island）
src/layouts/        ページ・セクションの共通レイアウト
src/pages/          ルーティング（/ , /works/[slug] , 404）
public/             静的ファイル。public/_headers にセキュリティヘッダー
docs/               roadmap（計画）/ tasks（タスク票）/ security / operations
legacy/             （移行完了まで）旧 Vite 版。移行後に削除する
```

## 開発コマンド

Node 22 以上、npm を使います。

```bash
npm install
npm run dev          # 開発サーバー
npm run build        # 静的ビルド（dist/）
npm run check        # astro check（型検査）
npm run lint         # ESLint
npm run preview      # ビルド結果の確認
```

**完了の条件**: `npm run build`、`npm run check`、`npm run lint` の 3 つがすべて通ること。通らないまま終える場合は、失敗の出力を報告に書く。

## コンテンツの扱い

- 掲載データの正本は `src/content/` です。コンポーネント内に経歴や作品の文言をハードコードしないでください。
- 文言の素材は、本人の Obsidian Vault（`~/Library/Mobile Documents/iCloud~md~obsidian/Documents/LIfe`）の
  `03_Career/就活プロフィール.md`、`面接エピソード集.md`、`自分史.md`、`02_Research/Rikka/` などにあります。
  - **Vault は読み取り専用**。このリポジトリの作業で Vault を編集しない。
  - Vault にない経験・役割・成果・数値を創作しない。ES の言い回しを流用するときも事実の範囲を超えない。
  - Vault には ES の選考状況、年収希望、志望順位など公開しない情報が多い。下の「公開してよい個人情報」以外は載せない。
- 掲載文の新規作成・大きな書き換えは、本人の確認を取ってから反映する。誤字・表記ゆれの修正は確認不要。

### 公開してよい個人情報（2026-12-05 本人判断）

| 項目 | 扱い |
|---|---|
| 氏名・ハンドル（nanairo） | 公開可 |
| 生年月日 | 公開可 |
| 出身 | 「岐阜県出身」まで公開可 |
| Gmail アドレス、X アカウント、GitHub | 公開可 |
| ハッカソン・学会で発表した作品（rikka など研究関連を含む） | 公開可 |
| 本人が提供した写真（顔写真・趣味の写真） | 公開可（2026-12-05）。**EXIF（GPS・端末情報）を必ず除去してからリポジトリに入れる**（`magick in.jpg -auto-orient -strip out.jpg`）。キャプションに撮影地を書かない（ウルルなど本人了承済みの観光地は可） |
| **住所** | **公開しない**（市区町村も出さない） |
| GPA、選考状況、志望企業、ES 本文、年収希望、体重などの健康情報 | 公開しない |

迷ったものは載せずに、判断が必要な事項として報告に挙げてください。

## セキュリティ方針

詳細は [docs/security.md](docs/security.md)。要点だけ書きます。

1. **攻撃面を持たない**: 完全な静的サイトにする。サーバー側の処理、フォーム送信、データベース、ログイン機能を公開サイトに作らない。
2. **編集はオーナーだけ**: コンテンツの変更は GitHub の `main` へのマージ経由でのみ本番に出る。書き込み権限は本人だけ。
   ブラウザ編集画面（`/admin`）を作る場合は、Cloudflare Access で本人のメールアドレスだけに制限し、さらに GitHub 側の権限でも二重に守る。
3. **セキュリティヘッダー**: `public/_headers` で CSP、HSTS、X-Frame-Options、X-Content-Type-Options、Referrer-Policy、Permissions-Policy を設定する。
   外部スクリプトを増やすときは CSP を最小限だけ広げ、理由を docs/security.md に書く。インラインスクリプトは原則使わない。
4. **Markdown の HTML**: 本文の生 HTML はビルド時にサニタイズする（`<script>`、イベントハンドラ属性、`javascript:` URL を除去）。
5. **秘密情報を Git に入れない**: Cloudflare API トークン、GitHub トークン、`.dev.vars`、`.env*` はコミットしない。中身を出力・ログ・会話に出さない。
6. **依存関係**: 新しい依存は必要最小限にし、追加前に用途を報告に書く。`npm audit` の high 以上は放置しない。

## 自律して進める範囲

- 確認なしでよい: 調査、実装、テスト・ビルドの実行、ドキュメント更新、作業ブランチでのコミット
- 事前に本人の確認が必要: 本番デプロイ、Cloudflare / GitHub の設定変更（Access、ブランチ保護、DNS）、
  新しい外部サービスの利用、掲載文の新規作成・大幅な書き換え、`main` への push、履歴の書き換え
- 削除・外部送信・破壊的な Git 操作は本人の明示的な承認なしに行わない（`legacy/` の削除は移行完了後にロードマップどおり行う）
- 既存の未コミット変更は本人の作業として扱い、上書き・破棄しない
- **表示確認は専用のヘッドレスブラウザ（Playwright / Puppeteer 等の新規プロファイル）だけで行う。本人が使っている Chrome や他のアプリを Computer Use で操作しない**（2026-12-05、Codex が検証中に本人の Chrome のタブを遷移させたため）

## コードの約束事

- TypeScript strict。`any` を使わない。
- コンテンツコレクションは `src/content.config.ts` の zod スキーマで型を定義し、frontmatter の誤りをビルドエラーにする。
- スタイルは既存デザイン（半透明の固定ヘッダー、下線付きセクション見出し、フェードイン、日付付きリスト、アイコンカード）を継承する。
  SCSS Modules または Astro のスコープ付き `<style>` を使い、色・余白はデザイントークン（CSS 変数）にまとめる。
- レスポンシブ（360px〜）、ライト / ダーク両対応、`prefers-reduced-motion` でアニメーションを止める。
- 画像には `alt` を付ける。見出し階層を崩さない（ページに `h1` は 1 つ）。

## 作業の記録

- 計画: [docs/roadmap.md](docs/roadmap.md)。タスク票: `docs/tasks/<番号>-<短い名前>.md`（テンプレートは [docs/tasks/README.md](docs/tasks/README.md)）
- タスクを終えたらタスク票の冒頭を「状態: 完了（コミット <hash>）」に書き換え、roadmap の該当行を更新する。
