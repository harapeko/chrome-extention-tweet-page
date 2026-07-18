# Ticket: Update GitHub Actions Node 24

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

14: GitHub ActionsのNode 20警告へ対応する

## 目的

GitHub Actions上で出たNode.js 20 runtime警告を解消する。

## 参照資料

- 要求のSOT: ユーザー指示「go」
- 現在状態: `.github/workflows/ci.yml`, `.github/workflows/release.yml`
- 外部根拠:
  - `actions/checkout` v5 release
  - `actions/setup-node` v5 release
  - `actions/upload-artifact` v6 release

## 前提

- CI自体は成功している。
- 今回の対象はGitHub Actionsの警告解消であり、拡張機能の挙動は変更しない。
- Chrome Web Storeのupload/publish手順は変更しない。

## 対象範囲

- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- `extension/`
- `package.json`
- `package-lock.json`
- Chrome Web Store APIの呼び出し内容
- Secrets
- 生成zip

## 実行内容

- `actions/checkout` をNode 24対応版へ更新する。
- `actions/setup-node` をNode 24対応版へ更新する。
- `actions/upload-artifact` をNode 24対応版へ更新する。
- CIとRelease workflowの実行Nodeを `24` にする。

## 変更してよい範囲

- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/14-update-github-actions-node24/0-ticket-update-github-actions-node24.md`

## 変更してはいけない範囲

- `extension/`
- `package.json`
- `package-lock.json`
- `scripts/`
- 生成zip

## 完了条件

- [ ] CI workflowでNode 20 runtimeの公式Actionを使っていない
- [ ] Release workflowでNode 20 runtimeの公式Actionを使っていない
- [ ] `npm run verify` が通る
- [ ] 生成zipをコミットしていない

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

- `actions/checkout@v4` を `actions/checkout@v5` へ更新した。
- `actions/setup-node@v4` を `actions/setup-node@v5` へ更新した。
- `actions/upload-artifact@v4` を `actions/upload-artifact@v6` へ更新した。
- CIとRelease workflowの `node-version` を `24` にした。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/14-update-github-actions-node24/0-ticket-update-github-actions-node24.md`
- `.github/workflows/ci.yml`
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

- [x] CI workflowでNode 20 runtimeの公式Actionを使っていない
- [x] Release workflowでNode 20 runtimeの公式Actionを使っていない
- [x] `npm run verify` が通る
- [x] 生成zipをコミットしていない

## 未完了事項

- GitHub Actions上の警告消滅は、push後のCIで確認する。
