# きょむ物理演習

難関大学受験向けの高校物理演習。目的不明の装置を作り、物理法則の解明に異常な執念を燃やす架空のおじさん・おばさんたちの実験を定量的に解き明かす。

**問題としては虚無。物理としては本気。**

問題文・小問・通常解答は高校物理・高校数学（数学III・Cまで）で完結する。大学初年級の内容は解答後の発展・公式集の発展に分離する。化学・地学の独立問題は対象外。

問題の最後は原則として数値計算。全大問の25〜35%にはグラフ問題、10〜20%には定性記述問題を含める。解答では立式と図、現象を理解するアニメーションを提供し、最後のコラムで謎装置の狙いと実際の科学技術や科学史との接続を明かす。

- [制作計画](PLAN.md)・[計画運用](plan/README.md)・[未着手](plan/)・[進行中](plan_progress/)・[完了](plan_done/)
- [作問・検証規約](AGENTS.md)
- [デザイン規約](DESIGN.md)
- [問題文方針](prompts/problem-writing.md)
- [解答解説方針](prompts/solution-explanation.md)
- [公式集方針](prompts/formula-writing.md)
- [出典と権利](docs/source-policy.md)
- [問題データ規約](docs/problem-schema.md)

## 開発

Node.js 22 以上で `npm install`、`npm run check`、`npm test`、`npm run build` を実行。`npm run serve` で http://127.0.0.1:4173 を開ける。ブラウザ試験は `npx playwright install chromium` の後 `npm run test:e2e`。生成先は `dist/`（Git管理外）。公式は `content/formulas/<category>.json`（分野別配列）、問題は `content/problems/<category>/<ID>.json`（1大問1ファイル、番外編は `content/problems/extra/<course>/<ID>.json`）。共有ローダーは `src/content.mjs`、共有描画は `src/`。旧集約JSONは再作成しない。関連公式は問題JSONの `formulaIds` にのみ記録し、公式側の逆参照は自動生成する（公式JSONに `relatedProblemIds` は置かない）。MathJaxも生成先に同梱する。サイトの本番公開は次節の手順に従う。

## GitHub Pages 公開

公開先（初回デプロイ成功後）: https://insuns21.github.io/physics-nothingness/

リポジトリの [Settings → Pages](https://github.com/InSuns21/physics-nothingness/settings/pages) で Build and deployment → Source を **GitHub Actions** に設定する。以後、main の教材・サイト基盤の変更時に Site quality が単体・静的検査・生成・限定ブラウザスモークを実行し、成功した `dist/` のみを GitHub Pages に配信する。全件E2Eは毎日03:17 JSTの定期実行または明示的な手動実行で行い、通常のPR・main pushでは全件を実行しない。初回有効化後や再公開時は [Actions → Site quality](https://github.com/InSuns21/physics-nothingness/actions/workflows/site.yml) から main を選び Run workflow で手動実行できる。PR・他ブランチからは公開しない。生成物のコミットは不要。

公開確認は Actions の Deploy GitHub Pages ジョブの成功と、公開URLでのトップ・問題一覧・個別問題・公式集・番外編・数式・アニメーションの表示を別々に確認する。CI成功だけで本番公開済みとはしない。
