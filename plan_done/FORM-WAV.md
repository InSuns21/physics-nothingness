# FORM-WAV — 波動・光学公式集

状態: 完了（PR #95 マージ時）
担当: chatgpt-form-wav-20261229T180425JST
着手: 2026-12-29T18:04:25+09:00

成果物パス: content/formulas.json (WAV・OPT)、分野別公式ページ、tests/wave-formulas.test.mjs、docs/audits/FORM-WAV.md

依存: BASE、FORM-MATH

## 成果物
該当分野の独立公式ページ。定義・単位・成立条件・根拠・数値例・誤用・関連リンク。公式範囲は prompts/formula-writing.md。

## 完了条件
AGENTS.md、DESIGN.md、関連promptの品質要件を満たす。検証とPR記録を残し、mainにマージされた時点で完了。

## 実施結果
- Claim #86、実装 PR #95。
- 波動13・光学13、カード52枚、独自SVG25図、独立ページ2件。
- tests/wave-formulas.test.mjs に例題数値・境界条件・ページ構造の検算を追加。
- docs/audits/FORM-WAV.md に出典・検算・未実施の独立目視確認を記録。最終CIの結果はPR #95を参照。
