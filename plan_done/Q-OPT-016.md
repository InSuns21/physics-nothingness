# Q-OPT-016 — CDに光を当て続けるおじさん

状態: 完了（マージで確定）
担当: chatgpt-opt016-20261231T181120JST
着手: 2026-12-31T18:11:20+09:00
成果物パス: content/problems/opt/OPT-016.json、docs/audits/Q-OPT-016.md、固有図・検査

## 設計

旧東工大2006年第1問（ユーザー提示4頁）を着想元とする。CDの反射格子・透明基板、レーザーと穴付きスクリーン、白熱灯・凸レンズと軸上観察を保持。一般物理法則に基づき、二次回折光の測定から格子間隔を逆算、色環の半径・近軸誤差と観察範囲を独立設計する。原文・原図・原数値・穴埋め誘導は使用しない。独立資料として Colorado Boulder の CD as Reflection Grating と OpenStax の回折格子を確認する。

## 完了条件

全小問の高校範囲試解、独立検算、出典権利・重複、図・数式・表示・CI・マージ。大学入門は有限開口の位相和。アニメーションまたは静的代替の妥当性を監査する。

## 完了記録

PR: #741（claim #739）
- 成果物: `content/problems/opt/OPT-016.json`、`src/physics/cd-rings.mjs`、`src/animations/cd-rings.mjs`、`src/web/cd-rings-player.mjs`、`tests/cd-rings.test.mjs`、`tests/browser-problems/OPT-016.mjs`、`docs/audits/Q-OPT-016.md`。
- 高校範囲自己試解、数値検算、原典機構照合、独立資料本文確認、発展解説と操作検査を実装。CI成功をマージ条件とする。
- 別担当レビュー・人間目視・日次全E2E・本番確認は未実施。
