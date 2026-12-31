# SVG数学ラベルの組版・監査

通常のSVG文字は既存のゴシック体を保持。変数を表す text/tspan には `class="svg-math-label"`、数字・単位等の立体部分には `class="svg-math-upright"` または数式ラベル内部の `font-style="normal"` を使う。混合和文ラベルは数式部分のみ tspan で指定する。英字の混在も同様に、識別名と物理量、変数と単位を別の tspan に分ける。大文字という理由だけで物理量を立体にしない。SHM-110 の設定図と軸ラベルは以下のように区別する。

```html
<text x="20" y="20" class="svg-math-upright">A, <tspan class="svg-math-label">m</tspan></text>
<text x="20" y="40" class="svg-math-upright">B, <tspan class="svg-math-label">M</tspan></text>
<text x="20" y="60" class="svg-math-label">d<tspan class="svg-math-upright"> (cm)</tspan></text>
```

フォントファミリーだけを検査して合格とせず、混在ラベルの各部分の `getComputedStyle(...).fontStyle` を検査する。アニメーションの再描画後・印刷時にも同じ区別を維持する。

```html
<text x="20" y="40" class="svg-math-label">v<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">0</tspan><tspan font-style="normal"> (m/s)</tspan></text>
<text x="20" y="70" class="svg-math-label">x<tspan baseline-shift="super" class="svg-math-script" font-style="normal">2</tspan></text>
```

変数の添字は斜体のまま、数字・説明添字は立体。script クラスは72%と細い白縁のみを指定し、sub/super の方向は明示する。数学ラベルのフォントはTimes New Roman → Liberation Serif → Times → serif。既存の共通フォント、和文、MathJaxを変更しない。フォントを同梱しない。

`node scripts/audit-svg-math.mjs` は正本中のSVG数、text要素と要確認候補を問題ID・場所別にJSONで出力。`--dist` で生成済み問題HTMLのSVGを追加検査できる。正規表現による抽出なので、動的描画・Canvas・意味や見た目の判定・複雑なSVG構造を網羅するものではない。候補ゼロは適合の証明ではなく、候補ありは直ちに違反ではない。図と式を人間が読み、PC/768/390px・印刷・動的状態の実描画を確認して記録する。

EM-013のブラウザ固有検査はクラスによる書体、添字サイズ・実基線、viewBox内収まりを確認する基準例。新規の問題固有検査は共有ランナーを編集せず、tests/browser-problems/<ID>.mjs に追加する。
