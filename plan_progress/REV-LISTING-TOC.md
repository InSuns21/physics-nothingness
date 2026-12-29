# REV-LISTING-TOC — 通常編・番外編の問題一覧に共通目次を追加

状態: 作業中
担当: chatgpt-listing-toc-20261229-1956
着手: 2026-12-29T19:56:18+09:00

通常編は分野別、番外編はコース別に一覧を整理し、共通左目次とモバイル折り畳みを実装。既存検索・難度・タグ・URLを維持し、絞り込みと目次の整合、空一覧、768px境界、印刷を検証する。

成果物: src/render.mjs, src/web/site.mjs, src/web/styles.css, tests/, DESIGN.md

新規ユーザー指摘のため登録とclaimを同一PRで行い、実装はclaimマージ後に行う。
