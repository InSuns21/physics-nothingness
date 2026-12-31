# REV-EM013-SVG-SCRIPTS — 2026-12-31

ユーザー指摘: SVGのASCII添字を実際の上下付きにし、数式の書体をTimes New Roman系へ統一する。

- EM-013図4の11添字、図3の1添字をtspanで下付きに変更。主記号は斜体、説明的添字と演算子は立体。設定図、自由物体図、アニメーションの物理量もTimes New Roman優先とした。未導入環境はLiberation Serif、Times、serifへフォールバック。フォントファイルの配布なし。
- 共通CSSのsvg text指定に対して個別スタイルを明示し、日本語・本文・MathJaxの字体は変更しない。細いセリフ・添字に合わせ白縁を縮小。上下添字の標準はtspan font-size約70〜75%、baseline-shift sub/super。
- 問題の物理、数値、図形配置は変更なし。既存全図の一括修正は今回の対象外。
- 固有ブラウザ検査: 1280/768/390pxと印刷でTimes New Romanを先頭に持つcomputed font-family、斜体、添字数とサイズ、実基線の下降、図のviewBox内の収まりを検査。スクリーンショット保存。実機の全フォント環境や人間による目視は未実施。CI結果はPR #654参照。
- 登録 #650、claim #651、実装 #654。
