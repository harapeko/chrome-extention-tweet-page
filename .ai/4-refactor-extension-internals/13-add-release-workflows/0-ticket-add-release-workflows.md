# Ticket: Add Release Workflows

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

13: Chrome Web Storeリリースworkflowを追加する

## 目的

初回公開済みのChrome Web Store itemに対して、GitHub Actionsから検証、zip生成、upload、publishを行える入口を追加する。

## 参照資料

- 要求のSOT: ユーザー指示「ID: fbegmddnoecjokdieeglakhganieihll」
- 現在状態: `package.json`, `scripts/build-zip.sh`, `extension/manifest.json`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 外部根拠:
  - Chrome Web Store API: Use the Chrome Web Store API
  - Chrome Web Store API V2: media.upload
  - Chrome Web Store API V2: publishers.items.publish

## 前提

- Chrome Web Storeの初回公開は完了済み。
- item IDは `fbegmddnoecjokdieeglakhganieihll`。
- Chrome Web Store API V2ではpublisher IDが必要。
- OAuth secretsはGitHub Secretsで渡す。
- 生成zipはコミットしない。

## 対象範囲

- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `README.md`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- manifest versionの更新
- 新機能追加
- UI見た目変更
- 依存関係追加
- 生成zipのコミット
- Secret値の保存

## 実行内容

- push/PRでverifyとartifact生成を行うCI workflowを追加する。
- tagまたは手動実行でChrome Web Storeへupload/publishするrelease workflowを追加する。
- release workflowは公式API V2のupload/publish endpointを使う。
- READMEに必要Secretsとリリース手順を追記する。

## 変更してよい範囲

- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `README.md`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/13-add-release-workflows/0-ticket-add-release-workflows.md`

## 変更してはいけない範囲

- `extension/`
- `package.json`
- `package-lock.json`
- `scripts/build-zip.sh`
- 依存関係
- 生成zip

## 完了条件

- [ ] CI workflowがverifyとartifact生成を行う
- [ ] Release workflowがChrome Web Store API V2 upload/publish endpointを使う
- [ ] item IDがworkflowに設定されている
- [ ] READMEに必要Secretsとリリース手順がある
- [ ] `npm run verify` が通る
- [ ] 生成zipをコミットしていない

## 検証方法

- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `GIT_CONFIG_GLOBAL=/dev/null git status --short --ignored`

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

- `.github/workflows/ci.yml` を追加した。
- CI workflowで `npm ci`, `npm run verify`, `extension.zip` artifact保存を行うようにした。
- `.github/workflows/release.yml` を追加した。
- Release workflowで `npm ci`, `npm run verify`, artifact保存、OAuth access token取得、Chrome Web Store API V2 upload、publishを行うようにした。
- item ID `fbegmddnoecjokdieeglakhganieihll` をworkflowへ設定した。
- release jobに `chrome-web-store` environmentを設定した。
- READMEに必要Secrets、tag release、手動workflow実行手順を追記した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/13-add-release-workflows/0-ticket-add-release-workflows.md`
- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `README.md`

## 検証結果

### 実行したコマンド

- `npm run verify`
- `npm run clean`
- `test ! -f extension.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `which actionlint || true`

### 結果

- `npm run verify` は成功した。
- `npm run clean` は成功した。
- `extension.zip` が削除されていることを確認した。
- 空白確認に成功した。
- ローカルに `actionlint` はなかったため、workflow実行そのものはGitHub Actions上で確認する。

## 完了条件の確認

- [x] CI workflowがverifyとartifact生成を行う
- [x] Release workflowがChrome Web Store API V2 upload/publish endpointを使う
- [x] item IDがworkflowに設定されている
- [x] READMEに必要Secretsとリリース手順がある
- [x] `npm run verify` が通る
- [x] 生成zipをコミットしていない

## 未完了事項

- GitHub Secretsは未登録。リポジトリ設定で登録が必要。
- GitHub environment `chrome-web-store` のrequired reviewers設定は未実施。リポジトリ設定で必要に応じて設定する。

## 発見した問題

- Chrome Web Store API V2のupload/publishにはpublisher IDが必要。workflowでは `CHROME_PUBLISHER_ID` Secretとして扱う。

## Ticket外として見送った事項

- OAuth refresh tokenの取得。これはGoogle OAuth Playgroundまたは同等手段で人間が実施する。
- service account方式。公式で選択肢はあるが、まずOAuth refresh token方式で実装した。
- manifest version自動更新。

## 次に必要なTicket

- GitHub Secrets登録後、手動workflowでuploadのみを試すTicket。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
