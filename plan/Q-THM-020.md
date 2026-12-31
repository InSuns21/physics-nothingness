# Q-THM-020 — 二つのピストンの片方だけを固定して気体を温めるおばさん

状態: 未着手
依存: FORM-THM, FORM-MEC, REF-OSAKA-ORIGINAL-GAPS（台帳を正とする）
成果物: content/problems/thm/THM-020.json, docs/audits/Q-THM-020.md, 固有テスト・設定図・操作図

## 設計
阪大2022 III Aの三室・二つの固定可能な可動ピストン・両端加熱を維持し、独立設定で左右対称加熱後に片方だけを固定して残りの二室を加熱する。全体の仕事相殺、中央室の断熱圧縮、固定力と二室だけのエネルギー収支を問う。初期各V0,p0、状態1共通p1、中央bV0、外側各(3−b)V0/2。Q1=(9/2)(p1−p0)V0。左固定後、右側二室p2、VB2=bV0(p1/p2)^(3/5)、QC2=(3/2)(p2−p1)(VB1+VC1)、固定力S(p2−p1)。p1=100 kPa,p2=200 kPa,VB1=.6 L,VC1=1.2 L,S=.002 m²でVB2≈.396 L,QC2=270 J,固定力200 N。D3、数値・定性・グラフ。原文・図・数値・設問は独立。

## 独立試解・出典
[追加調査](../docs/audits/REF-OSAKA-ORIGINAL-GAPS.md) の予備試解と権利記録を参照。準静的・摩擦なし・漏れなし・断熱壁と単原子理想気体を明記。断熱関係は適用条件とともに与える。A室固定後は右側の二室のみ圧力が等しく、全三室等圧としない。加熱量とピストンの仕事を区別する。

## 完了条件
AGENTS.md、DESIGN.md、docs/source-policy.md、prompts/problem-writing.md、prompts/solution-explanation.md に従い、高校範囲・文字式優先・全小問の独立検算・設定図・必要なアニメーション・大学入門・コラム・固有テスト・PC/モバイル/印刷・CI成功・マージを確認。
