# FORM-MEC — 力学・単振動公式集

状態: 完了（マージで確定）
PR: #65（claim #64）
担当: chatgpt-link-labels-20261229T165448JST
着手: 2026-12-29T17:04:06+09:00

依存: BASE、FORM-MATH

## 成果物
content/formulas.json の MEC・SHM、独立公式ページ formulas-mec.html・formulas-shm.html（既存カテゴリ別ページと整合）、tests/mechanical-formulas.test.mjs、docs/audits/FORM-MEC.md。定義・単位・成立条件・根拠・数値例・誤用・関連リンク。公式範囲は prompts/formula-writing.md。

## 完了条件
AGENTS.md、DESIGN.md、関連promptの品質要件を満たす。検証とPR記録を残し、mainにマージされた時点で完了。

## 実装記録
力学23・単振動7項目を追加（既存4項目保持）。2分野ページ、全30例の数値検算、25図版、カード60件、監査記録を追加。CIと図版の実描画確認後にマージ可。独立した第三者レビューは未実施。
