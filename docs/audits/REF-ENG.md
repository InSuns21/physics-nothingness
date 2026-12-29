# REF-ENG — 山口大学の公開機械工学教材調査

調査日: 2026-12-29。担当: chatgpt-ref-eng-20261229-172129。claim: #68。

## 資料台帳と確認範囲

山口大学の [教材一覧](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/material.html) に指定5系列が掲載されている。[サイト表題](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/) は Takashi Saito、[J-GLOBALの研究者情報](https://jglobal.jst.go.jp/detail?JGLOBAL_ID=200901017243591692) は齊藤俊（山口大学、機械力学等）である。各講の個別著者表示・版・制作年は未確認。公開閲覧を確認しただけで再利用許諾を確認したものではない。全資料を論点調査のみ（図、本文、数値、独自の演習誘導は不使用）とする。画像・第三者素材の権利は未確認。

| 系列・入口 | 実際の確認箇所（本文は部分確認） | 確認した論点・制約 |
|---|---|---|
| [機械力学I](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D01/DyIappendix.html) | [7章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D01/DynamicsI07.html)、[9章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D01/DynamicsI09.html)、[12章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D01/DynamicsI12.html)、[13章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D01/DynamicsI13.html) | 減衰、自由応答と外力による応答、振動センサ、回転不釣合いによる励振。13章の1自由度モデルは励振振幅が角速度の二乗に比例。 |
| [機械力学II](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D02/DyIIappendix.html) | [7章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D02/DynamicsII07.html)、[11章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/D02/DynamicsII11.html) | 2自由度の吸振、分布質量から弦の連続体モデルへ。入口の章番号と本文見出しにずれがあるため本文番号を採用。 |
| [多体動力学](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MBD/MBDappendix.html) | [6章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MBD/MultiBodyDynamics06.html)、[7章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MBD/MultiBodyDynamics07.html) | 入力上限のある位置決め、移動支持部と下向き振り子の連成。4章のジャイロは目次のみ、本文取得不可。倒立振子と同じものとは扱わない。歯車・電気機械系は目次のみ、本文未確認。 |
| [機械工学実験](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MEE/MEEappendix.html) | [実験本文4章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/MEE/MechanicalExperiment01.html) | 衝撃後の加速度応答、力と加速度の周波数領域の関係、モード同定。原データ・実験図は採用しない。 |
| [FEMによる振動解析入門](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/FEM/FEMappendix.html) | [1章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/FEM/VAFEM01.html)、[3章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/FEM/VAFEM03.html)、[4章](https://ds.cc.yamaguchi-u.ac.jp/~tsaito/FEM/VAFEM04.html) | 固有値、棒の軸方向振動に対する弱形式・離散化、Euler–Bernoulli梁モデル。一般化固有値と境界条件を先に学ぶ必要。 |

5系列の入口と計12の本文ページ（部分）を確認。入口のフレーム用リンクでは本文が得られない場合があり、直接の本文URLおよび検索索引を使用した。文字コードの不整合で日本語抽出が壊れる箇所があり、読める数式・英語見出しと検索索引を照合した。コンテナからの直接取得も DNS エラーで不可。全章の精読、図の目視、動画、リンク先全件、全著者・版・利用許諾の確認は未実施。確認できなかった章から特定の装置や演習を発見したとは称さない。

## 独立資料との照合

- MIT OCW, J. Kim Vandiver / David Gossard, [Engineering Dynamics, Fall 2011, Mechanical Vibration](https://www.ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/mechanical-vibration/), 講19–20の公開概要：初期値応答、減衰、周期的外力、振動数・減衰推定の学習順。
- MIT OCW, [講26](https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/resources/lecture-26-response-of-2-dof-systems-by-the-use-of-transfer-functions/), 公開概要：2自由度応答・動吸振器。
- MIT Underactuated Robotics, [Dynamic Programming](https://underactuated.mit.edu/dp.html), 公開本文の入力制約付き二重積分系：移動体の最短時間制御。山口の6章と共通の標準論点。本文・問題を転載しない。
- NPTEL [Basics Theory of Balancing of Rotors](https://archive.nptel.ac.in/content/storage2/courses/112103024/module13/lec1/2.html) と [Rotor dynamics problems; Static and dynamic unbalance](https://archive.nptel.ac.in/content/storage2/courses/112101096/Mod%203/Lec2/3.2_6.html) の公開本文抜粋：重心が軸上でも偶力が残ること、剛体回転体の二面釣合い。これは下記追加案の一般的な物理論点の独立照合。講義の図・設定・問題は使用しない。

すべて同日確認。資料の公開は翻案・転載許可を意味しない。MITの動画視聴・全教材の精読、NPTELの個別著者・版・利用規定は未確認。参照は標準理論・論点のみ。

## 既存9題との対応と独自作問方針

数学の番号は暫定講ID（EX-MATH 1–15、EX-MATH-ENG E01–E07）。番外編の高校導入は高校の法則で解けるものとし、大学演習でのみ差分講を前提とする。FORM-MATH/FORM-MEC の公式を優先再利用。以下の装置・設問は制作案であり、原典の装置や既存本文の転載ではない。

| 既存ID | 採用・保留と独自の中心問い | 数学 | 図・アニメーション |
|---|---|---|---|
| EX-ENG-01 | 採用。台上の物体への周期入力を変え、過渡と定常・共振と固有振動数の違いを比較。通常SHMとの差は減衰・外力。 | 9、E01 | 実変位と入力、振幅・位相曲線を同期 |
| EX-ENG-02 | 採用。付加質量を移し反共振周波数を調整。Q-SHM-002の衝突・初期値とは目的が異なる。 | 7–9、E01–02 | 二質点の変位と振幅曲線の同時表示 |
| EX-ENG-03 | 既存計画維持。移動支点の連成は確認したが、原典7章は下向き振り子。倒立点の線形化は独立資料を追加確認してから制作。EX-02/03の自由運動と区別。 | 6–11、E04 | 台車・棒の姿勢と安定/不安定軌道 |
| EX-ENG-04 | 維持、目次のみ。回転円盤への横トルクと歳差の比較を独立設計。 | 1–2、E03 | 角運動量ベクトルと円盤姿勢 |
| EX-ENG-05 | 維持、歯車の原典本文未確認。二段伝動の等価慣性と損失を独立設計。 | 7–11、E02–03 | 拘束された回転とエネルギー |
| EX-ENG-06 | 採用。棒の自由端条件と固定端条件を変え固有振動数の比を求める。通常波動は進行・定在波、こちらは弾性体の連続体モデル。 | 4–5、E05 | 振動形・境界条件を同期 |
| EX-ENG-07 | 採用。EX-ENG-06の解析値を正本として、同じ境界条件の要素分割誤差を調べる。 | 7–8、E02、E05–06、14 | 解析モードと節点の近似、収束曲線 |
| EX-ENG-08 | 採用。合成時系列から未知の振動数と減衰を推定し、サンプリング条件による識別限界を比較。実験本文の測定配置・データは不使用。 | 9、E01、E07 | 時系列と周波数・減衰推定 |
| EX-ENG-09 | 維持、電気機械系は目次のみ。FORM-EMの前提と独立資料を追加してから電気・回転の連成と過渡応答を制作。 | 7–9、E04、FORM-EM | 電流・回転速度・仕事率 |

古典力学EX-01の重力散乱、EX-02/03の非線形自由運動、EX-04の三体運動と、工学的入力・測定・制御を区別した。通常編の全Q計画の台帳も照合し、Q-MEC-006の静的重心調整、Q-MEC-008の支持・転倒、Q-SHM-002の衝突・ばねを再登録しない。制御編EX-CTRLの既存位置決め・最適制御候補と競合する入力上限制御の新規題は、REF-ENG-CTRLの調査後に統合判断する。振動センサはEX-ENG-08の前提説明に統合し、別題を増やさない。

## 追加1件（EX-ENG-10）

目的不明のおばさんが、長い軸の左右に異なる方向のおもりを置いた紙上装置を回転させ、支持点の反力だけを比較する。静止時に重心が軸上でも回転時に左右の反力が振動する条件を問う。独立設計では相異なる軸方向位置・角度の複素平面/二次元ベクトルで力と偶力を同時に消す逆問題とし、原典13章の単一偏心質量による上下並進の振幅計算とは異なる。動的釣合いの一般法則はNPTELとも照合した。

検算用の新規数値（完成問題ではない）：軸方向間隔 L=0.50 m、両端の偏心質量各0.10 kg、半径0.020 m、位相差180度、角速度10 rad/s。各横向き慣性荷重の振幅は0.20 N、合力0、偶力の振幅0.10 N m。支持点がこの両端と同じ位置で剛体軸・固定回転軸なら各支持反力は逆相で振幅0.20 N。角速度を2倍にすると両者4倍。回転に伴う力ベクトルの向きと支持点反力、偶力の時系列を同期表示する。平面内の重心だけを調整するQ-MEC-006、姿勢を変えるEX-ENG-04、外力一定振幅のEX-ENG-01とは中心の問いが異なる。軸の柔軟性・軸受剛性の有限性による限界はコラムで区別し、実機製作・高速回転実験の手順は扱わない。

必要数学：EX-MATH 1–2（ベクトル）、7（連立）、E03（回転座標）、任意の応答拡張はE01。二面の位置が一致すると一般の力・偶力を同時に独立補正できないことを検算する。高校導入は円運動、力のつり合い、モーメントに限定。大学発展は複数位相・ベクトル連立。計画に登録し、実問題の制作・独立レビュー・数式表示・シミュレーション検証は子計画で実施する。

## 引継ぎと限界

REF-ENG-NATIONAL はこの文書を山口大学の正本として参照する。同校を全国の追加確認校として重複集計せず、原典未確認のジャイロ・伝動・電気機械連成は追加資料確認を優先する。各子計画は本文・図・数値を独立制作し、出典・権利・類似性の最終監査を別途行う。本調査は担当者の自己点検であり、独立レビュー、人間による試解・実機実験・教材サイトの表示確認は実施していない。教材本体の実装完了とは扱わない。
