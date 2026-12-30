# REV-HOME-LISTING-UNIFICATION — 統合監査

PR #542（claim #537）。通常編の単一入口を index.html とし、従来の problems.html は互換リダイレクトとする。旧URLを削除しない。

- 構造: 共通の renderListing を renderHome から呼び、公開通常編の重複リストを廃止。目次の分野リンクと絞り込み対象に同一グループを使用する。
- 検査: tests/render.test.mjs で通常編IDの完全一致・重複なし、絞り込み、リンク、空状態を検査。merge-smokeで6幅、検索・難度・件数・解除・分野目次、旧URLのクエリとアンカー、JavaScript無効時リンクを検査し、390/1440pxのキャプチャを保存。日次のタグ検索検査も維持。
- マージ前必須: PR最終headのCI成功。ブラウザキャプチャの取得と人による目視確認は区別する。本番配信確認はマージ後に実施する。
