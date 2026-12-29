# Q-MEC-010 教材・モデル監査（実装段階）

- claim: #111。対象: MEC-010（通常編、D3目標、25分目安）。
- 資料: 2026-12-29に2023共通テスト第2問の第三者掲載（https://ktrika.kakomonn.com/questions/88335）、高校物理 C16（https://blog.c16physics.com/2023/05/c16238.html）、受験の月（https://examist.jp/physics/mechanics/syutansokudo/）の終端速度と力のつり合い、OpenStax University Physics 6.4（https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed）、College Physics 12.6（https://openstax.org/books/college-physics/pages/12-6-motion-of-an-object-in-a-viscous-fluid）、National Academies（https://www.nationalacademies.org/read/1023/chapter/7）を照合。公式入試原典未照合。一般原理と出題の論点のみ参照。第三者の図・文章・数値・選択肢は使用せず。
- 独自性: 元問の空気中のカップを再現せず、完全水没・浮力・異なる液体の密度と抵抗係数の逆推定を独自に設定。登録済みMEC-002の加速水槽・浮体、MEC-001の台車、既存正式4問とは中心の物理が異なる。
- 高校生役（同一担当の自己試解）: (1) 重力・浮力・抵抗を下向き正で立式、(2) 終端で加速度0、F/vとF/v²を比較、(3) 質量を従属変数にして切片を解釈、(4) 静止時の抵抗0と加速後の変化、(5) 二元一次方程式で浮力項を消去する。必要な浮力・運動方程式は高校既習、抵抗モデルは問題で提示。微分方程式の解法は不要。人間の試解、別担当によるブラインド試解は未実施。
- 教員役（同一担当による別経路の検算）: 浮力0.100 N、重力差0.040/0.160/0.360 N、kは0.200/0.400/0.600 N s/m、b=1.00 N s²/m²。切片10.0 g、傾き100 g s²/m²。初期加速度2.857/7.826 m/s²。Bでは差分からb=2.00、切片15.0 g、密度1500 kg/m³、65.0 gで速度0.500 m/s、逆代入一致。中性浮力では静止。モデル選択の適用範囲を限定。
- アニメーション: m dv/dt = (m-rho V)g - b v² の静止解 v=vT tanh(a0 t/vT)、x=vT²/a0 log cosh(a0 t/vT)。初期条件、独立RK4、速度・位置・力・終端値、液面・底との中心位置の範囲を単体試験。問題図に力を先取りせず、解答に速度グラフと力の比較を表示。二乗モデルは選択した理想化であり粘性流体一般に外挿しない。
- 出題形式: 数値(1–5)、グラフ(3)、定性(3–4)。難度D3は逆推定・モデル選択を含む暫定判断（実測ではない）。
- 初回実装 head 06e3c9f の Site quality run 52500443365: Node 50件、ビルド・26ページのリンク、限定ブラウザ3件が成功。証跡 artifact 18135936979 のアニメーションを1280/768/390px・印刷で目視確認。印刷時の質量明記と設定図の縮尺整合・追加証跡を補強し、並行PR #114の変更を保持して最新mainを統合。最終headのCIと公開は別途確認。独立レビュー・人間の試解・入試公式原典照合は未実施。
