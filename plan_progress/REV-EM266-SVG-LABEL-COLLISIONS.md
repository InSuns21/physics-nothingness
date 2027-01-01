# REV-EM266-SVG-LABEL-COLLISIONS — EM-266の図中ラベル重なり修正とSVG文字衝突のCI検出

状態: 作業中
担当: em266-svg-20270101-161352
着手: 2027-01-01T16:13:52+09:00
成果物: content/problems/em/EM-266.json, tests/browser-problems/EM-266.mjs, tests/svg-label-overlap.mjs, tests/merge-smoke.spec.mjs, docs/audits/REV-EM266-SVG-LABEL-COLLISIONS.md

ユーザーの画像で確認した重なりを修正し、実描画による再現・回帰検査を導入する。既存の図版監査と競合させない。
