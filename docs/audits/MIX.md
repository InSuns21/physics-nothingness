# MIX 横断演習・中間監査

2026-12-30、main ef7747f247d3052693d939eb806481bd941e83db。claim #342。plan/candidates.md と plan/tasks.json、実ファイルの配置を照合。MIXの正式問題・Q-MIX子計画はともに0件。

| 候補 | 既存のカバー | 判定 |
|---|---|---|
| 磁気制動・仕事とジュール熱 | EM-004〜006、EM-008 | 既存で複合論点を扱うため、同題材を横断枠に再登録しない |
| 気体の圧力と単振動 | THM-008 | 既存の気体ばねを重複登録しない |
| LCとばねの対応 | EM-010、SHMの既存問題 | 類比は大学入門に自然に接続可能。別題の必要性が確認されるまで保留 |
| 電気仕事と熱量 | EM-007・EM-016、THM-005/007 | 同一熱量計で二回の熱測定から電源内部抵抗・熱容量を推定する論点は独立。Q-MIX-001 |
| 単振動と音の観測 | SHM群、WAVのドップラー・干渉・反射 | 受信器の運動を周波数極値と位相周期数の双方から逆推定する論点は独立。Q-MIX-002 |
| 近似と誤差 | 各分野の数値・測定問題 | 横断独立題は具体的装置と測定量が確定した後に登録 |

予備検算：Q-MIX-001、R=4 Ω・E=12 V・r=2 Ωの直列電流1.20 A、並列合成電流3.00 A、外部電力11.52/18.0 W、熱容量180 J/K・100 sで6.40/10.0 K。比25/16からr=2 Ωを再現。等電力はr=R。Q-MIX-002、f=1000 Hz、波長0.340 m、周期2.00 s・振幅0.340 m、最大速度0.340π m/s。瞬間周波数の両極値1000±π Hz、変位±0.680 mで半周期の位相周期数998/1002。周期全体では2000。

標準資料の候補（制作時に本文・利用条件・公開演習を直接確認する）：OpenStax University Physics Vol. 2 [Electrical Energy and Power](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power)、[Ch. 10 Summary](https://openstax.org/books/university-physics-volume-2/pages/10-summary)、Vol. 1 [The Doppler Effect](https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect)。2026-12-30検索結果で一般法則の適用範囲を確認。原典の文章、図、数値は使用しない。ここでは子計画と独自性の中間監査のみを実施し、教材実装・全問試解・ブラウザ検証の完了とはしない。

親MIXは子計画依存を追加して未着手へ戻す。完成数に加算しない。
