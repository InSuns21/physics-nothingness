# FORM-ATM 原子物理公式集監査

Claim #48、実装PR #49。11公式・22カード・6図。独立ページと共通公式集から同じ正本を参照。BRAGG、COMPTONは入試誘導。X線と核反応は紙上の関係・収支のみ。装置製作、実験操作の手順は記述しない。

## 参考確認（2026-12-29）
OpenStax College Physics 2e の公開検索結果・記載式を確認。一般的な物理法則のみ参照し、文章と図版は独自作成。
- https://openstax.org/books/college-physics-2e/pages/29-section-summary
- https://openstax.org/books/college-physics-2e/pages/29-2-the-photoelectric-effect
- https://openstax.org/books/college-physics-2e/pages/29-4-photon-momentum
- https://openstax.org/books/college-physics-2e/pages/29-6-the-wave-nature-of-matter
- https://openstax.org/books/college-physics-2e/pages/30-3-bohrs-theory-of-the-hydrogen-atom
- https://openstax.org/books/college-physics-2e/pages/30-4-x-rays-atomic-origins-and-applications
- https://openstax.org/books/college-physics-2e/pages/31-section-summary
- https://openstax.org/books/college-physics-2e/pages/31-4-nuclear-decay-and-conservation-laws
- https://openstax.org/books/university-physics-volume-3/pages/6-3-the-compton-effect

## 検証
数値検算、範囲・カード・図版数、全公式の数式・記号表、カード順序と末尾、PC/タブレット/390px、印刷のE2Eを追加。図は実描画のartifactを確認後にマージ。CI結果・修正点はPRに記録。独立レビュー・実受験生評価は未実施。

初回 head 6ea9eec: Site quality 52462250017 の単体試験で 1.105e-27 と3桁丸め1.11e-27 の相対差0.45%が許容0.3%を超過。他の数値を独立計算し、該当例のみ許容0.5%に設定。半減期図の軸ラベル位置とブラッグ図の色・説明を修正。

- ブラッグ反射の標準式と面から測る角度を https://openstax.org/books/university-physics-volume-3/pages/4-6-x-ray-diffraction の検索結果で照合。座標から面間隔60、角29.98°、経路差各29.98、垂線の投影誤差0.016 SVG単位以下を独立検算。準位間隔・半減期の4観測点も確認。
- 77d45da: Plan ledger 52462481105 / Site quality 52462481159 success。artifact 18119039723 の6図×2画面と印刷3画面を目視し、準位図の負号と縦軸の近接、特性X線のピーク根元の曲線からのずれを最終修正。ベジェ曲線を独立計算して根元を合わせる。最終CIと画像確認はPRに記録。
