# Q-MEC-001 — 液体を替えて台車を坂の上へ動かすおじさん

状態: 作業中
担当: chatgpt-mec001-20261229T191528JST
着手: 2026-12-29T19:15:28+09:00
成果物: content/problems.json (MEC-001), src/physics/immersed-cart.mjs, src/web/immersed-cart-player.mjs, tests/immersed-cart.test.mjs, docs/audits/Q-MEC-001.md

問題ID: MEC-001 / 主分野: MEC

## 着想元と独自性

新潟大学2023年度前期 第1問[1]
- [問題掲載先](https://bouseijuku.sakura.ne.jp/2023nigata-buturi-mondai.pdf) / [解説・出題単元](https://bouseijuku.sakura.ne.jp/2023nigata-buturi.pdf)
- 確認範囲: 問題PDF画像4頁・解説1頁確認（2026-12-29）。第三者掲載先であり、大学の公式原典・利用条件は別途確認する。本文・図・数値・小問の配列・解答は転載しない。利用区分は inspired（テーマのみ）。

## 独自作問の設計

液中の重りと滑車の原理。水平面ではなく斜面を使い、密度の異なる液体で測った加速度から未知の密度を逆算する。摩擦の有無・運動方向を確認。

- 高校物理・数学III/Cの範囲で全小問・通常解答を完結。大学範囲の説明は任意の発展解説に限る。
- 最終小問には独自の数値と単位を与える。D2〜D4は試解後に決定。
- 問題図は独自SVG。解答のアニメーション案: 斜面上の台車、液槽、張力と加速度を連動表示。
- 科学・技術コラム候補: 浮力・間接計測。実際の技術との関係を資料で検証する。

## 完了条件

AGENTS.md・DESIGN.md・各promptに従い、既存候補・問題との重複、原典・利用条件、全小問の高校範囲での試解、独立検算、図・数式実描画、アニメーションの物理・操作性、CI、PRを確認。mainマージ後に完了を記録する。
