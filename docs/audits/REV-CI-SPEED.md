# REV-CI-SPEED 実装・検証記録

- claim: [PR #51](https://github.com/InSuns21/physics-nothingness/pull/51)
- 実装・完了: [PR #52](https://github.com/InSuns21/physics-nothingness/pull/52)
- 測定日: 2026-12-29（JST）

## 検証構成

- 変更のない文書のみ・非意味的なデータ変更は none、ID単位の内容変更は selected、共有コード・未知パス・削除・改名・並べ替え・分類変更・比較失敗・手動/定期実行は full。PRは合成マージコミット対base、mainは前回成功push対HEAD。直前pushが未検証でも変更を取り落とさない。台帳は Plan ledger、全体schema・単体テスト・build・生成物href/anchor検査は Site quality で維持。
- 問題の前後ナビ、分類一覧・検索、公式の相互参照、公式集とカードへの波及を扱う。共有公式の関連問題追加だけで既存100題全件が選ばれないことを単体試験。
- 既存の専用物理・接触幾何テストは関連する対象に適用。汎用対象検査ではPC・768px・390px、MathJax、図の文字境界、解答展開・実際の再生/停止/時刻操作、印刷、公式カードの式・記号表・プロンプトを確認。全件モードでは既存の全テストも維持。
- npm lockfileをCI生成物から取得して固定、npm ci・npmキャッシュ使用。Chromiumは --with-deps --only-shell。PRの古い世代だけ取消。main公開を直列化し、PRの成功証跡にあるhead・PR番号・Git treeが一致し、fullまたはselectedの検証済みbase treeが一致する場合のみブラウザ検査を再利用。比較失敗・証跡なしでは再検証。mainの静的検査とbuildは省略しない。
- 日次全体回帰は03:17 JST（18:17 UTC、開始時刻はGitHub側の都合で変動）。定期実行は公開しない。手動実行は全体検証。既存のsite/Plan ledgerチェック名を保持。

## 実測（ログの各ステップ開始時刻差。ランナー割当待ち時間を除く）

| 条件 | E2E | Chromium導入 | npm |
| --- | ---: | ---: | ---: |
| 旧熱力学公式集 全件 | 約121.5秒 | 約22.0秒 | 約4.5秒 |
| 新基盤の初回full [run 52465758219](https://github.com/InSuns21/physics-nothingness/actions/runs/52465758219) | 29件成功、約264秒 | 約28.0秒 | 約3.1秒 |
| 単一原子公式selected、キャッシュなし [run 52466735276](https://github.com/InSuns21/physics-nothingness/actions/runs/52466735276) | 5件成功/21件対象外、39.1秒 | 18.7秒 | npm ci 2.2秒 |
| ブラウザキャッシュcold [run 52467160336](https://github.com/InSuns21/physics-nothingness/actions/runs/52467160336) | 5件成功、33.0秒 | 28.8秒（検索0.4秒別、保存処理別） | npm ci 2.7秒 |
| ブラウザキャッシュwarm [run 52467437429](https://github.com/InSuns21/physics-nothingness/actions/runs/52467437429) | 5件成功、41.2秒 | 16.8秒＋取得/展開1.4秒 | npm ci 3.0秒、npm cache hit |

旧fullと新selectedは同一変更での厳密なA/B比較ではない。新fullには対象ページ汎用検査が追加されているため所要時間は増えている。日常の単一公式変更では旧full比E2E約68%短縮、新full比約85%短縮。100題相当は選択器の合成データ試験であり実ページ100題の速度測定ではない。検証用PR #53/#54はmainにマージしない。

Chromiumバイナリキャッシュは約99 MB、warm時の取得・展開を含む約18.2秒はキャッシュなし18.7秒と大差なく、OS依存関係導入が残りcold保存も必要なため今回は不採用。実測のばらつきが大きく、npmキャッシュもこの規模では速度向上を確認できないがlockfile固定・npm ciと標準npmキャッシュを維持する。E2Eは既存2 workersのまま。fullの並列度増加は必要になった時点で測定する。

## 最終確認

- PR #52の最新headのPlan ledgerとSite quality成功を確認してからのみマージ。mainの成功・公開はPR CIとは別の状態として実行履歴で確認する。
- 本番の教育内容変更なし。検証用の公式文言はmainに入れない。目視監査をブラウザ自動検査で代替したとは扱わない。定期トリガーの実到来および将来の大規模実データでの速度は未測定。
