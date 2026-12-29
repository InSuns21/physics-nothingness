# REF-ENG — 山口大学機械工学公開資料の虚無装置発掘

状態: 完了（マージで確定）
PR: #70（claim #68）
担当: chatgpt-ref-eng-20261229-172129
着手: 2026-12-29T17:21:29+09:00

依存: なし（台帳を正とする）

## 調査対象（確認範囲は監査記録参照）
- https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D01/DyIappendix.html
- https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D02/DyIIappendix.html
- https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MBD/MBDappendix.html
- https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MEE/MEEappendix.html
- https://ds.cc.yamaguchi-u.ac.jp/~tsaito/FEM/FEMappendix.html

## 成果物・完了条件
資料ごとの閲覧可否、著者・題名・章節・URL・確認日・利用条件、着想、モデル、既存EX-01〜04および通常編Q-*との重複、必要講、独自作問案を台帳化する。個別装置は原典確認後に確定し、図・文章・数値・特徴的な誘導を転載しない。別資料も照合する。未確認項目は明示する。追加候補は plan/candidates.md を経て台帳に登録し、EX-ENG の依存に追加する。

## 全国大学調査との連携
REF-ENG-NATIONAL と資料・装置・数学前提の調査台帳を共有する。山口大学を全国調査で再集計しない。確認済み資料は相互参照し、別の大学で同じ物理モデルを発見した場合も候補を統合する。

## 成果物パス
docs/audits/REF-ENG.md, plan/candidates.md（追加候補がある場合）, plan/tasks.json（正式登録時）

## 完成記録
- [調査台帳・独立資料・数学前提・重複・独立作問案](../docs/audits/REF-ENG.md) を作成。指定5系列の入口と12本文ページを部分確認。既存9題との対応を監査し、追加1題 EX-ENG-10 を登録、親計画の依存に追加。
- 文字化け、本文未取得章、著者・版・権利未確認の範囲を明記。第三者の図・本文・数値・特徴的誘導を転載しない。資料調査の完了であり、教材実装・独立レビュー・人間試解・表示確認は未実施。
- 必須CIの結果はPR #70の最新headで確認し、成功後にマージする。
