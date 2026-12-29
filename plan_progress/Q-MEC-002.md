# Q-MEC-002 — 加速する水槽の浮体を眺め続けるおじさん

状態: 作業中
担当: agent-q-mec-002-20261229-203959
着手: 2026-12-29T21:06:54+09:00
成果物: content/problems/mec/MEC-002.json, src/physics/accelerating-float.mjs, src/web/accelerating-float-player.mjs, tests/accelerating-float.test.mjs, docs/audits/Q-MEC-002.md

問題ID: MEC-002 / 主分野: MEC

## 着想元と独自性

共通テスト2026年度 物理 第1問問3
- [問題掲載先](https://bouseijuku.sakura.ne.jp/2026kyotu-buturi-mondai.pdf) / [解説・出題単元](https://bouseijuku.sakura.ne.jp/2026kyotu-buturi.pdf)
- 確認範囲: 問題PDF画像5頁・解説1頁確認（2026-12-29）。第三者掲載先であり、大学の公式原典・利用条件は別途確認する。本文・図・数値・小問の配列・解答は転載しない。利用区分は inspired（テーマのみ）。

## 独自作問の設計

密閉水槽に底から糸でつないだ浮体を置き、水槽の水平加速度と浮体の傾き・張力の関係を求める。水の圧力による力を同体積の水の運動から説明し、観測角・張力から加速度・質量を推定する。風船2個やバスの設定は使わない。

- 高校物理・数学III/Cの範囲で全小問・通常解答を完結。大学範囲の説明は任意の発展解説に限る。
- 最終小問には独自の数値と単位を与える。D2〜D4は試解後に決定。
- 問題図は独自SVG。解答のアニメーション案: 加速度に対する定常つり合いの連続比較（実際の過渡運動ではない）。
- 科学・技術コラム候補: 加速系の圧力場・傾斜計。実際の技術との関係を資料で検証する。
- 初稿試作: [drafts/mec-002.html](../drafts/mec-002.html)。完成教材ではない。BASE後に正式テンプレートと検証へ移行する。

## 完了条件

AGENTS.md・DESIGN.md・各promptに従い、既存候補・問題との重複、原典・利用条件、全小問の高校範囲での試解、独立検算、図・数式実描画、アニメーションの物理・操作性、CI、PRを確認。mainマージ後に完了を記録する。
