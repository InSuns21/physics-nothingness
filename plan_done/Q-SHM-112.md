# Q-SHM-112 — 物体を衝突させて停止位置を記録するおじさん

状態: 完了（マージで確定）
PR: #733（claim #728）
担当: chatgpt-shm112-20261231T1727JST
着手: 2026-12-31T17:27:43+09:00

依存: FORM-MEC
成果物: content/problems/shm/SHM-112.json, src/animations/shm-112.mjs, src/physics/shm-112.mjs, src/web/shm-112-player.mjs, tests/shm-112.test.mjs, tests/browser-problems/SHM-112.mjs, docs/audits/Q-SHM-112.md

東工大2008第4問（提示画像9–10頁）の壁固定ばね・二物体の完全非弾性衝突・有限の粗い区間を維持。質量比と摩擦条件を変更し、往復時間、最大変位と停止位置の区別、不連続・逆問題・数値計算を独立誘導で扱う。原文・図・数値・特徴的誘導を転用しない。

## 実装・検証

[問題別監査](../docs/audits/Q-SHM-112.md)。6問と全解答、設定図・停止位置グラフ、区分解析による運動アニメーション、固有単体・ブラウザ検査、発展解説を実装。CIはPR #733を参照。独立人間試解、実機手動目視、本番確認は未実施。
