# Ticket: Include Options Css In Zip

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Improve Options Page Appearance

## 対象Mission

improve-options-page-layout

## 目的

追加した `options.css` が配布用ZIPにも含まれるように、ZIP生成スクリプトを更新する。

## 参照資料

- 要求のSOT:
  - `.ai/2-improve-options-page-appearance/0-grand-order/grand-order.md`
- 現在状態:
  - `tweet_page/options.html`
  - `tweet_page/options.css`
  - `scripts/build-zip.sh`
- Grand Order:
  - `.ai/2-improve-options-page-appearance/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/0-ticket-improve-options-page-layout.md`

## 前提

- `tweet_page/options.html` は `options.css` を読み込む。
- `tweet_page.zip` は生成物でありGit管理しない。
- `scripts/build-zip.sh` が配布用ZIPの生成手順である。

## 対象範囲

- `scripts/build-zip.sh`
- このTicketの実行後ログ

## 対象外

- `tweet_page/options.html`
- `tweet_page/options.css`
- `tweet_page/options.js`
- `tweet_page.zip` のGit管理
- 外部ライブラリ追加

## 実行内容

1. `scripts/build-zip.sh` のZIP対象に `options.css` を追加する。
2. スクリプトでZIPを再生成する。
3. 生成されたZIPに `options.css` が含まれることを確認する。
4. 生成されたZIPがGitで無視されることを確認する。

## 変更してよい範囲

- `scripts/build-zip.sh`
- `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/1-ticket-include-options-css-in-zip.md`

## 変更してはいけない範囲

- `tweet_page/`
- `tweet_page.zip` のGit追跡状態
- `.ai/_templates/`

## 完了条件

- [ ] `scripts/build-zip.sh` が `options.css` をZIPに含める。
- [ ] `scripts/build-zip.sh` が正常終了する。
- [ ] `tweet_page.zip` に `options.css` が含まれる。
- [ ] `tweet_page.zip` はGitで無視される。

## 検証方法

- `scripts/build-zip.sh`
- `unzip -l tweet_page.zip`
- `git status --short --ignored`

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

- `scripts/build-zip.sh` のZIP対象に `options.css` を追加した。
- `scripts/build-zip.sh` を実行した。
- 生成された `tweet_page.zip` に `options.css` が含まれることを確認した。
- `tweet_page.zip` がGitで無視されることを確認した。

## 変更ファイル

- `scripts/build-zip.sh`
- `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/1-ticket-include-options-css-in-zip.md`

## 検証結果

### 実行したコマンド

```sh
scripts/build-zip.sh
unzip -l tweet_page.zip
git status --short --ignored
git check-ignore -v tweet_page.zip
git ls-files tweet_page.zip
```

### 結果

- `scripts/build-zip.sh` は正常終了した。
- 生成された `tweet_page.zip` は9ファイル構成。
- `tweet_page.zip` に `options.css` が含まれる。
- `git check-ignore -v tweet_page.zip` により、`.gitignore` の `/tweet_page.zip` で無視されていることを確認した。
- `git ls-files tweet_page.zip` の出力は空。

## 完了条件の確認

- [x] `scripts/build-zip.sh` が `options.css` をZIPに含める。
- [x] `scripts/build-zip.sh` が正常終了する。
- [x] `tweet_page.zip` に `options.css` が含まれる。
- [x] `tweet_page.zip` はGitで無視される。

## 未完了事項

- なし。

## 発見した問題

- なし。

## Ticket外として見送った事項

- `tweet_page/` 配下の追加変更。
- `tweet_page.zip` のGit管理。

## 次に必要なTicket

- なし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
