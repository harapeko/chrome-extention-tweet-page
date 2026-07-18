# Ticket: Restructure Extension Directories

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

12: 拡張機能ディレクトリを役割ごとに再構成する

## 目的

`tweet_page/` の命名とフルフラットな配置を改め、拡張機能内の関係性が分かる構成へ変更する。

## 参照資料

- 要求のSOT: ユーザー指示「twee_pageがスネークケースなのが気になる」「その下のファイルがフルフラットなのも気になる」「go」
- 現在状態: `tweet_page/`, `package.json`, `tsconfig.json`, `biome.json`, `README.md`, `scripts/build-zip.sh`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/4-refactor-extension-internals/11-security-audit-and-permission-hardening/0-ticket-security-audit-and-permission-hardening.md`

## 前提

- 外部仕様は変えない。
- 依存関係は追加しない。
- 生成zipはコミットしない。

## 対象範囲

- `tweet_page/` から `extension/` への移動
- `extension/background/`
- `extension/options/`
- `extension/settings/`
- `extension/support/`
- `extension/icons/`
- `package.json`
- `tsconfig.json`
- `biome.json`
- `README.md`
- `scripts/build-zip.sh`
- `test/share.test.js`
- `.gitignore`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- 新機能追加
- UI見た目変更
- TypeScript化
- bundler導入
- 依存関係追加
- 生成zipのコミット

## 実行内容

- `tweet_page/` を `extension/` に変更する。
- background処理を `extension/background/` に置く。
- options画面を `extension/options/` に置く。
- settings storageを `extension/settings/` に置く。
- error loggingを `extension/support/` に置く。
- manifest、HTML、import pathを更新する。
- package scripts、tsconfig、Biome、README、test、build scriptを新構成へ更新する。
- `npm run verify` を通す。
- `npm run clean` で生成zipを消す。

## 変更してよい範囲

- `extension/`
- `tweet_page/`
- `package.json`
- `tsconfig.json`
- `biome.json`
- `README.md`
- `scripts/build-zip.sh`
- `test/share.test.js`
- `.gitignore`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/12-restructure-extension-directories/0-ticket-restructure-extension-directories.md`

## 変更してはいけない範囲

- 依存関係
- 画像内容
- UI文言
- 生成zip
- `.idea/`
- `.DS_Store`

## 完了条件

- [ ] 拡張機能ルートが `extension/` になっている
- [ ] background/options/settings/support/icons の関係性がディレクトリに出ている
- [ ] manifestとHTMLの参照先が新構成に合っている
- [ ] package scripts、tsconfig、Biome、README、test、build scriptが新構成に合っている
- [ ] `npm run verify` が通る
- [ ] 生成zipをコミットしていない

## 検証方法

- `npm run format`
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

- `tweet_page/` を `extension/` に変更した。
- background処理を `extension/background/` に移動した。
- `share.js` を役割が分かりやすい `tweet.js` に変更した。
- options画面を `extension/options/` に移動した。
- options DOM処理を `extension/options/dom.js` に変更した。
- options CSSを `extension/options/style.css` に変更した。
- settings storageを `extension/settings/storage.js` に移動した。
- error loggingを `extension/support/errors.js` に移動した。
- iconsを `extension/icons/` に移動した。
- manifest、HTML、import path、package scripts、tsconfig、Biome、README、test、build scriptを新構成に合わせた。
- zip出力名を `extension.zip` に変更した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/12-restructure-extension-directories/0-ticket-restructure-extension-directories.md`
- `.gitignore`
- `README.md`
- `biome.json`
- `extension/background/main.js`
- `extension/background/tweet.js`
- `extension/icons/icon@128px.png`
- `extension/icons/icon@16px.png`
- `extension/icons/icon@48px.png`
- `extension/manifest.json`
- `extension/options/dom.js`
- `extension/options/index.html`
- `extension/options/main.js`
- `extension/options/style.css`
- `extension/settings/storage.js`
- `extension/support/errors.js`
- `package.json`
- `scripts/build-zip.sh`
- `test/share.test.js`
- `tsconfig.json`

## 検証結果

### 実行したコマンド

- `npm run format`
- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `GIT_CONFIG_GLOBAL=/dev/null git status --short --ignored`

### 結果

- `npm run format` は成功した。
- `npm run verify` は成功した。
- `npm run clean` は成功した。
- `extension.zip` が削除されていることを確認した。
- 空白確認に成功した。

## 完了条件の確認

- [x] 拡張機能ルートが `extension/` になっている
- [x] background/options/settings/support/icons の関係性がディレクトリに出ている
- [x] manifestとHTMLの参照先が新構成に合っている
- [x] package scripts、tsconfig、Biome、README、test、build scriptが新構成に合っている
- [x] `npm run verify` が通る
- [x] 生成zipをコミットしていない

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- package名 `tweet-page` の変更。これは拡張名由来であり、ディレクトリ構成とは別の識別子として扱った。
- UI文言変更。
- 依存関係追加。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
