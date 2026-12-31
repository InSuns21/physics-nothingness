# REV-SVG-MATH-TYPOGRAPHY — 分割実装・基準台帳

2026-12-31 JST。claim #664。基準commit 3915a70fe2e2d0ef89e5bcf25b9776478b46021b。正本 165 件のパスを確認し、重複・漏れのない子計画に割り当てた（正式状態は各子計画で確認）。番外編正本 0 件。基準後追加分は親の最終照合対象。

- REV-SVG-MATH-TYPOGRAPHY-ATM: 15 件
- REV-SVG-MATH-TYPOGRAPHY-EM-A: 22 件
- REV-SVG-MATH-TYPOGRAPHY-EM-B: 21 件
- REV-SVG-MATH-TYPOGRAPHY-MEC-A: 14 件
- REV-SVG-MATH-TYPOGRAPHY-MEC-B: 13 件
- REV-SVG-MATH-TYPOGRAPHY-MEC-C: 13 件
- REV-SVG-MATH-TYPOGRAPHY-MIX: 8 件
- REV-SVG-MATH-TYPOGRAPHY-OPT: 15 件
- REV-SVG-MATH-TYPOGRAPHY-SHM: 12 件
- REV-SVG-MATH-TYPOGRAPHY-THM: 18 件
- REV-SVG-MATH-TYPOGRAPHY-WAV: 14 件
- REV-SVG-MATH-TYPOGRAPHY-SHARED: 共通描画・共有kind

実装: opt-in CSS、使い方、候補抽出スクリプトと単体検査、EM-013の設定図・問4・解答図の既存数学書体を共通クラスへ移行。解答3の未組版 mg も修正。解答図の0を立体クラスへ移行。物理・数値・図形座標を変更しない。既存のEM-013固有ブラウザ検査へCSSの適用確認を追加。従来の添字数、サイズ・実基線の確認は保持。

図数・候補の抽出は正本/生成HTML向けの診断であり、全件の実描画・動的ラベルの判定ではない。各子計画で個別に監査・実装・検証を記録し、全完了まで親を完了扱いしない。ローカル完全checkoutはネットワーク制約のため未実施。CI結果は実装PRで確認する。
