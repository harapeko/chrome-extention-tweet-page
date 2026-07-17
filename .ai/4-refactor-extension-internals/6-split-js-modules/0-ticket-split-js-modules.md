# Ticket: Split JS Modules

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

6: JSを責務ごとにmodule分割する

## 目的

1枚JSの限界を避けるため、背景処理とオプション画面のJSを責務ごとのmoduleへ分割する。

## 参照資料

- 要求のSOT: ユーザー指示「1枚jsに限界を感じる」「最上をめざそ」
- 現在状態: `tweet_page/main.js`, `tweet_page/options.js`, `tweet_page/options.html`, `tweet_page/manifest.json`, `scripts/build-zip.sh`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/4-refactor-extension-internals/5-add-more-japanese-js-comments/0-ticket-add-more-japanese-js-comments.md`

## 前提

- `manifest.json` のbackgroundはすでに `"type": "module"`。
- オプションページは通常のHTMLなので、`<script type="module">` に変更できる。
- 依存関係、bundler、TypeScriptは追加しない。
- 外部仕様は変えない。

## 対象範囲

- `tweet_page/main.js`
- `tweet_page/share.js`
- `tweet_page/storage.js`
- `tweet_page/errors.js`
- `tweet_page/options.js`
- `tweet_page/options_dom.js`
- `tweet_page/options.html`
- `scripts/build-zip.sh`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- 新機能追加
- UI見た目変更
- manifest変更
- 依存関係追加
- TypeScript、lint、formatter、git hooks導入
- zip生成物のコミット

## 実行内容

- `main.js` をChromeイベント登録に寄せる。
- 投稿本文生成、intent URL生成、投稿窓表示を `share.js` へ分ける。
- storage取得と保存を `storage.js` へ分ける。
- エラーログ処理を `errors.js` へ分ける。
- オプション画面のDOM取得と表示補助を `options_dom.js` へ分ける。
- `options.js` を初期化、保存、復元の流れに寄せる。
- `options.html` のscriptをmoduleとして読み込む。
- `scripts/build-zip.sh` に追加JSを含める。

## 変更してよい範囲

- `tweet_page/*.js`
- `tweet_page/options.html`
- `scripts/build-zip.sh`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/6-split-js-modules/0-ticket-split-js-modules.md`

## 変更してはいけない範囲

- `tweet_page/manifest.json`
- `tweet_page/options.css`
- 画像、アイコン
- 依存関係、設定ファイル
- 生成zip

## 完了条件

- [ ] `main.js` がChromeイベント登録中心になっている
- [ ] 投稿処理が `share.js` に分かれている
- [ ] storage処理が `storage.js` に分かれている
- [ ] オプション画面のDOM処理が `options_dom.js` に分かれている
- [ ] `options.html` がmodule scriptで `options.js` を読む
- [ ] build scriptが追加JSをzip対象に含めている
- [ ] 外部仕様を変える新機能を追加していない
- [ ] 構文確認が通る

## 検証方法

- `for f in tweet_page/*.js; do node --check --input-type=module < "$f"; done`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `rg -n "script src|type=\"module\"|share.js|storage.js|options_dom.js|errors.js" tweet_page scripts/build-zip.sh`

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

- `main.js` をChromeイベント登録中心にした。
- 投稿処理を `share.js` へ分けた。
- storage処理を `storage.js` へ分けた。
- エラーログ処理を `errors.js` へ分けた。
- オプション画面のDOM取得と表示補助を `options_dom.js` へ分けた。
- `options.js` を保存、復元、初期化の流れに寄せた。
- `options.html` のscriptを `type="module"` に変更した。
- `scripts/build-zip.sh` に追加JSを含めた。
- `scripts/build-zip.sh` を実行し、生成zipに追加JSが入ることを確認した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/6-split-js-modules/0-ticket-split-js-modules.md`
- `scripts/build-zip.sh`
- `tweet_page/errors.js`
- `tweet_page/main.js`
- `tweet_page/options.js`
- `tweet_page/options.html`
- `tweet_page/options_dom.js`
- `tweet_page/share.js`
- `tweet_page/storage.js`

## 検証結果

### 実行したコマンド

- `for f in tweet_page/*.js; do printf '%s\n' "$f"; node --check --input-type=module < "$f"; done`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `rg -n "script src|type=\"module\"|share.js|storage.js|options_dom.js|errors.js" tweet_page scripts/build-zip.sh`
- `sh scripts/build-zip.sh && unzip -l tweet_page.zip`
- `wc -l tweet_page/*.js`

### 結果

- すべてのJSで構文確認に成功した。
- 空白確認に成功した。
- `options.html` は `type="module"` で `options.js` を読んでいる。
- build scriptは `share.js`, `storage.js`, `errors.js`, `options_dom.js` をzip対象に含めている。
- 生成zipに追加JSが含まれることを確認した。
- `main.js` は40行、`options.js` は43行になった。

## 完了条件の確認

- [x] `main.js` がChromeイベント登録中心になっている
- [x] 投稿処理が `share.js` に分かれている
- [x] storage処理が `storage.js` に分かれている
- [x] オプション画面のDOM処理が `options_dom.js` に分かれている
- [x] `options.html` がmodule scriptで `options.js` を読む
- [x] build scriptが追加JSをzip対象に含めている
- [x] 外部仕様を変える新機能を追加していない
- [x] 構文確認が通る

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- TypeScript、bundler、lint、formatterの導入。
- `manifest.json` の変更。
- 生成zipのコミット。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
