# Ticket: Implement Amazon Associate Links

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、設定を確認すること。

## 対象Grand Order

5: Amazon Associate Link Experiment

## 対象Mission

1: 実現可能性を調査し、安全な生成方式で実装する

## 目的

Amazon.co.jpの商品ページを共有するとき、設定に応じてアソシエイトリンクを使えるようにする。

## 参照資料

- 要求のSOT: ユーザー指示「設定画面にamazonサイトではアフィリンク取得を使うかオンオフする実験機能を追加」
- 現在状態: `extension/manifest.json`, `extension/background/tweet.js`, `extension/options/`, `extension/settings/storage.js`
- 外部根拠:
  - Amazon.co.jp アソシエイト・ツールバーのヘルプ
  - Amazon.co.jpの特定の商品へのシンプルなテキストリンク形式
  - Product Advertising APIのアクセスキー管理
  - Chrome Extensions scripting API

## 前提

- SiteStripeのショートリンク取得はUI操作とクリップボード依存になりやすい。
- Amazon.co.jp公式ヘルプに、ASINとアソシエイトIDを使うシンプルリンク形式がある。
- 現在の拡張機能はactive tabのtitle/url、context menu、storageだけで共有できている。

## 対象範囲

- `extension/background/tweet.js`
- `extension/options/`
- `extension/settings/storage.js`
- `test/share.test.js`
- `PRIVACY.md`
- `.ai/5-amazon-associate-link-experiment/`

## 対象外

- SiteStripe UIの自動操作
- クリップボード読み取り
- PA-API連携
- Amazon.co.jp以外の国のAmazon対応
- 新しい権限追加
- package version更新

## 実行内容

- 設定にAmazon.co.jpアソシエイトリンクON/OFFとtracking IDを追加する。
- オプション画面に実験機能であること、日本のみで動作確認済みであることを表示する。
- Amazon.co.jpの商品ページURLからASINを抽出し、公式シンプルリンク形式を生成する。
- 設定OFF、不正tracking ID、非Amazon.co.jp、非商品URLでは元URLを使う。
- URL生成のテストを追加する。

## 変更してよい範囲

- `extension/background/tweet.js`
- `extension/options/index.html`
- `extension/options/dom.js`
- `extension/options/main.js`
- `extension/options/style.css`
- `extension/settings/storage.js`
- `test/share.test.js`
- `.ai/5-amazon-associate-link-experiment/`

## 変更してはいけない範囲

- `.github/workflows/`
- `package.json`
- `package-lock.json`
- 生成zip

## 完了条件

- [ ] オプション画面にAmazon.co.jpアソシエイトリンク設定がある
- [ ] 日本のみで動作確認済みと画面に表示している
- [ ] 設定ONかつAmazon.co.jpの商品URLで、アソシエイトリンクを生成する
- [ ] 設定OFFでは元URLのまま共有する
- [ ] 追加権限がない
- [ ] `npm run verify` が通る

## 検証方法

- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

---

## 実行後ログ

> ここから下は実行後に追記する。
> 実行前の作業指示を、実行後に別目的へ書き換えないこと。

## 実施内容

- SiteStripe、PA-API、公式シンプルリンク形式を比較した。
- SiteStripe自動操作とPA-APIは今回の実装から外した。
- `amazonAssociateAvailable` と `amazonAssociateTag` を設定に追加した。
- オプション画面に実験機能表示とtracking ID入力欄を追加した。
- Amazon.co.jpの `dp` と `gp/product` URLからASINを抽出する処理を追加した。
- 公式シンプルリンク形式でアソシエイトリンクを生成する処理を追加した。
- URL生成のテストを追加した。
- `PRIVACY.md` の保存設定説明にAmazon.co.jp Associate tracking IDを追加した。

## 変更ファイル

- `.ai/5-amazon-associate-link-experiment/0-grand-order/grand-order.md`
- `.ai/5-amazon-associate-link-experiment/1-implement-amazon-associate-links/0-ticket-implement-amazon-associate-links.md`
- `extension/background/tweet.js`
- `extension/options/dom.js`
- `extension/options/index.html`
- `extension/options/main.js`
- `extension/options/style.css`
- `extension/settings/storage.js`
- `PRIVACY.md`
- `test/share.test.js`

## 検証結果

### 実行したコマンド

- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

### 結果

- `npm run verify` は成功した。
- `npm run clean` は成功した。
- `extension.zip` が削除されていることを確認した。
- 空白確認に成功した。

## 完了条件の確認

- [x] オプション画面にAmazon.co.jpアソシエイトリンク設定がある
- [x] 日本のみで動作確認済みと画面に表示している
- [x] 設定ONかつAmazon.co.jpの商品URLで、アソシエイトリンクを生成する
- [x] 設定OFFでは元URLのまま共有する
- [x] 追加権限がない
- [x] `npm run verify` が通る

## 未完了事項

- Chrome上でAmazon.co.jp商品ページを使った手動確認は未実施。
