# Q-MIX-105 — 二つの熱電対を逆向きにつないで電圧を測るおばさん

状態: 完了（マージで確定）
PR: claim #580 / 実装 #584
担当: agent-waseda1519-20261230-225544
着手: 2026-12-30T23:12:08+09:00

依存: FORM-THM, FORM-EM, REF-WASEDA-2015-2019
成果物: content/problems/mix/MIX-105.json, docs/audits/Q-MIX-105.md, src/physics/thermocouple-circuit.mjs, src/animations/thermocouple-circuit.mjs, src/web/thermocouple-circuit-player.mjs, tests/thermocouple-circuit.test.mjs, tests/browser-problems/MIX-105.mjs, 設定図・操作図

独立作問。一定温度差を保つ二つの熱電対を逆極性並列にして負荷抵抗を接続。与えた線形熱起電力E=SΔT・内部抵抗・キルヒホッフ則から端子電圧、負荷ゼロ点と内部循環電流を区別。S=40 μV/K,ΔT1=30 K,ΔT2=10 K,r1=2 Ω,r2=1 Ω,R=2 Ωで端子0.10 mV、負荷0.05 mA、内部発熱0.855 μW、負荷0.005 μW。ΔT2=15 Kで端子ゼロでも内部0.60 mA。2016 IIIの一般物理論点から独立設計（原典の古典電子モデルを再現しない）。D3、数値・グラフ・定性。

[調査・予備試解](../docs/audits/REF-WASEDA-2015-2019.md) を参照。AGENTS.md・DESIGN.md・docs/source-policy.mdに従い、原典の文章・図・数値・誘導を使わない。通常解答を高校範囲で独立試解し、設定図・解答図・アニメーション・技術コラム、数値とグラフの同期・操作の固有検査を整備。 CI・レビュー・マージで確定。

## 実施結果
- 逆接続熱電対の節点方程式・零点・電力収支・開放時比較を4小問として実装。
- 回路図、解答グラフ、温度差掃引と負荷切替のアニメーション、固有単体・ブラウザテスト、出典監査を追加。
- 検証詳細は `docs/audits/Q-MIX-105.md` および PR #584 のCIを参照。実機測定・第三者試解は未実施。
