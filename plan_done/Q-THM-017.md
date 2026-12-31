# Q-THM-017 — 二つのピストンをつないで液面の高さを測るおじさん

状態: 完了
担当: chatgpt-thm-017-20261230-235423
着手: 2026-12-30T23:58:36+09:00

依存: FORM-THM, FORM-MEC, REF-OSAKA-2007-2026
成果物: content/problems/thm/THM-017.json, docs/audits/Q-THM-017.md, 固有テスト・図・解説アニメーション

## 目的・独立性

阪大2007 IIIの連結二ピストン・液柱吸上げ機構を維持。断面積比と荷重を独立設定し、pB=max(P0−ρgh,0)、pA=P0+Mg/SA+(SB/SA)ρg min(h,H)、H=P0/(ρg)。圧力の傾き・折れ点から条件逆算、仕事と熱を比較。SA=.010 m²,SB=.005 m²,M=20 kg,P0=100 kPa,ρ=1000 kg/m³,g=10 m/s²,V0=.020 m³でH=10 m,pA=170 kPa,W=14.5 kJ,Q=41.5 kJ。THM003/002/011・MEC125と別。D3、数値・グラフ・定性。原文・図・数値・設問を独立制作、権利確認。

## 実装・検証

[一次調査](../docs/audits/REF-OSAKA-2007-2026.md) の確認範囲、機構の維持要素・変更点・予備検算・権利条件を参照。高校物理範囲の独立した設問・解説、設定図と操作図を制作する。境界・単位・極限・数値を検算し、固有テストとPC/モバイル表示を確認する。原典の文章・図・解答は転載せず、大学の条件・第三者権利を個別確認し、必要なら改題表示を行う。

PR: [PR #595](https://github.com/InSuns21/physics-nothingness/pull/595)（claim #593）。
検証: 固有物理テスト、ブラウザ固有テスト、Plan ledger・Site quality（初回headで成功、最終headはPRのCIで確認）。
詳細: [実装監査](../docs/audits/Q-THM-017.md)。
