# Q-WAV-005 — 二つの音源の間で受音器を移動するおばさん

状態: 完了（マージで確定）
担当: chatgpt-thm007-20261230-104150
着手: 2026-12-30T11:01:08+09:00
成果物: content/problems/wav/WAV-005.json、src/physics/dual-source-pressure.mjs、docs/audits/Q-WAV-005.md

依存: FORM-WAV（台帳を正とする）

問題ID: WAV-005 / 主分野: WAV
難度候補: D3（試解後に確定）

## 装置と小問案

- 一次元の理想的な音響通路の両端 A、B（間隔 L）から同振動数の波を進ませる。受音器 P の位置 x は A から測る。端では他方の波を反射しない理想条件、減衰無視、音源振幅を独立調整。圧力変動を同じ符号規約で与える。
- 位相差が初期位相差と経路差の和で決まることを図から導く。A と B が同位相のとき、強め合う点・弱め合う点を文字式で求める。端点は受音器の走査対象から除く。
- B の位相を π/2 遅らせたとき、極大・極小位置がどれだけずれるかを調べる。数値例 L=6.0 m、λ=2.0 m、同振幅 A。B−A の到達位相差は 2πx−6.5π。極大は x=0.25, 1.25, …, 5.25 m、極小は x=0.75, 1.75, …, 5.75 m。位相差ゼロの例に対し右へ0.25 mずれる。強弱位置の向きを符号から検算。
- B の振幅を2Aに変更する。極大3A、極小Aとなり完全な打ち消しはない。位相差π/2では合成振幅√5 A。一般振幅は三角関数の合成か与えた位相図の余弦定理で扱う。時間平均の強さを振幅二乗に比例すると仮定した場合のみ強さ比9を扱い、音圧とエネルギー流を混同しない（局所測定器の応答モデル）。
- 操作図は二つの進行波・合成圧力波・位置別振幅包絡と受音器を連動。WAV-002は異振動数のうなり、WAV-003は受動的境界反射であり、独立駆動の定常干渉・位相の逆問題とは区別する。

参考：[OpenStax 16.5 Interference of Waves](https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves)、[17.4](https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave)。独自設定、図・数値を作る。

## 完了条件

AGENTS.md・DESIGN.md・関連promptに従い、問題・設定図・全小問の詳細解答・検算・必要な発展解説・アニメーション・技術コラム・出典を整備。高校範囲を優先し、図と数式をPC・モバイル・印刷で確認。単体・差分スモーク・CI成功後にPRをマージし完了する。

## 完了記録

PR: #287（claim #285）

- 成果物: `content/problems/wav/WAV-005.json`、`src/physics/dual-source-pressure.mjs`、`src/web/dual-source-pressure-player.mjs`、`tests/dual-source-pressure.test.mjs`、`docs/audits/Q-WAV-005.md`。
- 全4小問の高校範囲自己試解、位相差の符号・極値位置・振幅二乗・正味流の独立検算、公式リンク、独自図と操作モデル。CIは #287 最新headで確認する。人間の独立試解・実測・教育効果検証は未実施。
