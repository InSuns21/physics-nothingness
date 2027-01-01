# REV-EM266-SVG-LABEL-COLLISIONS — EM-266の図中ラベル重なり修正とSVG文字衝突のCI検出

状態: 完了（マージで確定）
担当: em266-svg-20270101-161352
着手: 2027-01-01T16:13:52+09:00
成果物: content/problems/em/EM-266.json, tests/browser-problems/EM-266.mjs, tests/svg-label-overlap.mjs, tests/merge-smoke.spec.mjs, docs/browser-problem-checks.md, docs/audits/REV-EM266-SVG-LABEL-COLLISIONS.md

設定図の文字衝突、引出線・寸法線と解答グラフの目盛を修正。実描画の境界による共通差分CIゲートと旧図の負例・修正図の正例を追加。手動目視、既存全図監査、公開サイト再確認は未実施。CI・マージはPR参照。
PR: claim #874 / 実装 #875
