# Ticket: Remove Generated Zip From Git

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Restore Chrome Extension Manifest Compatibility

## 対象Mission

restore-extension-loadability

## 目的

生成物である `tweet_page.zip` をGit管理から外し、再現可能な生成手順をリポジトリに置く。

## 参照資料

- 要求のSOT:
  - ユーザー指摘: ZIPを手作業で生成してコミットしない。生成物ではなく生成手順を管理する。
- 現在状態:
  - `tweet_page.zip`
  - `.gitignore`
  - `tweet_page/`
- Grand Order:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/0-ticket-restore-loadability.md`

## 前提

- `tweet_page.zip` は生成物である。
- 直前のコミットでは `tweet_page.zip` を再生成してコミットしている。
- 生成物を直接管理するより、生成手順を管理する方が後戻りと再現性に優れる。

## 対象範囲

- `tweet_page.zip` のGit追跡状態
- `.gitignore`
- ZIP生成スクリプト
- このTicketの実行後ログ

## 対象外

- `tweet_page/manifest.json` の変更
- `tweet_page/main.js` の変更
- `tweet_page/options.html` / `tweet_page/options.js` の変更
- アイコン画像の変更
- Chrome動作確認
- Grand Order本文の完了条件変更

## 実行内容

1. `tweet_page.zip` をGit管理から外す。
2. `.gitignore` に `tweet_page.zip` を追加する。
3. `tweet_page.zip` を再生成するスクリプトを追加する。
4. スクリプトでZIPを再生成できることを確認する。
5. 再生成されたZIPがGitの追跡対象にならないことを確認する。

## 変更してよい範囲

- `.gitignore`
- `scripts/build-zip.sh`
- `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/1-ticket-remove-generated-zip.md`
- `tweet_page.zip` のGit追跡状態

## 変更してはいけない範囲

- `tweet_page/`
- `README.md`
- `AGENTS.md`
- `.ai/_templates/`

## 完了条件

- [ ] `tweet_page.zip` がGitの追跡対象から外れている。
- [ ] `.gitignore` に `tweet_page.zip` が含まれている。
- [ ] ZIP生成スクリプトが存在する。
- [ ] ZIP生成スクリプトで `tweet_page.zip` を作成できる。
- [ ] 作成された `tweet_page.zip` がGitで無視される。

## 検証方法

- `git rm --cached tweet_page.zip`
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

- `tweet_page.zip` をGitのインデックスから外した。
- `.gitignore` に `/tweet_page.zip` を追加した。
- `scripts/build-zip.sh` を追加した。
- `scripts/build-zip.sh` に実行権限を付与した。
- `scripts/build-zip.sh` で `tweet_page.zip` を再生成した。
- 再生成された `tweet_page.zip` の内容を確認した。
- 再生成された `tweet_page.zip` がGitで無視されることを確認した。

## 変更ファイル

- `.gitignore`
- `scripts/build-zip.sh`
- `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/1-ticket-remove-generated-zip.md`
- `tweet_page.zip` のGit追跡状態

## 検証結果

### 実行したコマンド

```sh
chmod +x scripts/build-zip.sh
git rm --cached tweet_page.zip
scripts/build-zip.sh
unzip -l tweet_page.zip
git status --short --ignored
git ls-files tweet_page.zip
test -x scripts/build-zip.sh && echo executable
sed -n '1,220p' scripts/build-zip.sh
```

### 結果

- `git rm --cached tweet_page.zip` により、`tweet_page.zip` はインデックスから外れた。
- `scripts/build-zip.sh` は正常終了した。
- 再生成されたZIPは8ファイル構成。
- ZIPルートに `manifest.json`, `main.js`, `options.html`, `options.js`, `icons/` が存在する。
- `git status --short --ignored` で `tweet_page.zip` は `!! tweet_page.zip` と表示され、無視対象になっている。
- `git ls-files tweet_page.zip` の出力は空。
- `scripts/build-zip.sh` は実行可能。

## 完了条件の確認

- [x] `tweet_page.zip` がGitの追跡対象から外れている。
- [x] `.gitignore` に `tweet_page.zip` が含まれている。
- [x] ZIP生成スクリプトが存在する。
- [x] ZIP生成スクリプトで `tweet_page.zip` を作成できる。
- [x] 作成された `tweet_page.zip` がGitで無視される。

## 未完了事項

- なし。

## 発見した問題

- 直前のTicketでは生成物の `tweet_page.zip` を直接コミットしていた。生成手順が管理されていなかったため、後戻りと再現性の観点で不適切だった。

## Ticket外として見送った事項

- `tweet_page/` 配下の実装変更。
- Chrome画面上での動作確認。

## 次に必要なTicket

- 既存の `verify-share-and-options-flow` Ticketを実行する。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
