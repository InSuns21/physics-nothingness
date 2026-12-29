# Q-OPT-011 — スリットを一つずつ塞いで明るさを比べるおじさん

状態: 作業中
担当: chatgpt-opt011-20261229T223750JST
着手: 2026-12-29T13:38:02.323+00:00
成果物パス: content/problems/opt/OPT-011.json, docs/audits/Q-OPT-011.md, 物理モデル・プレイヤー・検証

依存: FORM-WAV（台帳を正とする）

## 設計
同位相・同振幅の少数スリットの振幅を三角関数の加法定理で合成し、塞ぐ場所による極大・極小と強度を比較する。強度と振幅の二乗関係を与え、格子の主極大位置だけを問うOPT-010とは区別。

難度はD3/D4候補。対象公式: WAV-SUPER-01, WAV-PHASE-01, OPT-YOUNG-01, OPT-GRATING-01。高校範囲で全小問を試解し、必要な初見関係式は問題内で与える。数値計算を含め、必要な図・アニメーション・技術コラム・出典・権利記録を独自に作る。

## 成果物
- content/problems/opt/OPT-011.json
- docs/audits/Q-OPT-011.md
- 必要な公式参照・検証テスト

## 完了条件
AGENTS.md、DESIGN.md、prompts/problem-writing.md、plan/README.mdに従う。外部参考資料を執筆時に直接確認し、既存題・原典と重複しない独自設定を作る。高校範囲試解、独立検算、図・数式・ブラウザ表示・CI、claimと実装PRを記録してマージする。
