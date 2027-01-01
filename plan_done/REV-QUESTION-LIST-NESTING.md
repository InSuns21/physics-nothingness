# REV-QUESTION-LIST-NESTING — 小問内の箇条書きと数式・読点の共通表示修正

状態: 完了（マージで確定）
担当: nested-list-20270101-153609
着手: 2027-01-01T15:36:09+09:00
PR: #866（claim #865）
成果物: src/web/styles.css, tests/browser-problems/EM-265.mjs, docs/audits/REV-QUESTION-LIST-NESTING.md

共通CSSの子孫セレクタを直下の小問要素に限定。問題内容は変更しない。PC・モバイル・印刷での回帰検査と監査記録を追加。CI実績はPR参照。全問題の手動目視は未実施。
