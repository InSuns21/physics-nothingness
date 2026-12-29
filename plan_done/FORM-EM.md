# FORM-EM — 電磁気公式集

状態: 完了（マージで確定）
担当: chatgpt-form-em-20261229T182700JST
着手: 2026-12-29T18:27:00+09:00

成果物パス: content/formulas.json (EM)、formulas-em.html、tests/electromagnetic-formulas.test.mjs、docs/audits/FORM-EM.md

依存: BASE、FORM-MATH

## 成果物
該当分野の独立公式ページ。定義・単位・成立条件・根拠・数値例・誤用・関連リンク。公式範囲は prompts/formula-writing.md。

## 完了条件
AGENTS.md、DESIGN.md、関連promptの品質要件を満たす。検証とPR記録を残し、mainにマージされた時点で完了。

## 実装・検証
PR: #103（claim #98）
電磁気公式31項目、カード62枚、独自SVG27図、独立ページ。数値と符号、共振等の検算テストを追加。監査: docs/audits/FORM-EM.md。最終CIはPR #103を参照。日次全E2E・人間による独立目視評価は未実施。
