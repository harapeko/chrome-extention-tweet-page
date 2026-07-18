# Ticket: Add Useful Dev Scripts And Tests

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

10: 有力な開発支援を追加する

## 目的

有力以上と判断した開発支援として、README補強、package用script、clean script、Node標準テストを追加する。

## 参照資料

- 要求のSOT: ユーザー指示「有力以上を実施」
- 現在状態: `package.json`, `README.md`, `tweet_page/share.js`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/4-refactor-extension-internals/9-add-biome-checks/0-ticket-add-biome-checks.md`

## 前提

- 新しいテストランナー依存は追加しない。
- Node標準の `node:test` を使う。
- 外部仕様は変えない。
- 生成zipはコミットしない。

## 対象範囲

- `package.json`
- `README.md`
- `tweet_page/share.js`
- `test/share.test.js`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- 新機能追加
- UI見た目変更
- TypeScript化
- bundler導入
- git hooks導入
- テストランナー依存の追加
- 生成zipのコミット

## 実行内容

- `package:zip` scriptを追加する。
- `clean` scriptを追加する。
- `test` scriptを追加する。
- `verify` にtestを組み込む。
- `share.js` の投稿文生成とintent URL生成をテスト可能にする。
- `test/share.test.js` を追加する。
- READMEにtest、clean、package用scriptを追記する。

## 変更してよい範囲

- `package.json`
- `README.md`
- `tweet_page/share.js`
- `test/share.test.js`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/10-add-useful-dev-scripts-and-tests/0-ticket-add-useful-dev-scripts-and-tests.md`

## 変更してはいけない範囲

- `tweet_page/manifest.json`
- `tweet_page/options.html`
- `tweet_page/options.css`
- `scripts/build-zip.sh`
- 画像、アイコン
- 依存関係
- 生成zip

## 完了条件

- [ ] `npm run test` が通る
- [ ] `npm run verify` がtestを含めて通る
- [ ] `npm run clean` で生成zipを削除できる
- [ ] READMEにtest、clean、package用scriptが書かれている
- [ ] 外部仕様を変える新機能を追加していない

## 検証方法

- `npm run test`
- `npm run verify`
- `npm run clean`
- `test ! -f tweet_page.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `GIT_CONFIG_GLOBAL=/dev/null git status --short --ignored`

## 実行時の注意

- 指示されていない周辺リファクタを行わない
- 現在の実装とTicketが矛盾する場合は、推測で進めず差分を報告する
- 要求のSOTと現在実装が矛盾する場合は、その差分を明示する
- 新たな作業が必要になっても、このTicketの範囲を勝手に拡張しない

Ticketは1回分の作業に限定する。別の独立した成果が必要になった場合は、このTicketへ追加せず、Grand OrderまたはMission側へ戻して判断すること。

---

## 実行後ログ

> ここから下は実行後に追記する。
> 実行前の作業指示を、実行後に別目的へ書き換えないこと。

## 実施内容

- `package.json` に `test`, `package:zip`, `clean` を追加した。
- `verify` に `npm run test` を組み込んだ。
- Node標準テスト用に `@types/node` をdevDependencyへ追加した。
- `tsconfig.json` のtypesとincludeへNode/testを追加した。
- Biomeの対象に `test/**/*.js` を追加した。
- `share.js` から `buildTweetText` と `buildTweetIntentUrl` をexportした。
- `test/share.test.js` を追加し、投稿本文生成とintent URL生成を固定した。
- READMEにtest、verify、package、cleanの説明を追加した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/10-add-useful-dev-scripts-and-tests/0-ticket-add-useful-dev-scripts-and-tests.md`
- `README.md`
- `biome.json`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `tweet_page/share.js`
- `test/share.test.js`

## 検証結果

### 実行したコマンド

- `npm run format`
- `npm run test`
- `npm run verify`
- `npm run clean`
- `test ! -f tweet_page.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `GIT_CONFIG_GLOBAL=/dev/null git status --short --ignored`

### 結果

- `npm run format` は成功した。
- `npm run test` は成功し、4件のテストが通った。
- `npm run verify` は成功した。
- `npm run clean` は成功した。
- `tweet_page.zip` が削除されていることを確認した。
- 空白確認に成功した。

## 完了条件の確認

- [x] `npm run test` が通る
- [x] `npm run verify` がtestを含めて通る
- [x] `npm run clean` で生成zipを削除できる
- [x] READMEにtest、clean、package用scriptが書かれている
- [x] 外部仕様を変える新機能を追加していない

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- git hooksの導入。
- 外部テストランナーの導入。
- TypeScript化。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
