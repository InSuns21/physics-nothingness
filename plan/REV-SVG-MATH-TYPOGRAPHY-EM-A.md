# REV-SVG-MATH-TYPOGRAPHY-EM-A — 電磁気前半のSVG数式組版監査・改訂

状態: 未着手

親計画: REV-SVG-MATH-TYPOGRAPHY（完了条件・規約を継承）。基準commit: 3915a70fe2e2d0ef89e5bcf25b9776478b46021b。対象 22 件（正本配置で分類し、再分類済みATM-015は力学側）。成果物: docs/audits/REV-SVG-MATH-TYPOGRAPHY-EM-A.md。

- content/problems/em/EM-001.json
- content/problems/em/EM-002.json
- content/problems/em/EM-003.json
- content/problems/em/EM-004.json
- content/problems/em/EM-005.json
- content/problems/em/EM-006.json
- content/problems/em/EM-007.json
- content/problems/em/EM-008.json
- content/problems/em/EM-009.json
- content/problems/em/EM-010.json
- content/problems/em/EM-011.json
- content/problems/em/EM-012.json
- content/problems/em/EM-013.json
- content/problems/em/EM-014.json
- content/problems/em/EM-015.json
- content/problems/em/EM-016.json
- content/problems/em/EM-017.json
- content/problems/em/EM-018.json
- content/problems/em/EM-019.json
- content/problems/em/EM-020.json
- content/problems/em/EM-021.json
- content/problems/em/EM-022.json

- 最新main・claim・関連PRを確認し、個別改訂中の問題は合流後に再確認。対象IDごとに設定図、小問、解答、発展、アニメーションの静止・動的状態、印刷代替、描画元を棚卸しする。実テキストを読み、単位・変数・説明添字の意味を区別する。
- 共通CSSの opt-in クラスを使う（docs/svg-math-typography.md）。ASCII/Unicode添字の単純置換はしない。ラベル・座標を必要に応じて調整するが物理モデル・数値・問題構成は維持。
- 固有のkind・物理描画・プレイヤー・ブラウザ検査は対象のものだけ編集。複数グループが共有するkind、src/render.mjs、共通CSS、共通ブラウザ/プレイヤーは REV-SVG-MATH-TYPOGRAPHY-SHARED に委ね、重複編集しない。共有変更の影響は当該グループの最終回帰でも確認する。
- scripts/audit-svg-math.mjs は候補抽出用で合否判定ではない。正本とビルド後HTML、操作時DOM/Canvasを照合。各IDの図数、元から適合/修正済み/該当なし/未確認、未解決事項、検証証拠を監査記録に残す。
- PC・768px・390px・印刷、動的状態・添字基線・文字重なりを対象別に実ブラウザ検査。通常CIの代表スモークだけで全対象を確認済みとしない。必要なら子計画をさらに分割。未確認・未修正を残して完了にしない。
