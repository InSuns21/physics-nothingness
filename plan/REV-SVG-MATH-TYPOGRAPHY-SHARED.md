# REV-SVG-MATH-TYPOGRAPHY-SHARED — 共通・複数分野のSVG数学ラベル描画監査

状態: 未着手

親計画: REV-SVG-MATH-TYPOGRAPHY。成果物: docs/audits/REV-SVG-MATH-TYPOGRAPHY-SHARED.md。

分割PRで導入した共通 opt-in CSS と診断を基盤とし、src/render.mjs の旧互換描画（shm-gates、thermal-compression 等）、共通プレイヤー・物理描画、複数グループの同一kind、Canvas等を棚卸しする。各描画元と利用問題IDを対応付ける。専用kindは各分野子計画に委ねる。共通CSSの追加変更はここで集約し、既存の物理計算・操作を保つ。対象問題すべてにPC・768px・390px・印刷および必要な動的境界の検査を実施。分野側の回帰結果と突き合わせる。未確認事項があれば完了としない。
