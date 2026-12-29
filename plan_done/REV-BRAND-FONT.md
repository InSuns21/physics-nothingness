# REV-BRAND-FONT サイト名の「きょむ」に脱力系書体を適用

状態: 完了（マージで確定）
PR: #212（claim #210）
担当: chatgpt-brand-font-20261229-2253
着手: 2026-12-29T22:53:43+09:00

## 成果物
- src/render.mjs, src/web/styles.css, DESIGN.md, tests/render.test.mjs

## 完了条件
- 全ページの共通ヘッダーとトップ見出しの「きょむ」のみを手書き風の書体に変更する。
- 既存の字面・ナビ・本文・数式を維持し、フォントの利用条件を記録する。
- フォールバック、PC・モバイル・印刷、静的検査、CIを確認する。

## 実装と検証
- src/render.mjs 共通サイト名の3文字をspanで分離。本文・ページtitle・リンク文字列は維持。
- src/web/styles.css に三文字のみの埋め込みWOFF2（1,356 bytes、Yomogi由来、OFL 1.1）。src/web/kyomu-title-OFL.txt に出典・ライセンス・変更点を記載。外部通信なし。
- DESIGN.md に適用範囲を明記。tests/render.test.mjs と tests/merge-smoke.spec.mjs に回帰検査追加。
- ローカルでWOFF2を復号しcmap・UPMを確認。Chromiumで再現用見出しのFontFaceロード成功・目視確認（実サイトの全ページ目視ではない）。PR CIの最終head成功をマージ条件とする。公開はmainのPagesデプロイ後に別途確認する。
