# Ticket: Verify Share And Options Flow

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Restore Chrome Extension Manifest Compatibility

## 対象Mission

verify-share-and-options-flow

## 目的

ChromeでTweet Page拡張機能を読み込み、共有操作とprefix設定が動作することを確認する。

## 参照資料

- 要求のSOT:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 現在状態:
  - `tweet_page/`
  - `tweet_page.zip`
- Grand Order:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/1-identify-disable-cause/0-ticket-identify-disable-cause.md`
  - `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/0-ticket-restore-loadability.md`

## 前提

- `tweet_page.zip` はZIPルートに `manifest.json` を持つ構造に再作成済み。
- Chromeの `--pack-extension` でmanifestエラーは出ていない。
- このTicketでは実ブラウザ上の動作確認を行う。

## 対象範囲

- Chromeでの拡張機能読み込み確認
- 拡張機能ボタンからのTweet投稿画面起動確認
- コンテキストメニューからのTweet投稿画面起動確認
- オプション画面でのprefix保存確認
- prefixがTweet本文に反映されることの確認

## 対象外

- プロダクトコードの修正
- `tweet_page.zip` の再作成
- UI変更
- ストア公開作業
- Tweet投稿の実送信

## 実行内容

1. Chromeの拡張機能管理画面で `tweet_page/` を読み込む。
2. 拡張機能が無効化されず、有効状態になることを確認する。
3. 任意のWebページで拡張機能ボタンを押し、Tweet投稿画面が開くことを確認する。
4. 任意のWebページでコンテキストメニューを開き、Tweet投稿画面が開くことを確認する。
5. オプション画面でprefixを保存する。
6. 再度Tweet投稿画面を開き、prefix、ページタイトル、URLが本文に含まれることを確認する。
7. 実行後ログに結果を記録する。

## 変更してよい範囲

- `.ai/1-restore-chrome-extension-manifest-compatibility/3-verify-share-and-options-flow/0-ticket-verify-share-and-options-flow.md`

## 変更してはいけない範囲

- `tweet_page/`
- `tweet_page.zip`
- `README.md`
- `AGENTS.md`
- `.ai/_templates/`
- Grand Order本文

## 完了条件

- [ ] Chromeで拡張機能を有効化できる。
- [ ] 拡張機能ボタンからTweet投稿画面を開ける。
- [ ] コンテキストメニューからTweet投稿画面を開ける。
- [ ] オプション画面でprefixを保存できる。
- [ ] Tweet本文にprefix、ページタイトル、URLが反映される。
- [ ] 検証できない項目がある場合は理由を記録している。

## 検証方法

- Chrome拡張機能管理画面での読み込み結果を確認する。
- Tweet投稿画面のURLまたは表示内容を確認する。
- オプション画面で保存後、再度共有操作を行う。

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

## 変更ファイル

## 検証結果

### 実行したコマンド

### 結果

## 完了条件の確認

- [ ] Chromeで拡張機能を有効化できる。
- [ ] 拡張機能ボタンからTweet投稿画面を開ける。
- [ ] コンテキストメニューからTweet投稿画面を開ける。
- [ ] オプション画面でprefixを保存できる。
- [ ] Tweet本文にprefix、ページタイトル、URLが反映される。
- [ ] 検証できない項目がある場合は理由を記録している。

## 未完了事項

## 発見した問題

## Ticket外として見送った事項

## 次に必要なTicket

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
