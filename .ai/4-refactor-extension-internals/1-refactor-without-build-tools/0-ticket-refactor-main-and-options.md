# Ticket: Refactor Main And Options Without Build Tools

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

1: 投稿処理とオプション処理をビルドなしで整理する

## 目的

既存の外部仕様を変えず、`main.js` と `options.js` を読みやすく保守しやすい構造へ整理する。

## 参照資料

- 要求のSOT: ユーザー指示「ビルドなしで保守しやすい構造に寄せる」
- 現在状態: `tweet_page/main.js`, `tweet_page/options.js`, `tweet_page/manifest.json`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: なし

## 前提

- 現在の拡張機能はManifest V3で動作する。
- コンテキストメニュー名は `Tweet this page` のままにする。
- 投稿先URLは `https://x.com/intent/tweet` のままにする。
- prefix、ページタイトル、ページURLを投稿文に含める既存動作は維持する。

## 対象範囲

- `tweet_page/main.js`
- `tweet_page/options.js`
- このTicketの実行後ログ

## 対象外

- 新機能追加
- URLクリーン
- 選択テキスト引用
- UI見た目変更
- manifest変更
- build script変更
- 依存関係追加
- lint、formatter、git hooks、TypeScript、SASS、bundler導入

## 実行内容

- `main.js` の定数、投稿文生成、投稿URL生成、popup生成、storage取得を分ける。
- 投稿文は生文字列で組み立て、投稿Intent URLを作る最後の段階でエンコードする。
- `options.js` のDOM取得、保存、復元、ステータス表示を分ける。
- 命名をcamelCaseへ寄せる。

## 変更してよい範囲

- `tweet_page/main.js`
- `tweet_page/options.js`
- `.ai/4-refactor-extension-internals/1-refactor-without-build-tools/0-ticket-refactor-main-and-options.md`

## 変更してはいけない範囲

- `tweet_page/manifest.json`
- `tweet_page/options.html`
- `tweet_page/options.css`
- `scripts/build-zip.sh`
- `README.md`
- 画像、アイコン
- 依存関係、設定ファイル
- 生成zip

## 完了条件

- [ ] 外部仕様を変える新機能を追加していない
- [ ] `main.js` の投稿処理が責務ごとに分かれている
- [ ] `options.js` のDOM操作が責務ごとに分かれている
- [ ] `node --check` による構文確認が通る

## 検証方法

- `node --check tweet_page/main.js`
- `node --check tweet_page/options.js`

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

- `main.js` にメニューID、投稿Intent URL、popupサイズ、storage初期値の定数を追加した。
- `main.js` の投稿処理を `shareTweet`, `buildTweetText`, `buildTweetIntentUrl`, `openTweetWindow`, `getShareOptions` に分けた。
- 投稿文を生文字列で組み立て、投稿Intent URL作成時に `encodeURIComponent` する形へ整理した。
- `options.js` のDOM取得、保存、復元、ステータス表示を関数ごとに分けた。
- `options.js` の関数名と変数名をcamelCaseへ寄せた。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/1-refactor-without-build-tools/0-ticket-refactor-main-and-options.md`
- `tweet_page/main.js`
- `tweet_page/options.js`

## 検証結果

### 実行したコマンド

- `node --check tweet_page/main.js`
- `node --check tweet_page/options.js`

### 結果

- どちらも構文確認に成功した。

## 完了条件の確認

- [x] 外部仕様を変える新機能を追加していない
- [x] `main.js` の投稿処理が責務ごとに分かれている
- [x] `options.js` のDOM操作が責務ごとに分かれている
- [x] `node --check` による構文確認が通る

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- TypeScript、lint、formatter、git hooks、SASS、bundlerの導入。
- URLクリーン、選択テキスト引用などの新機能。
- UI見た目変更。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
