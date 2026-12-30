# CIブラウザ実行環境（REV-BROWSER-ENV）

Node 22、npm ci、固定版Playwright 1.51.1、Chromium headless shell、テスト条件は変更しない。

Ubuntu 24.04 x64のGitHub-hosted runnerでは、Playwrightが従来インストールしていたOSパッケージとNoto CJKのうち不足分のみを導入する。対象リストは [Playwright v1.51.1 nativeDeps.ts](https://github.com/microsoft/playwright/blob/v1.51.1/packages/playwright-core/src/server/registry/nativeDeps.ts) の ubuntu24.04-x64 の tools + chromium に fonts-noto-cjk を追加したもの。毎回のapt index更新と既存ライブラリの不要なアップグレードを避ける。ブラウザは従来と同じ固定版CLIから取得し、fontconfig・Chromium実起動・CDPによる日本語グリフ・PNG描画を確認する。

未監査のOS/アーキテクチャ/Playwright版、パッケージ不足の導入失敗、起動やフォント検証失敗では従来の install --with-deps とNoto CJKの導入へフォールバックする。フォールバック後の検証も必須。CIで route=fast または route=fallback と準備秒数を出力する。バージョン更新時は上流のリストを照合してからfast pathを更新する。依存の確認や検査の削減はしない。

準備ステップは旧条件を維持し、文書のみ・検証済みPR結果の再利用時は実行しない。日次E2E・マージ前スモーク・Pages公開ゲートも維持する。

コンテナ導入は文書のみのCIにも起動コストがかかり得るため今回は見送る。ブラウザ本体の旧取得は約2秒だったためキャッシュ転送の追加も見送る。実測で必要なら別計画で評価する。
