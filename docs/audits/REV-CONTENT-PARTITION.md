# REV-CONTENT-PARTITION — 実装・検証記録

PR: #140（claim #138）

## 移行
- `content/formulas/{mec,shm,thm,wav,opt,em,atm,math}.json` を分野ごとの配列、通常問題を `content/problems/<category>/<ID>.json` の単一オブジェクトとした。番外編の配置もローダー・テスト・規約に定義した（今回の旧正本には番外編の正式データなし）。
- `src/content.mjs` をビルド・静的検査・テスト・差分CIで共用。旧集約JSONは削除し、再導入・二重正本、重複ID、分類・ファイル名・track不一致、空／不正JSONを拒否する。
- 公式の分野内配列順を保持。分野横断の順序は規約に従い数学を末尾へ移動。問題の集約順序はID順。公開ID、URL、カード保存キーは変更しない。
- 作業開始後のmain 7acbef8c1312c2bdb5877d873584634d3020737e までを取り込み、問題文の並行改訂6件（SHM-003, MEC-010, MEC-001, MEC-009, MEC-006, EM-003）をID単位で移植した。AGENTS/DESIGN等の並行改訂も保持。
- REV-FORMULA-HIGH-SCHOOLとREV-E2E-SCOPEの担当・状態は変更していない。旧ブランチの集約JSON差分のID単位移植を規約と両計画へ明記した。

## 同値検証
最新の旧正本（7acbef8c1）と移行ブランチ（87ba86c9）をGitHubから取得して、全公式の分野別配列と全問題オブジェクトをJSONの値として比較。相違0件。

| 分野 | 公式数 |
| --- | ---: |
| MEC | 24 |
| SHM | 10 |
| THM | 16 |
| WAV | 13 |
| OPT | 14 |
| EM | 31 |
| ATM | 11 |
| MATH | 14 |
| 合計 | 133 |

問題14件: SHM-003, THM-004, WAV-002, THM-001, OPT-001, MEC-010, MEC-001, OPT-003, MEC-009, ATM-003, MEC-006, OPT-002, EM-001, EM-003。全件一致。

## CI
Site quality run 52510106032: スキーマ・相互参照、Nodeテスト72/72、生成36ページと133断片のリンク、限定ブラウザスモーク3/3成功。分割ファイルの差分ID選択、再分類・削除・不明な依存のフォールバック、旧正本の拒否をテスト。Plan ledger run 52510105998成功。全件日次E2Eとマージ後Pages公開は別途確認する。独立レビュー担当による検証は未実施。
