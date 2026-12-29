# FORM-THM — 熱公式集

状態: 完了（マージで確定）
担当: chatgpt-20261229-144148
着手: 2026-12-29T14:41:48+09:00

依存: BASE、FORM-MATH

## 成果物
content/formulas.json の THM-*（熱の公式ページ）、tests/thermal-formulas.test.mjs、docs/audits/FORM-THM.md。定義・単位・成立条件・根拠・数値例・誤用・関連リンク。公式範囲は prompts/formula-writing.md。

## 完了条件
AGENTS.md、DESIGN.md、関連promptの品質要件を満たす。検証とPR記録を残し、mainにマージされた時点で完了。

## 実装・検証
PR: #47（claim #46）
熱力学公式16項目・32カード・12図、独立ページ formulas-thm.html。数値・積分による検算、スキーマ、MathJax、カード、レスポンシブ、図版および印刷の回帰試験。旧head 318016e の単体・静的検査成功、E2E最終カード境界の失敗を修正し、f8f4c4d の Site quality・Plan ledger 成功（52459906770 / 52459906792）。図版修正後の最新head CI、実描画と必要承認の確認をマージ条件とする。監査: docs/audits/FORM-THM.md。独立した第三者評価は未実施。
