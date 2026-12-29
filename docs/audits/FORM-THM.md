# FORM-THM 熱力学公式集 — 制作監査

担当: chatgpt-20261229-144148 / claim PR #46。

## 内容・範囲

独立ページ formulas-thm.html と全公式集に同じデータを掲載。16項目・32カード。温度、比熱、潜熱、熱量保存、状態方程式、分子運動論、単原子分子の内部エネルギー、仕事、第一法則、モル比熱、定積・定圧・等温・準静的断熱、熱サイクル、効率を網羅。積分仕事、ポアソンの関係は入試誘導とし、高校の通常問題で大学範囲を前提にしない。仕事は気体が外部へする向きを正とし、熱機関の放熱量は正の大きさとする。

## 出典・独自性

2026-12-29、OpenStax College Physics 2e の [Ideal Gas Law](https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law)、[Kinetic Theory](https://openstax.org/books/college-physics-2e/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature)、[First Law](https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics)、[Some Simple Processes](https://openstax.org/books/college-physics-2e/pages/15-2-the-first-law-of-thermodynamics)、University Physics Vol. 2 の [Adiabatic Processes](https://openstax.org/books/university-physics-volume-2/pages/3-6-adiabatic-processes-for-an-ideal-gas) の公開検索結果の標準物理法則を照合。文章・図・数値例は独自に作成し、原文・図版を転載しない。個別過去問の問題文・誘導は参照しない。独立第三者レビューは未実施。

## 物理・図版確認

- 数値例はテストで個別照合。p–V 図は kPa・L の座標を共通変換し、仕事の面積は J。等温 400/V、断熱 320/V^(5/3) は各65点から描画し、端点と仕事を解析式・数値積分で照合する。ピストン境界と容器の上下を接続し、壁衝突図の分子は右壁に接し、分子中心の往復軌跡を同じ接触位置に接続。ピストンの寸法補助線は下側の境界から引く。潜熱図は概念図と図注で明示し、横軸の数値目盛を設けない。断熱の式は積の微分で確認する。カード最終枚は「次へ」が無効になる仕様に合わせて回帰試験を修正した。
- 温度換算、熱量保存、理想気体、内部エネルギー、モル比熱の図省略理由は各データに記録。
- 実描画の検査は熱公式ページのPC・768px・390px、数式、カード全件、SVG文字境界、印刷に対するPlaywrightを追加。既存全体検査も維持。

## 実行した検査・自己レビュー

- 318016e: Site quality run 52459687786 で schema、全単体試験、build 成功。E2E 21件成功・1件失敗（最終カードの無効な「次へ」をクリック）。修正 f8f4c4d の Site quality run 52459906770 と Plan ledger run 52459906792 は成功。
- 初回runの artifact 18118682999 を取得し、PC/390pxで全12図を目視。p–V曲線・面積・方向・図注と端点を確認した。課題: 壁衝突の中心経路・寸法線の基準を明確化、加熱曲線の液体ラベルの重なりと断熱・等温ラベルの近接を修正。修正後に図版の接続・寸法のDOM数値回帰も追加。
- 修正後の最新headのCIとPC・390px・印刷スクリーンショットの目視はPR #47で確認し、結果をPRに記録する。公開表示は別途確認。第三者レビュー・実際の高校生による評価は未実施。
