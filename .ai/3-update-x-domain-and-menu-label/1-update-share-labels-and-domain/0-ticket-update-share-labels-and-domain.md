# Ticket: Update Share Labels And Domain

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Update X Domain And Menu Label

## 対象Mission

update-share-labels-and-domain

## 目的

`tweet_page/main.js` の投稿先ドメインを `x.com` に更新し、コンテキストメニュー名を改善する。

## 参照資料

- 要求のSOT:
  - ユーザー指示: `X/Twitterドメインを x.com に更新`
  - ユーザー指示: `コンテキストメニュー名を改善`
- 現在状態:
  - `tweet_page/main.js`
- Grand Order:
  - `.ai/3-update-x-domain-and-menu-label/0-grand-order/grand-order.md`
- 過去Ticket:
  - なし

## 前提

- 現在の投稿URLは `https://twitter.com/intent/tweet`。
- 現在のコンテキストメニュー名は `tweet current page`。

## 対象範囲

- `tweet_page/main.js`
- このTicketの実行後ログ

## 対象外

- 投稿本文の組み立て変更
- オプション機能の変更
- 選択テキスト共有
- 依存関係追加

## 実行内容

1. コンテキストメニュー名を `Share page on X` に変更する。
2. 投稿URLを `https://x.com/intent/tweet` に変更する。
3. `tweet_page/main.js` の構文確認を行う。
4. 変更後の文字列を確認する。

## 変更してよい範囲

- `tweet_page/main.js`
- `.ai/3-update-x-domain-and-menu-label/1-update-share-labels-and-domain/0-ticket-update-share-labels-and-domain.md`

## 変更してはいけない範囲

- `tweet_page/options.html`
- `tweet_page/options.css`
- `tweet_page/options.js`
- `tweet_page/manifest.json`
- `scripts/build-zip.sh`

## 完了条件

- [ ] コンテキストメニュー名が `Share page on X` になっている。
- [ ] 投稿URLが `https://x.com/intent/tweet` になっている。
- [ ] `https://twitter.com/intent/tweet` が残っていない。
- [ ] `tweet_page/main.js` に構文エラーがない。

## 検証方法

- `rg -n "twitter.com|x.com|Share page on X|tweet current page" tweet_page/main.js`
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

- `tweet_page/main.js` のコンテキストメニュー名を `Share page on X` に変更した。
- Tweet投稿URLを `https://x.com/intent/tweet` に変更した。
- 構文確認を行った。
- 変更後の文字列を確認した。

## 変更ファイル

- `tweet_page/main.js`
- `.ai/3-update-x-domain-and-menu-label/1-update-share-labels-and-domain/0-ticket-update-share-labels-and-domain.md`

## 検証結果

### 実行したコマンド

```sh
node --check tweet_page/main.js
rg -n "twitter.com|x.com|Share page on X|tweet current page" tweet_page/main.js
sed -n '1,120p' tweet_page/main.js
```

### 結果

- `node --check tweet_page/main.js` は成功した。
- `Share page on X` が存在する。
- `https://x.com/intent/tweet` が存在する。
- `twitter.com` は残っていない。
- `tweet current page` は残っていない。

## 完了条件の確認

- [x] コンテキストメニュー名が `Share page on X` になっている。
- [x] 投稿URLが `https://x.com/intent/tweet` になっている。
- [x] `https://twitter.com/intent/tweet` が残っていない。
- [x] `tweet_page/main.js` に構文エラーがない。

## 未完了事項

- Chrome上のクリック動作確認は未実施。

## 発見した問題

- なし。

## Ticket外として見送った事項

- 投稿本文の組み立て変更。
- 選択テキスト共有。
- オプション画面変更。

## 次に必要なTicket

- Chromeで必要に応じて手動確認する。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
