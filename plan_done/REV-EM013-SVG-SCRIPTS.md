# REV-EM013-SVG-SCRIPTS — EM-013のSVG添字組版修正と図版規約の明確化

状態: 完了（マージで確定）
PR: #654（claim #651、登録 #650）
担当: chatgpt-em013-svg-20261231
着手: 2026-12-31T04:11:59.698Z
成果物パス: content/problems/em/EM-013.json、src/physics/kibble-feedback.mjs、AGENTS.md、DESIGN.md、tests/browser-problems/EM-013.mjs、docs/audits/REV-EM013-SVG-SCRIPTS.md

ユーザー指摘（2026-12-31）: SVGでも上下付きの組版を行い、数式はTimes New Romanを優先する。EM-013図4のASCII添字、図3の添字と他の物理量表記を修正する。変数は斜体、数字・単位・演算子・説明的添字は立体。フォールバックを指定し、和文は既存の書体を維持する。AGENTS.mdとDESIGN.mdに方針を明記し、新規・改訂図版に適用。既存全図の一括改変は対象外。固有ブラウザ検査で基線・フォント・文字の収まりを確認し、CI・マージする。

## 実装
EM-013の図4・図3の添字、設定図・自由物体図・アニメーションの数式書体、AGENTS/DESIGNを修正。固有ブラウザ検査を追加。[監査記録](../docs/audits/REV-EM013-SVG-SCRIPTS.md)。CI成功とmainマージを条件に完了。人間の目視と既存全問題の一括改訂は未実施。
