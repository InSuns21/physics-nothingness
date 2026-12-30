# Q-WAV-004 — 管の中の粉を等間隔に集めるおじさん

状態: 完了（マージで確定）
担当: chatgpt-thm007-20261230-104150
着手: 2026-12-30T10:52:19+09:00
成果物: content/problems/wav/WAV-004.json、src/physics/kundt-tube.mjs、docs/audits/Q-WAV-004.md

依存: FORM-WAV（台帳を正とする）

問題ID: WAV-004 / 主分野: WAV
難度候補: D3（試解後に確定）

## 装置と小問案

- 長さを調整できる水平の透明管に気体を封入し、両端を変位の節とする理想的な定常波モデル。管内の弱い音源は固有振動条件を変えない近似。微小な粉が変位の節に集まると仮定する紙上のモデルとし、現実の粉の動きまで保証しない。
- 同じ振動数 f で気体を交換し、隣接する粉の間隔 d から波長 2d、音速 2fd を文字式で導く。両端の境界と節の個数を区別し、何次の固有振動かを求める。
- 変位が同じ場所でも密度変化は隣り合う粒子の距離の変化で決まることを図示し、変位の腹が圧力・密度変化の節、変位の節が圧力・密度変化の腹になることを説明する。高校範囲の三角比・有限差分の図で扱い、偏微分は大学入門の任意補足。
- 数値は最後に提示：f=1000 Hz、気体Aの節間隔0.170 m・管長1.020 m、気体Bの節間隔0.130 m・管長1.040 m。c_A=340 m/s、c_B=260 m/s、次数6と8。節間隔の半分で変位と圧力の腹・節が入れ替わることを確認。Aの3/4波長は0.255 m（変位腹、圧力節）。温度・圧力の仮定と音速の逆推定の限界を明記。
- 操作図は粒子位置と変位グラフ、圧力変化グラフの時間位相を連動。縦波を横波の実際の軌跡と誤認しない描画。コラムでクント管と音速測定を明かす。WAV-001の開管ドップラー、WAV-002の反射周波数とは別の問い。

参考：[OpenStax 17.1](https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves)、[17.4](https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave)、[Georgia State University HyperPhysics](https://hyperphysics.phy-astr.gsu.edu/hbase/Waves/standw.html)。本文・図の転載はしない。制作時に実験の理想化と出典の本文を再照合する。

## 完了条件

AGENTS.md・DESIGN.md・関連promptに従い、問題・設定図・全小問の詳細解答・検算・必要な発展解説・アニメーション・技術コラム・出典を整備。高校範囲を優先し、図と数式をPC・モバイル・印刷で確認。単体・差分スモーク・CI成功後にPRをマージし完了する。

## 完了記録

PR: #282（claim #280）

- 成果物: `content/problems/wav/WAV-004.json`、`src/physics/kundt-tube.mjs`、`src/web/kundt-tube-player.mjs`、`tests/kundt-tube.test.mjs`、`docs/audits/Q-WAV-004.md`。
- 文字式・有限差分の自己試解、節腹と数値の独立検算、公式相互リンク、独自図・再生モデルを整備。CIは #282 の最新headで確認する。人間の独立試解・実測・教育効果測定は未実施。
