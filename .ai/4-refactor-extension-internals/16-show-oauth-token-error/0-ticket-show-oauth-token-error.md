# Ticket: Show OAuth Token Error

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

16: OAuth token取得失敗時の理由を見えるようにする

## 目的

Release workflowのOAuth token取得失敗時に、`invalid_client` と `invalid_grant` を区別できるログを出す。

## 参照資料

- 要求のSOT: GitHub Actionsログで `Request access token` が400を返している
- 現在状態: `.github/workflows/release.yml`

## 前提

- Secret値そのものをログに出してはいけない。
- Google token endpointの応答本文には、原因判定に使える `error` と `error_description` が含まれる。
- 現在のworkflowはcurl失敗時に応答本文を変数代入の中で失い、比較可能な理由が残らない。

## 対象範囲

- `.github/workflows/release.yml`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- Chrome Web Store metadata修正
- Secret値の変更
- 拡張機能コード
- package version

## 実行内容

- token endpoint呼び出しではHTTP 400応答本文を保持する。
- access tokenが返らなかった場合に、Secret値を出さず `error` と `error_description` をログへ出す。

## 変更してよい範囲

- `.github/workflows/release.yml`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/16-show-oauth-token-error/0-ticket-show-oauth-token-error.md`

## 変更してはいけない範囲

- `extension/`
- `package.json`
- `package-lock.json`
- Secret値
- 生成zip

## 完了条件

- [ ] token取得失敗時にGoogleのOAuth error種別をログで確認できる
- [ ] Secret値はログへ出さない
- [ ] `npm run verify` が通る
- [ ] workflow YAMLの読み込みに成功する

## 検証方法

- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `ruby -e 'require "yaml"; ARGV.each { |f| YAML.load_file(f); puts f }' .github/workflows/*.yml`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

---

## 実行後ログ

> ここから下は実行後に追記する。
> 実行前の作業指示を、実行後に別目的へ書き換えないこと。

## 実施内容

- token endpoint呼び出しから `--fail-with-body` を外し、HTTP 400応答本文を保持するようにした。
- `access_token` が空の場合に `error` と `error_description` をstderrへ出すようにした。
- Secret値はログへ出さない。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/16-show-oauth-token-error/0-ticket-show-oauth-token-error.md`
- `.github/workflows/release.yml`

## 検証結果

### 実行したコマンド

- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `ruby -e 'require "yaml"; ARGV.each { |f| YAML.load_file(f); puts f }' .github/workflows/*.yml`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

### 結果

- `npm run verify` は成功した。
- `npm run clean` は成功した。
- `extension.zip` が削除されていることを確認した。
- workflow YAMLの読み込みに成功した。
- 空白確認に成功した。

## 完了条件の確認

- [x] token取得失敗時にGoogleのOAuth error種別をログで確認できる
- [x] Secret値はログへ出さない
- [x] `npm run verify` が通る
- [x] workflow YAMLの読み込みに成功する

## 未完了事項

- push後、Release workflowを再実行して実際のOAuth error種別を確認する。
