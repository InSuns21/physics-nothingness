# アニメーションの追加

新しいkindは `src/animations/<kind>.mjs` を1個追加する。既存の物理モデルは `src/physics/`、ブラウザプレイヤーは `src/web/` に置く。

```js
import {exampleAnimation,exampleParams} from '../physics/example.mjs';
export default {
  kind: 'example',
  render: exampleAnimation,
  playerModule: 'example-player.mjs',
  playerExport: 'attachExamplePlayer',
  validate(p){exampleParams(p.animation.params);}
};
```

問題JSONの `animation.kind` と一致させ、レンダラーは `data-animation-kind="example"` を出す。プレイヤーはrootを引数とし停止関数を返す。物理モデル・固有検査・アクセシビリティ・静止代替の規約は従来通り。validatorを省略した場合は初期描画で検査するが、物理的境界条件は固有単体試験で確認する。

`src/render.mjs`、`src/web/site.mjs`、`src/schema.mjs`、`scripts/check-content.mjs` への追加登録は不要。ビルドがブラウザ用静的importを生成し、全exportを検証する。旧SHMの無kindマークアップとthermal-compressionのみ固定の互換経路として保持する。新規作問でこの互換経路を増やさない。
