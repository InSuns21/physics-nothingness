# Q-THM-019 — 風船にカップをくっつけて引くおばさん

状態: 作業中
担当: agent-20261231-114656-jikei
着手: 2026-12-31T12:13:09+09:00

依存: FORM-THM, FORM-MEC, REF-JPHO-2010-2015-FOLLOWUP（台帳を正とする）
成果物: content/problems/thm/THM-019.json, docs/audits/Q-THM-019.md, 固有テスト・設定図・操作図

## 設計
独立作問。2014年第1理論問4の風船・カップの密着機構を維持し、球冠形状と等温密閉気体から引離し限界を定量化。口半径a、平面容量W、球冠高さh、V(h)=W−πh(3a²+h²)/6、p=p0V(h0)/V(h)、Fmax=πa²(p0−p)。形状固定・漏れなし・投影面積・縁の非負反力。a=.020 m,W=πa²×.030 m,h0=.010 m,h=.005 m,p0=100 kPaでp≈89.6 kPa,F≈13.1 N。THM-003/011/017/018とは異なる。D3、数値・グラフ・定性。原文・図・数値・設問は独立。

## 独立試解・出典
[追加調査](../docs/audits/REF-JPHO-2010-2015-FOLLOWUP.md) を参照。原典の表現・図・数値は転用しない。原典と独立資料の利用条件を確認し、未確認部分を採用根拠にしない。

## 完了条件
AGENTS.md、DESIGN.md、docs/source-policy.md、prompts/problem-writing.md、prompts/solution-explanation.mdに従い、高校範囲・文字式優先・全小問検算・設定図・アニメーション・大学入門・コラム・固有テスト・PC/モバイル/印刷・CI成功・マージを確認。
