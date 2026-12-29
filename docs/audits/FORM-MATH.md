# FORM-MATH 作業監査

数学公式14項目・28カード、独立ページ、既存問題への相互リンク2項目。数値例の独立計算をNodeテストとして追加。

参照した資料（一般的な数学事実の照合。本文・例は独自作成）:
- OpenStax Calculus 1, Ch.3, 5.3: https://openstax.org/books/calculus-volume-1/pages/3-key-concepts / https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus
- OpenStax Calculus 2, Ch.4, 6.4: https://openstax.org/books/calculus-volume-2/pages/4-key-concepts / https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series
- OpenStax Calculus 3, Ch.2, 4.4: https://openstax.org/books/calculus-volume-3/pages/2-key-concepts / https://openstax.org/books/calculus-volume-3/pages/4-4-tangent-planes-and-linear-approximations
- Wisconsin Math 519: https://people.math.wisc.edu/~angenent/519.2016s/notes/non-dimensionalization.html

高校範囲外は発展に区分。誤差伝播は無相関入力・一次近似の場合に限定し、上限評価と区別。該当する制作済み問題のない公式は架空のリンクを作らず、後続問題の制作に合わせて追加する。独立した人間による査読は未実施。CI結果はPRを参照。

初回CIでテイラー数値例の精密な期待値に誤記を検出。真値との差は0.0001709180756477であり、本文の丸め値0.00017は正しい。期待値を訂正して再検証。
