---
title: rikka（PDR ライブラリ）
summary: スマートフォンの加速度・角速度 CSV から屋内の歩行軌跡を推定する Python 製 PDR（歩行者自律航法）ライブラリ。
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

スマートフォンの加速度・角速度 CSV から屋内の歩行軌跡を推定する Python 製 PDR（歩行者自律航法）ライブラリ。通常の PDR に加え、フロアマップの壁情報を制約にしたパーティクルフィルタによる地図マッチング、BLE ビーコンを使ったランドマーク補正に対応する。

## 担当

設計・実装の全体。
