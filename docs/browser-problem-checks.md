# 問題別ブラウザ検査

問題固有の表示・アニメーション操作・境界条件の検査は `tests/browser-problems/<問題ID>.mjs` に置く。共通ランナーへのimport・ID分岐・優先対象の追記は不要。

例:

```js
import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
  await ready(page);
  await expect(page.locator('#answer-'+p.questions[0].id)).toBeVisible();
}
```

ファイル名が登録IDとなる。default exportは非同期の検査関数。共通ランナーが解答を開いた後に呼び、共通の数式・はみ出し・解答閉鎖検査は維持する。固有検査は装置の物理境界・操作・画面幅等を明示して追加する。未知ID、重複、関数の欠落は失敗。個別ファイル未作成の問題も共通検査の対象となるが、新規問題の必要な固有検査は省略しない。

個別検査だけを変更しても差分CIが問題IDを選ぶ。直接変更IDを優先し最大2問、共通変更時は代表問題。従来の最大3スモーク、日次全件E2E、単体、静的、リンク検査の方針を維持する。

移行前の作問ブランチは最新mainを取り込み、旧merge-smokeの問題固有ブロック差分を当該IDファイルに移す。共有スコープ設計の別計画REV-E2E-SCOPEのclaimは変更しない。その既存作業も最新mainの選択・登録インターフェースへ差分を移植する。
