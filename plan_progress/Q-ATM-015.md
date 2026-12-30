# Q-ATM-015 — 重さの違う粒子をはじき飛ばして速さを比べるおじさん

状態: 作業中
担当: chatgpt-20261230-125759-atm015
着手: 2026-12-30T12:57:59+09:00

依存: FORM-ATM、FORM-MEC（台帳を正とする）
成果物: content/problems/atm/ATM-015.json、docs/audits/Q-ATM-015.md、必要な解析・表示・テスト

## 設計
紙上の模擬測定で、未知の中性粒子が静止した異なる質量の標的粒子に正面弾性衝突する場合を扱う。最大反跳速さの比から未知の質量・速さを推定し、第三の標的で独立に検算する。光子仮説との比較は必要な関係式を与えて誘導するか大学入門へ分離し、電荷0と質量の推定を区別。中性子発見の科学史に接続するが放射線源の作製・取扱い・照射条件は扱わない。

## 重複・出典
ATM-009は光子のコンプトン散乱、ATM-011は静止親核の二体崩壊。本題は入射する未知質量を複数標的の弾性反跳から逆推定する点で異なる。MECの一般弾性衝突問題との差は反跳の観測と粒子の同定に置く。APS「May 1932: Chadwick reports the discovery of the neutron」（https://www.aps.org/apsnews/2007/05/may-1932-chadwick-discovery-neutron）とAIPのRutherford史（https://history.aip.org/exhibits/rutherford/sections/atop-physics-wave.html）の検索結果を2026-12-30確認。固有の史実値・原図・原文を転載しない。個別作問時に本文と利用条件を確認。

## 事前検算
未知質量m、入射速さu、標的質量Mについて正面弾性衝突の反跳速さは2mu/(m+M)。標的質量M₁=m₀、M₂=4m₀で反跳速さ比5/2なら、(m+4m₀)/(m+m₀)=5/2からm=m₀。速さ3.0×10⁶ m/sと1.2×10⁶ m/sならu=3.0×10⁶ m/s、第三の標的M₃=9m₀では6.0×10⁵ m/sと予測。u/c≈0.01なので非相対論近似の妥当性を確認できる。数値は教材用の案で確定前に再検算する。

## 完了条件
AGENTS.md、DESIGN.md、docs/source-policy.md、prompts/solution-explanation.mdに従う。全小問の高校範囲試解・独立検算・図とアニメーション・詳細解説・出典・CI・PR・マージを行う。難度の水増しはしない。
