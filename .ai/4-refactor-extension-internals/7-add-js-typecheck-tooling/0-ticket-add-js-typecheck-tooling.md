# Ticket: Add JS Typecheck Tooling

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

7: JSの型チェックと検証scriptを整備する

## 目的

JavaScriptのまま、Chrome拡張APIの型補完と検証コマンドを整える。

## 参照資料

- 要求のSOT: ユーザー指示「モダン化の提案よろ」「go」
- 現在状態: `tweet_page/*.js`, `scripts/build-zip.sh`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/4-refactor-extension-internals/6-split-js-modules/0-ticket-split-js-modules.md`

## 前提

- TypeScriptへの変換は行わない。
- bundlerは導入しない。
- 外部仕様は変えない。
- 開発時の型チェック用にdevDependencyを追加する。

## 対象範囲

- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `.gitignore`
- `tweet_page/*.js`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- TypeScript化
- bundler導入
- lint、formatter、git hooks導入
- UI見た目変更
- 新機能追加
- 生成zipのコミット

## 実行内容

- `package.json` を追加し、検証scriptを定義する。
- `typescript` と `@types/chrome` をdevDependencyに追加する。
- `tsconfig.json` でJSの型チェックを有効にする。
- `@ts-check` をJSファイルへ追加する。
- Chrome APIのブラケット記法を、型定義前提のドット記法へ戻す。
- intent URL生成を `URL` と `searchParams` へ寄せる。

## 変更してよい範囲

- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `.gitignore`
- `tweet_page/*.js`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/7-add-js-typecheck-tooling/0-ticket-add-js-typecheck-tooling.md`

## 変更してはいけない範囲

- `tweet_page/manifest.json`
- `tweet_page/options.html`
- `tweet_page/options.css`
- `scripts/build-zip.sh`
- 画像、アイコン
- 生成zip

## 完了条件

- [ ] `npm run check` が通る
- [ ] `npm run build:zip` が通る
- [ ] Chrome API参照が自然なドット記法になっている
- [ ] JSファイルで `@ts-check` が有効になっている
- [ ] 外部仕様を変える新機能を追加していない

## 検証方法

- `npm install`
- `npm run check`
- `npm run build:zip`
- `npm run verify`
- `unzip -l tweet_page.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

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

- `package.json` を追加し、`syntax`, `typecheck`, `check`, `build:zip`, `verify` scriptsを定義した。
- `typescript` と `@types/chrome` をdevDependencyに追加した。
- `npm install` を実行し、`package-lock.json` を生成した。
- `tsconfig.json` を追加し、JSの型チェックを有効にした。
- `tweet_page/*.js` に `@ts-check` を追加した。
- Chrome API参照をブラケット記法からドット記法へ戻した。
- intent URL生成を `URL` と `searchParams` に変更した。
- `node_modules/` を `.gitignore` に追加した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/7-add-js-typecheck-tooling/0-ticket-add-js-typecheck-tooling.md`
- `.gitignore`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `tweet_page/errors.js`
- `tweet_page/main.js`
- `tweet_page/options.js`
- `tweet_page/options_dom.js`
- `tweet_page/share.js`
- `tweet_page/storage.js`

## 検証結果

### 実行したコマンド

- `npm install`
- `npm run check`
- `npm run build:zip`
- `npm run verify`
- `unzip -l tweet_page.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `rg -n "chrome\\['|\\['runtime'\\]|\\['contextMenus'\\]|\\['storage'\\]|\\['sync'\\]|@ts-check|new URL|searchParams|@types/chrome|typescript" package.json tsconfig.json tweet_page`

### 結果

- `npm install` は成功し、脆弱性は0件だった。
- `npm run check` は成功した。
- `npm run build:zip` は成功した。
- `npm run verify` は成功した。
- 生成zipに既存の拡張ファイルが含まれることを確認した。
- 空白確認に成功した。
- Chrome APIのブラケット参照は残っていない。
- `tweet_page/*.js` に `@ts-check` が入っている。

## 完了条件の確認

- [x] `npm run check` が通る
- [x] `npm run build:zip` が通る
- [x] Chrome API参照が自然なドット記法になっている
- [x] JSファイルで `@ts-check` が有効になっている
- [x] 外部仕様を変える新機能を追加していない

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- TypeScript化。
- bundler、lint、formatter、git hooksの導入。
- 生成zipのコミット。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
