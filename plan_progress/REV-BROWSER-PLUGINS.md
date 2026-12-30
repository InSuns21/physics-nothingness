# REV-BROWSER-PLUGINS — 問題別ブラウザ検査の自動発見と差分対象化

状態: 作業中
担当: chatgpt-parallel-infra-20261230
着手: 2026-12-30T12:28:13.345Z

## 目的
巨大なmerge-smoke.spec.mjsへの問題追加ごとの追記と競合を解消する。

## 実装
- 問題ID単位の独立ブラウザ検査モジュールを自動発見し、共通ランナーが対象問題の検査を実行する。既存固有検査のassertion・物理的境界条件を保持し、段階的に移動する。
- 変更問題の優先順位を実際の変更IDから決定し、個別検査ファイルのみの修正でも対象IDを選択。未知共有変更の代表スモーク、日次全件E2E、単体・静的・リンク検査を維持。
- 進行中のREV-E2E-SCOPEと変更範囲を調整し、同じファイルへの同時変更を避ける。既存claimを奪わない。

## 完了条件
個別検査追加だけで登録が完了する例、既存assertionと対象範囲の対応表、欠落・重複・未知IDの拒否、差分CIと日次E2Eの回帰確認。

成果物: tests/browser-problems/, tests/browser-problem-registry.mjs, tests/merge-smoke.spec.mjs, scripts/select-browser-tests.mjs, 回帰試験・規約・監査。
