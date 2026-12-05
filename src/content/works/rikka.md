---
title: rikka（屋内位置推定ライブラリ）
summary: 複数の測位手法を統合・切り替えできることを目指す Python 製の屋内位置推定ライブラリ。現在は PDR（歩行者自律航法）に対応。
category: research
date: "2026-02"
techs: [python]
featured: true
links:
  - label: GitHub リポジトリ
    url: https://github.com/kajiLabTeam/rikka
thumbnail: ../../assets/works/rikka.png
thumbnailAlt: フロアマップに重ねた rikka のパーティクルフィルタによる推定軌跡
---

## 概要

複数の測位手法を統合・切り替えできる屋内位置推定システムを目指して開発している Python 製のライブラリ。現在は、スマートフォンの加速度・角速度 CSV から歩行軌跡を推定する PDR（歩行者自律航法）に対応し、フロアマップの壁情報を制約にしたパーティクルフィルタによる地図マッチングや、BLE ビーコンを使ったランドマーク補正も使える。今後は対応する測位手法を増やしていく予定。

## 担当

設計・実装の全体。
