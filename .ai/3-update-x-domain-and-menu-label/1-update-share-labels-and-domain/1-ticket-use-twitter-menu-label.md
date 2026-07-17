# Ticket: Use Twitter Menu Label

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Update X Domain And Menu Label

## 対象Mission

update-share-labels-and-domain

## 目的

投稿先URLは `x.com` のまま、ユーザーに見えるコンテキストメニュー名はTwitter表記にする。

## 参照資料

- 要求のSOT:
  - ユーザー指摘: Twitterをリスペクトしているため、Xの名前を使いたくない。
- 現在状態:
  - `tweet_page/main.js`
- Grand Order:
  - `.ai/3-update-x-domain-and-menu-label/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/3-update-x-domain-and-menu-label/1-update-share-labels-and-domain/0-ticket-update-share-labels-and-domain.md`

## 前提

- 投稿URLは `https://x.com/intent/tweet` に更新済み。
- 現在のコンテキストメニュー名は `Share page on X`。

## 対象範囲

- `tweet_page/main.js`
- このTicketの実行後ログ

## 対象外

- 投稿URLの変更
- 投稿本文の組み立て変更
- オプション機能の変更
- 依存関係追加

## 実行内容

1. コンテキストメニュー名を `Share page on Twitter` に変更する。
2. 投稿URLが `https://x.com/intent/tweet` のままであることを確認する。
3. `tweet_page/main.js` の構文確認を行う。

## 変更してよい範囲

- `tweet_page/main.js`
- `.ai/3-update-x-domain-and-menu-label/1-update-share-labels-and-domain/1-ticket-use-twitter-menu-label.md`

## 変更してはいけない範囲

- `tweet_page/options.html`
- `tweet_page/options.css`
- `tweet_page/options.js`
- `tweet_page/manifest.json`
- `scripts/build-zip.sh`

## 完了条件

- [ ] コンテキストメニュー名が `Share page on Twitter` になっている。
- [ ] `Share page on X` が残っていない。
- [ ] 投稿URLが `https://x.com/intent/tweet` のままである。
- [ ] `tweet_page/main.js` に構文エラーがない。

## 検証方法

- `rg -n "Share page on Twitter|Share page on X|x.com/intent/tweet" tweet_page/main.js`
- `node --check tweet_page/main.js`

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

- `tweet_page/main.js` のコンテキストメニュー名を `Share page on Twitter` に変更した。
- 投稿URLが `https://x.com/intent/tweet` のままであることを確認した。
- 構文確認を行った。
- 追加指摘を受け、最終的なコンテキストメニュー名を `Tweet this page` に変更した。

## 変更ファイル

- `tweet_page/main.js`
- `.ai/3-update-x-domain-and-menu-label/1-update-share-labels-and-domain/1-ticket-use-twitter-menu-label.md`

## 検証結果

### 実行したコマンド

```sh
node --check tweet_page/main.js
rg -n "Share page on Twitter|Share page on X|x.com/intent/tweet" tweet_page/main.js
sed -n '1,60p' tweet_page/main.js
node --check tweet_page/main.js
rg -n "Tweet this page|Share page on Twitter|Share page on X|x.com/intent/tweet" tweet_page/main.js
```

### 結果

- `node --check tweet_page/main.js` は成功した。
- `Share page on Twitter` が存在する。
- `Share page on X` は残っていない。
- 投稿URLは `https://x.com/intent/tweet` のまま。
- 追加修正後、`Tweet this page` が存在する。
- 追加修正後、`Share page on Twitter` と `Share page on X` は残っていない。
- 追加修正後も投稿URLは `https://x.com/intent/tweet` のまま。

## 完了条件の確認

- [x] コンテキストメニュー名が `Tweet this page` になっている。
- [x] `Share page on X` が残っていない。
- [x] 投稿URLが `https://x.com/intent/tweet` のままである。
- [x] `tweet_page/main.js` に構文エラーがない。

## 未完了事項

- なし。

## 発見した問題

- なし。

## Ticket外として見送った事項

- 投稿URLの変更。
- 投稿本文の組み立て変更。
- オプション画面変更。

## 次に必要なTicket

- なし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
