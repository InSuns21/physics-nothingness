# REV-ANIMATION-PLUGINS 実装監査

- 基準main: `7bea993a4f3a1d23496ba3af1a6bbaca15e30f47`。既存renderとsiteのkind/関数対応を抽出し、一意性・集合一致（各141種）を確認して140種を移行。レンダラー本体・物理モデル・プレイヤー本体は変更なし。72件の既存check-content検査を対応するプラグインへ移植。既存の2つの固定互換経路は維持。
- 検査: 独立登録、重複、予約kind、未知kind、パス、export名、描画HTMLのkind一致、生成プレイヤー静的importの全export解決を検査。旧登録と新登録の一致は移行時の機械的照合による。全HTMLのバイト比較は未実施。
- CI: [Site quality初回](https://github.com/InSuns21/physics-nothingness/actions/runs/52747615678)、[Plan ledger初回](https://github.com/InSuns21/physics-nothingness/actions/runs/52747615705) 成功。Node 305/305、静的ビルド142問題・133公式、リンク165ページ・133断片、ブラウザスモーク3件（ATM-001を含む）。全件実ブラウザ操作、全図の個別目視、日次full、本番反映はこの監査時点では未確認。通常CI方針に従い代表確認をマージ条件、全件は日次回帰に残す。
- [追加手順](../animation-plugins.md)。旧方式の登録追加を行っている作業ブランチは、最新mainを取り込み、個別プラグインへ移植する。旧版の大きな共有ファイルを上書きしない。
