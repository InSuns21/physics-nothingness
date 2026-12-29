# Q-THM-002 — 二つの気体でばね付きピストンを動かすおじさん

状態: 作業中
担当: agent-q-thm-002-20261229-203959
着手: 2026-12-29T20:57:47+09:00
成果物: content/problems/thm/THM-002.json, src/physics/two-gas-piston.mjs, src/web/two-gas-piston-player.mjs, tests/two-gas-piston.test.mjs, docs/audits/Q-THM-002.md

## 設計
水平シリンダーをばね付き可動ピストンで二室に分ける。片側を準静的に加熱し、他側を熱浴で等温に保つ。左右の圧力・ばね力・状態方程式から変位と仕事・熱を求める。ストッパーに達すると定積過程に変わる。仕事の積分は高校数学で扱える設定にする。

## 参考資料・確認範囲
[望星塾 2018 センター・ばねと気体](https://bouseijuku.sakura.ne.jp/30center-buturi.pdf)（2026-12-29確認）。第三者解説の抽出テキストで物理論点を確認。原問題本文・図・利用条件は未照合。個別の装置設定・数値・誘導は独自設計とし、制作時に原典と独立資料を照合する。

## 重複監査
THM-001は非理想気体。本題は二室と拘束の切替。

## 完了条件
AGENTS.md・docs/source-policy.md・prompts/solution-explanation.mdに従い、高校範囲で完結するD3/D4独立大問、定量的最終小問、自作設定図・必要な解説図とアニメーション、科学技術の意義、全小問検算・高校生役試解・教員役監査・出典権利・表示・CIを記録しマージする。問題制作は未実施。
