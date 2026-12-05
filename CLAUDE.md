# CLAUDE.md

@AGENTS.md

制約、コマンド、自律して進める範囲、コードの約束事は、上の AGENTS.md に書いてあります（Codex と共通）。ここには、Claude Code を使うときの補足だけを書きます。

## 役割分担（2026-12-05 本人方針）

**Claude の使用量を節約するため、実装は Codex に任せる。** Claude は統括役です。

| 作業 | 担当 |
|---|---|
| roadmap の管理、タスクの分割、タスク票（`docs/tasks/`）の作成 | Claude |
| 実装コード | Codex CLI |
| 差分レビュー、build / check / lint の再実行、ブラウザでの表示確認、コミット、PR | Claude |
| Vault からの掲載文の下書き（本人確認用） | Claude |
| Cloudflare / GitHub へのログイン、アカウント・権限設定 | 本人 |

ごく小さな修正（設定値 1 行、誤字など）と、Codex では難しい作業（実画面を見ながらの微調整）だけ Claude が直接書いてよい。

## Codex に任せるときの手順

1. Claude が作業ブランチを切る（Codex はブランチを切り替えない）。未コミット変更がない状態で渡す。
2. タスク票を `docs/tasks/<roadmap の番号>-<短い名前>.md` に書く。対象ファイル、受け入れ条件、検証コマンドを必ず含める。
3. 依存パッケージの追加が必要なら、Claude が先に `npm install <pkg>` しておく（Codex の workspace-write ではネットワークが使えない）。
4. Codex を非対話で実行し、出力を scratchpad に保存する。Bash の `run_in_background` で実行する。
   ```bash
   codex exec -s workspace-write -C /Users/nagaonatsuki/GitHub/my-portfolio \
     -o <scratchpad>/codex-<タスク名>.md \
     "AGENTS.md と docs/tasks/<タスク票>.md を読み、タスク票のとおりに実装してください。コミットはしないでください。"
   ```
5. 終わったら `git status` と `git diff` を読み、AGENTS.md の制約（特に公開してよい個人情報、セキュリティ方針）に反していないか確認する。
6. `npm run build`、`npm run check`、`npm run lint` を Claude が自分で実行し直す。Codex の報告をそのまま信じない。
7. 見た目に関わる変更は、`npm run preview` を起動し、ブラウザ自動操作で PC 幅（1280px）とスマホ幅（375px）のスクリーンショットを確認する。
8. 直すところがあれば `codex exec resume --last "<追加の指示>"` で続きを頼む。
9. Claude がコミットし、タスク票と roadmap を更新する。

## モデルの使い分け

軽い作業（コミット、検算、決まった手順）は Sonnet / Haiku、普通の作業（タスク票作成とレビュー）は Sonnet、
設計判断や原因不明の不具合だけを Opus にする。
