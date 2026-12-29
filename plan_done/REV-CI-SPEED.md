# REV-CI-SPEED — 差分CI・ブラウザ環境・公開処理の高速化

状態: 完了（マージで確定）
担当: ci-speed-20261229-1531
着手: 2026-12-29T15:31:28+09:00

依存: BASE

PR: #52（claim #51）

## 参照（2026-12-29のmainで確認）
- [19世紀科学 MathJax CI](https://github.com/InSuns21/19c_science_comprehensive_question/blob/main/.github/workflows/mathjax.yml) (blob e9ff108c5d9dfcf9c620ab925739b84dea8f9dcd): 差分選択、none時のChromium未導入、--only-shell、PR世代キャンセル、日次全体、2シャード。
- [差分選択器](https://github.com/InSuns21/19c_science_comprehensive_question/blob/main/scripts/select-browser-tests.mjs) と [テスト](https://github.com/InSuns21/19c_science_comprehensive_question/blob/main/scripts/select-browser-tests.test.mjs): PR合成マージcommit対base、push対before、NUL区切り・no-renames、未知/削除/比較失敗は全体。
- [AWS SAP Validate](https://github.com/InSuns21/aws-architect-pro-cert/blob/main/.github/workflows/validate.yml) (blob 15db5a5ca84a508e867169c13f2ba55a25ac0bc8) と [Study browser](https://github.com/InSuns21/aws-architect-pro-cert/blob/main/.github/workflows/study-browser.yml) (blob 99d0fe25f654a8c30127d590851d6511f844798f): 軽量検査はPR/main、ブラウザは関連パスのPRのみ、単一HTTPサーバー再利用。
- 現状ベースライン: PR #18 Site quality run 52444870031、job 162236587868。ログ時刻差で Chromium導入約22秒、フォント約4秒、npm約3.6秒、E2E約10秒、静的検査・build約0.6秒（セットアップ等別）。将来の100題規模の測定値ではない。

## 実装方針
1. 台帳・全データのschema/数値/静的リンク・アンカー・単体テストは安価な限り全体維持。Plan ledgerとの二重呼出しは分離し、計画・調査文書だけのPRはブラウザと公開を不要にする。必須チェック名と保護を維持し、pathsでチェック自体を消す場合の保護影響を調査。
2. 19世紀科学の none/selected/full を再利用する。ただし本サイトは content/problems.json と content/formulas.json に複数IDが集約されるため、パスのみでなくbase/HEADのJSONをIDごとに比較。追加・変更・削除・並べ替え、関連公式、参照、カテゴリ・検索・前後ナビ・トップ・番外編・公式一覧/分野ページ・カードへの影響を解決。削除・ID改名・不正JSON・未知の依存・共有src/CSS/JS/テンプレート/物理モデル/生成器/テスト/設定/依存更新は原則full（依存が明示されテストされた場合のみ限定）。比較失敗、新規ブランチ、手動/定期はfull。全公開生成物のリンク整合性は毎回確認。
3. E2Eを共通スモークと対象ID別検査に整理。各対象ページで数式、PC/モバイル、図・グラフ、アニメーションの実操作、印刷など適用される既存ゲートを維持し、サンプルSHM-003のテストだけで新規問題を検証済みにしない。対象が0件でも判定理由をログに出す。既存の画像による目視監査は別工程。
4. Playwrightはまず --with-deps --only-shell chromium を採用候補とし、実際のheadlessモードと日本語フォント表示を検証。package-lock.jsonを整備しnpm ciとnpmキャッシュを比較。ブラウザキャッシュは取得時間・展開コストを実測して採否決定。PRの古い実行のみキャンセルし、main公開の順序と最新commitを保証（公開ジョブの安全な直列化、失敗時の再実行を維持）。
5. AWS SAPのPRブラウザ/main軽量検査分離は参考にするが、当サイトは生成したdistをActionsで公開するためそのままmain E2Eを削除しない。mainの対象diffとPRで検証したツリーの同一性・必須チェック成功を確認できる場合のみ重複E2Eを省略する方式を設計。直接push、baseの進行、比較失敗、CI未確認時は保守的な検証。mainの静的検査・生成・artifact整合性・必要なブラウザ検証成功後のみ公開。scheduleは全体検証、意図しない公開は行わない。手動再公開は全体検査を経る。
6. 夜間の全教材回帰（JST朝など実行時刻を明記）と手動全体モード。必要時は同一runner上の並列またはshardを実測。100題相当の合成テストで差分選択が全題に膨張しないことを確認する。

## 完了条件
選択器単体試験（文書のみ、追加/変更/削除、複数ID、公式依存、一覧、共有変更、未知、比較失敗、手動/定期）、E2E対象選択の実行試験、PR/mainのCIログで時間・対象件数を比較。検証の取りこぼしを回帰テストで防ぐ。公開成功と本番表示は別記録。改善前後の実測・コールド/ウォーム差・未検証事項を docs/audits/REV-CI-SPEED.md に記録し、CI・必要承認・マージ後に完了とする。計画の登録だけで高速化を完了としない。

## 実装・検証記録

[docs/audits/REV-CI-SPEED.md](../docs/audits/REV-CI-SPEED.md) を参照。初回全件29件成功、単一公式差分5件成功・21件対象外（39.1秒）。100題の選択器試験、lockfile、Chromiumキャッシュcold/warm比較、PR tree一致時の再利用判定を整備。最終headのCI成功後にマージして確定する。
