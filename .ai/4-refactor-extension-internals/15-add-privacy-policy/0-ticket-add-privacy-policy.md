# Ticket: Add Privacy Policy

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

15: Chrome Web Store向けPrivacy Policyを追加する

## 目的

Chrome Web Store Developer DashboardのPrivacy Policy URL欄に設定できる公開文書を追加する。

## 参照資料

- 要求のSOT: ユーザー指示「go」
- Chrome Web Store Developer Dashboardの拒否理由: プライバシーポリシーリンクが使用できない
- 現在状態: `extension/manifest.json`, `extension/background/tweet.js`, `extension/settings/storage.js`
- 外部根拠:
  - Chrome Web Store Program Policies
  - Chrome Web Store Privacy Policies

## 前提

- 拡張機能の公開審査は、Developer Dashboard上のmetadata要件で止まっている。
- 拡張機能はユーザー操作時にactive tabのtitleとURLをTwitter投稿画面へ渡す。
- 拡張機能はprefix設定をChrome storageへ保存する。
- 開発者運用のサーバー、analytics、広告、trackingは使っていない。

## 対象範囲

- `PRIVACY.md`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- `extension/`
- workflow
- package version
- README
- Dashboardの手作業入力

## 実行内容

- リポジトリルートに `PRIVACY.md` を追加する。
- Chrome Web Store上で設定する公開URLとして使える内容にする。
- 実装から確認できるデータ利用だけを書く。

## 変更してよい範囲

- `PRIVACY.md`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/15-add-privacy-policy/0-ticket-add-privacy-policy.md`

## 変更してはいけない範囲

- `extension/`
- `package.json`
- `package-lock.json`
- `.github/workflows/`
- 生成zip

## 完了条件

- [ ] `PRIVACY.md` がある
- [ ] 開発者が個人情報を収集しないことを明記している
- [ ] ユーザー操作時にtitleとURLをTwitter投稿画面へ渡すことを明記している
- [ ] prefix設定をChrome storageへ保存することを明記している
- [ ] analytics、広告、tracking、remote code、開発者サーバーを使わないことを明記している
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

- `PRIVACY.md` を追加した。
- 実装から確認できる範囲で、title/URLの利用、prefix設定の保存、開発者による収集なしを記載した。
- Developer DashboardのPrivacy Policy URL欄に設定できる公開文書として用意した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/15-add-privacy-policy/0-ticket-add-privacy-policy.md`
- `PRIVACY.md`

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

- [x] `PRIVACY.md` がある
- [x] 開発者が個人情報を収集しないことを明記している
- [x] ユーザー操作時にtitleとURLをTwitter投稿画面へ渡すことを明記している
- [x] prefix設定をChrome storageへ保存することを明記している
- [x] analytics、広告、tracking、remote code、開発者サーバーを使わないことを明記している
- [x] `npm run verify` が通る

## 未完了事項

- GitHubへpush後、Developer DashboardのPrivacy Policy URL欄へ公開URLを設定する。
