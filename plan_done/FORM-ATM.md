# FORM-ATM — 原子公式集

状態: 完了（マージで確定）
担当: chatgpt-20261229-144148
着手: 2026-12-29T15:04:24+09:00

依存: BASE、FORM-MATH

## 成果物
content/formulas.json の ATM-*、原子物理独立公式ページ、数値検算・表示回帰、docs/audits/FORM-ATM.md。定義・単位・成立条件・根拠・数値例・誤用・関連リンク。公式範囲は prompts/formula-writing.md。

## 完了条件
AGENTS.md、DESIGN.md、関連promptの品質要件を満たす。検証とPR記録を残し、mainにマージされた時点で完了。

## 実装・検証
PR: #49（claim #48）
11公式・22カード・6図、原子物理独立公式ページ。数値・範囲・表示回帰と自己レビューを実施し、CIと図版の実描画確認をマージ条件とする。監査: docs/audits/FORM-ATM.md。独立した第三者評価は未実施。
