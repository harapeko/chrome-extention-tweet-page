# Ticket: Document Local Load Path

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Restore Chrome Extension Manifest Compatibility

## 対象Mission

verify-share-and-options-flow

## 目的

Chromeでローカル確認するときに、`scripts/` ではなく `tweet_page/` を読み込むことをREADMEに明記する。

## 参照資料

- 要求のSOT:
  - ユーザー報告: `scripts/` を読み込むと「マニフェスト ファイルが見つからないか読み取れません」と表示される。
- 現在状態:
  - `README.md`
  - `tweet_page/manifest.json`
  - `scripts/build-zip.sh`
- Grand Order:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/3-verify-share-and-options-flow/0-ticket-verify-share-and-options-flow.md`

## 前提

- Chromeの「パッケージ化されていない拡張機能を読み込む」は、`manifest.json` が直下にあるディレクトリを選ぶ必要がある。
- このリポジトリでは `tweet_page/manifest.json` が拡張機能のmanifestである。
- `scripts/` は生成スクリプト置き場であり、拡張機能ルートではない。

## 対象範囲

- `README.md`
- このTicketの実行後ログ

## 対象外

- `tweet_page/`
- `scripts/build-zip.sh`
- `tweet_page.zip`
- Chrome Web Storeへのリリース

## 実行内容

1. READMEにローカル読み込み手順を追加する。
2. 読み込むディレクトリが `tweet_page/` であることを明記する。
3. `scripts/` を選ぶとmanifestエラーになることを明記する。
4. ZIP生成は `scripts/build-zip.sh` で行うことを明記する。

## 変更してよい範囲

- `README.md`
- `.ai/1-restore-chrome-extension-manifest-compatibility/3-verify-share-and-options-flow/1-ticket-document-local-load-path.md`

## 変更してはいけない範囲

- `tweet_page/`
- `scripts/build-zip.sh`
- `tweet_page.zip`
- `.ai/_templates/`

## 完了条件

- [ ] READMEにローカル読み込み手順がある。
- [ ] READMEに選択すべきディレクトリとして `tweet_page/` が書かれている。
- [ ] READMEに `scripts/` は読み込み対象ではないことが書かれている。
- [ ] READMEにZIP生成手順がある。

## 検証方法

- `sed -n '1,220p' README.md`
- `test -f tweet_page/manifest.json`
- `test ! -f scripts/manifest.json`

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

- READMEにローカル読み込み手順を追加した。
- Chromeで選ぶディレクトリが `tweet_page/` であることを明記した。
- `scripts/` は拡張機能ルートではないことを明記した。
- ZIP生成は `scripts/build-zip.sh` で行うことを明記した。

## 変更ファイル

- `README.md`
- `.ai/1-restore-chrome-extension-manifest-compatibility/3-verify-share-and-options-flow/1-ticket-document-local-load-path.md`

## 検証結果

### 実行したコマンド

```sh
sed -n '1,220p' README.md
test -f tweet_page/manifest.json && echo 'tweet_page manifest exists'
test ! -f scripts/manifest.json && echo 'scripts manifest absent'
```

### 結果

- READMEにローカル読み込み手順がある。
- READMEに `/Users/harapeko/hobby/chrome-extention-tweet-page/tweet_page` が記載されている。
- `tweet_page/manifest.json` は存在する。
- `scripts/manifest.json` は存在しない。
- READMEに `scripts/` は拡張機能ルートではないことを記載した。
- READMEに `scripts/build-zip.sh` によるZIP生成手順がある。

## 完了条件の確認

- [x] READMEにローカル読み込み手順がある。
- [x] READMEに選択すべきディレクトリとして `tweet_page/` が書かれている。
- [x] READMEに `scripts/` は読み込み対象ではないことが書かれている。
- [x] READMEにZIP生成手順がある。

## 未完了事項

- なし。

## 発見した問題

- `scripts/` に `manifest.json` は存在しないため、Chromeで読み込む対象として不適切。

## Ticket外として見送った事項

- `tweet_page/` の変更。
- Chrome画面上での再確認。

## 次に必要なTicket

- 既存のChrome UI検証を続行する。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
