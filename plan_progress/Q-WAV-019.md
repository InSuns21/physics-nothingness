# Q-WAV-019 — 空に音波と電波を送り返事を待つおじさん

状態: 作業中
担当: chatgpt-wav019-rass-20270101
着手: 2027-01-01T15:58:23+09:00

成果物パス: content/problems/wav/WAV-019.json, docs/audits/Q-WAV-019.md, 固有検査

## 設計
提示画像の京都大学2002年物理第3問に着想。実在RASSの音響密度格子・鉛直レーダー・往復ドップラーとブラッグ反射を保持。独立資料 https://www.rish.kyoto-u.ac.jp/labs/tsuda_lab/lab/research/rass.html を参照し、固定電波周波数で音波を走査する二高度の風補正・時間窓と温度差を設計。京都大学の利用条件 https://www.kyoto-u.ac.jp/ja/admissions/undergrad/past-eq/copyright-policy を確認。原文・原図・特徴的な誘導・原題数値は利用しない。

## 重複
台帳でWAV-002（固体反射板）、WAV-013（音波の往復風速測定）、MIX-103（共鳴管温度計）、ATM-008（静止結晶格子）を確認。移動する大気密度格子による非接触鉛直温度観測は独自。

## 完了条件
全小問の高校範囲試解・近似・単位・符号・数値検算、自作図、発展、技術コラム、権利監査、必要な表示検査、必須CI成功・マージ。
