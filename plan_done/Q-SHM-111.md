# Q-SHM-111 — ベルトコンベヤーの上で箱を往復させるおじさん

状態: 完了（マージで確定）
PR: #721（claim #720）
担当: chatgpt-shm111-20261231T1659JST
着手: 2026-12-31T16:59:00+09:00

依存: FORM-MEC
成果物: content/problems/shm/SHM-111.json, src/animations/shm-111.mjs, src/physics/shm-111.mjs, src/web/shm-111-player.mjs, tests/shm-111.test.mjs, docs/audits/Q-SHM-111.md

東工大2007第1問のベルト・各箱の固定ばね・箱間ばねを維持。独立資料の実在するBurridge–Knopoff装置を参照し、原文・図・数値・誘導を転用しない。最初から二箱を用い、結合なしの固着滑り周期と散逸、二箱の同時滑りの厳密対称解、片方だけ滑る条件と連鎖の判定、数値・定性を問う。結合強度を操作できる可視化。

## 実装・検証

[問題別監査](../docs/audits/Q-SHM-111.md)。問題本文・5問・全解答・発展・有限速度アニメーション・固有単体・ブラウザ検査を実装。CIはPR #721を参照。独立した人間の試解・手動目視は未実施。
