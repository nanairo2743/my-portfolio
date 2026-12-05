# P3 掲載内容の最新化

状態: 完了（未コミット）

## 目的
`src/content/` の旧データ（2025-01 時点）を、本人確認済みの最新内容（2026-12-05）に置き換える。

## 前提
- P1（Astro 移行）完了後に実施。スキーマは `src/content.config.ts` のものを使う。
- 下の内容は本人が確認済み。**ここに無い事実・数値・言い回しを足さない。**
- 住所・GPA・インターン・選考情報・順位は載せない。

## やること

### About（`src/content/profile/about.md` 本文を置き換え）

> 2003年7月4日生まれ、岐阜県出身。愛知工業大学大学院 経営情報科学研究科 経営情報科学専攻（修士課程）に在籍し、梶研究室で屋内位置推定の研究をしています。
>
> 高校（岐阜県立岐阜商業高校 情報処理科）では、簿記と並行してプログラミングを学び、基本情報技術者試験と日商簿記2級に合格しました。大学2年で初めてハッカソンに出場して力不足を痛感し、そこから本格的に学習に取り組むようになりました。3年で出場した Open Hack U 2024 TOKYO ではフロントエンドを担当し、チームで優秀賞を受賞しました。
>
> 研究室では、UWB・VIO・PDR を切り替える屋内位置推定に取り組み、xDR Challenge 2025 にはチームリーダー兼実装担当として参加しました。この研究で HCGシンポジウム2025 の特集テーマセッション賞を受賞しています。現在は、複数の測位手法の統合や切り替えに対応し、新しい手法を追加しやすい屋内位置推定システムの構築に取り組んでいます。

### Links
X（https://x.com/FAFGjWrsNovDqlJ）、GitHub（https://github.com/nanairo2743）、Mail（nanairo2743@gmail.com、mailto）。変更なしなら触らない。

### Awards（新しい順に表示）
| date | title | type | description | link |
|---|---|---|---|---|
| 2025-12 | HCGシンポジウム2025 | 特集テーマセッション賞 | UWB・VIO・PDRの切り替えによる位置推定 | https://www.hcg-ieice.org/hcg-symposium/2025/ |
| 2024-08 | Open Hack U 2024 TOKYO vol.2 | 優秀賞 | うたまっち | https://hacku.yahoo.co.jp/hacku2024_tokyo2/ |
| 2023-11 | 技育CAMPキャラバン | 企業賞 | 麻雀センシング | https://x.com/geek_pjt/status/1725814437653938213 |

（旧データの「技育CANP」は誤字）

### Skills
html, css, javascript, typescript, react, vite, astro, python, c, java, unity, git, github。
**nextjs は削除**。`astro` / `java` / `unity` がアイコンキーに無ければ追加（simple-icons に無いものはフォールバック表示）。

### Works（`src/content/works/*.md`。本文は「概要」「担当」「使用技術」の見出し程度で簡潔に）
1. `utamatch.md`（既存を更新）: 2024-08、hackathon、award「Open Hack U 2024 TOKYO vol.2 優秀賞」、featured: true。
   概要: 複数人のプレイリストの曲を1つにまとめて一覧表示し、何人が知っている曲かを表示する Web アプリ。カラオケで歌う曲に迷う場面を想定。
   担当: 5人チームでフロントエンドの実装と意見の整理を担当。techs: typescript, react, vite, python, spotify。
   links: フロントエンドのリポジトリ https://github.com/kajiLabTeam/openHackU2024_front
2. `xdr-challenge-2025.md`: タイトル「UWB・VIO・PDRの切り替えによる位置推定」、2025-09、conference、award「HCGシンポジウム2025 特集テーマセッション賞」、featured: true。
   概要: 視覚障害者の移動支援を目的に、UWB・VIO・PDR の3手法を軌跡の信頼度に基づいて動的に切り替える位置推定システム。IPIN 2025 の競技トラック xDR Challenge 2025（日本科学未来館）に参加した。
   担当: チームリーダー兼実装担当。ログと軌跡を可視化して誤差の原因をセンサ由来とアルゴリズム由来に切り分け、毎週の検証共有の場を作って改善の優先順位を決めた。
   techs: python。links: HCGシンポジウム2025 https://www.hcg-ieice.org/hcg-symposium/2025/
3. `rikka.md`: タイトル「rikka（PDR ライブラリ）」、2026-02、research、featured: true。
   概要: スマートフォンの加速度・角速度 CSV から屋内の歩行軌跡を推定する Python 製 PDR（歩行者自律航法）ライブラリ。通常の PDR に加え、フロアマップの壁情報を制約にしたパーティクルフィルタによる地図マッチング、BLE ビーコンを使ったランドマーク補正に対応する。
   担当: 設計・実装の全体。techs: python。links: https://github.com/kajiLabTeam/rikka
4. `particle-filter-visualization.md`: タイトル「パーティクルフィルタによる PDR + マップマッチングの可視化」、2024-12、personal。
   概要: パーティクルフィルタを用いた PDR とマップマッチングによる自己位置推定を実装し、推定の様子を可視化したもの。
   techs: python。links: https://github.com/kajiLabTeam/particle-filter-visualization-system
5. `mahjong-sensing.md`: タイトル「麻雀センシング」、2023-11、hackathon、award「技育CAMPキャラバン 企業賞」。
   概要: 技育CAMPキャラバンのハッカソンで、麻雀をテーマにしたセンシングに挑戦した作品。プロトタイプの段階だが企業賞をいただいた。
   techs: なし（空配列可）。links: 受賞の告知 https://x.com/geek_pjt/status/1725814437653938213
   ※ 中身の詳細は資料が無いので、これ以上書かない。

### Jobs
| 期間 | 勤務先 | 内容 |
|---|---|---|
| 2021-02〜2022-03 | マクドナルド | ホールスタッフ |
| 2022-11〜2026-03 | 道とん堀 | キッチンスタッフ |
| 2024-10〜現在 | LITALICOワンダー | 子ども向けプログラミング教室の講師（Scratch・Unity など） |

### Experiences
| 時期 | 内容 | 補足 |
|---|---|---|
| 2019-04〜2022-03 | 岐阜県立岐阜商業高校 | 情報処理科 |
| 2021-03 | 日商簿記2級 合格 | |
| 2021-04 | 基本情報技術者試験 合格 | |
| 2022-04〜2026-03 | 愛知工業大学 | 情報科学部 情報科学科 コンピュータシステム専攻 |
| 2024-05 | 梶研究室 配属 | |
| 2025-03 | オーストラリア 語学留学 | 1か月 |
| 2025-09 | xDR Challenge 2025 出場 | チームリーダー兼実装担当 |
| 2026-04〜現在 | 愛知工業大学大学院 | 経営情報科学研究科 経営情報科学専攻（修士課程） |

インターンは載せない。

## やらないこと
- スキーマやコンポーネントの大きな変更（表示に必要な最小限の調整は可。その場合は報告に書く）
- 依存の追加、コミット

## 受け入れ条件
- [x] `npm run build` / `npm run check` / `npm run lint` が通る
- [x] `dist/works/` に上記 5 作品のページが生成される
- [x] `grep -r "福光\|502-\|GPA\|インターン\|nextjs" src/content` がヒットしない

作品の日付スキーマに年月を追加し、指定された年月をその精度のまま表示した。Java は既存のテキスト表示を使用した。生成 HTML で作品・受賞歴・職歴・経歴の表示順も確認した。ローカル検証ではサンドボックスの書き込み制限に合わせ、ビルドと型検査で `ASTRO_TELEMETRY_DISABLED=1` を指定した。

## 表示の調整（P1 確認時に Claude が見つけたもの）
- Experiences が時系列順に並んでいない。Jobs と同じく **開始日の新しい順** にソートする（Awards も新しい順）。
- 作品一覧は `featured` を先、その中で日付の新しい順。
- 旧データ由来の表記（「入学」「参加」などの語尾）は上の表の文言に合わせて置き換える。
