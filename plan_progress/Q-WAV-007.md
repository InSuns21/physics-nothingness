# Q-WAV-007 — 片端をふさいだ管の振動数を変えるおばさん

状態: 作業中
担当: chatgpt-atm011-20261230-113344
着手: 2026-12-30T11:59:03+09:00

依存: FORM-WAV（台帳を正とする）
問題ID: WAV-007 / 主分野: WAV
成果物: content/problems/wav/WAV-007.json、docs/audits/Q-WAV-007.md、解析・表示・テスト
難度候補: D3（試解で確定）

## 装置と小問案

- 片端を閉じた管の長さを L、開口端補正を e とし、有効長 L+e の変位節・腹を用いて f_n=(2n−1)c/[4(L+e)] を導く。圧力節腹は変位と逆。共鳴ピークが奇数倍となる理由と、全倍音を仮定した場合との違いを問う。
- 与えた音速の近似式 c=331+0.60T（m/s、Tは摂氏温度の数値、適用範囲を限定）を利用。既知温度15℃・L=0.800 m・共鳴100,300,500 Hzなら c=340 m/s、e=0.050 m。次の温度で105,315,525 Hzなら c=357 m/s、T≈43.3℃。補正一定・管の熱膨張無視はモデル条件。数値は最初に使う小問へ。
- 波長と圧力・変位グラフ、欠けている偶数倍の意味を示す。励振周波数の走査は共鳴候補の表示であり、過渡的な振幅応答を勝手に導入しない。実際の楽器・気柱共鳴による音速測定の目的をコラムで説明。
- WAV-001は開管の端補正と移動波源、WAV-004は両端固定気柱の粉の山。本問の中心は片端閉管の共鳴列と温度推定。WAV-006の弦の混合境界は参照するが、媒質と測定量を変え、同じ固有値計算だけの問題にしない。

参考: [OpenStax College Physics 2e 17.5](https://openstax.org/books/college-physics-2e/pages/17-5-sound-interference-and-resonance-standing-waves-in-air-columns)、[University Physics Vol.1 17.2](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound)。 2026-12-30検索結果本文を照合。制作時に本文・利用条件を確認し、原典の文章・図・数値・問題構成の転載は行わない。

## 完了条件
AGENTS.md、DESIGN.md、docs/source-policy.md、prompts/solution-explanation.mdに従う。高校標準解法・文字式優先・全小問試解・独立検算・必要な発展解説・自作図・意味のあるアニメーション・出典と権利・相互リンクを整備し、単体・差分ブラウザ・台帳CIに成功してマージする。
