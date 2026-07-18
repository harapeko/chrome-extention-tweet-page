# Ticket: Security Audit And Permission Hardening

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

11: 脆弱性と権限を確認して対応する

## 目的

依存関係とChrome拡張権限を確認し、トレース可能な根拠で必要な対応だけを行う。

## 参照資料

- 要求のSOT: ユーザー指示「脆弱性がないか確認して対応」「トレース可能、比較に有効な根拠だけで説明できること」
- 現在状態: `package-lock.json`, `package.json`, `tweet_page/manifest.json`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 外部根拠:
  - Chrome Extensions activeTab documentation
  - Chrome Extensions tabs API documentation
  - Chrome Extensions contextMenus API documentation

## 前提

- 依存脆弱性は `npm audit --json` で確認する。
- 権限はChrome公式ドキュメントと現在のmanifest、現在のコード利用箇所を比較する。
- 新機能追加は行わない。

## 対象範囲

- `tweet_page/manifest.json`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- 依存関係追加
- UI見た目変更
- 新機能追加
- TypeScript化
- bundler導入
- 生成zipのコミット

## 実行内容

- `npm audit --json` を実行する。
- `npm ls --all` を実行する。
- `manifest.json` の権限と現在コードの利用箇所を確認する。
- `tabs` 権限を `activeTab` へ変更する。
- `npm run verify` を実行する。

## 変更してよい範囲

- `tweet_page/manifest.json`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/11-security-audit-and-permission-hardening/0-ticket-security-audit-and-permission-hardening.md`

## 変更してはいけない範囲

- `package.json`
- `package-lock.json`
- `tweet_page/*.js`
- `tweet_page/options.html`
- `tweet_page/options.css`
- `scripts/build-zip.sh`
- 画像、アイコン
- 生成zip

## 完了条件

- [ ] `npm audit` で脆弱性件数を確認している
- [ ] manifest権限を現在の利用箇所と比較している
- [ ] `tabs` 権限を `activeTab` へ下げている
- [ ] `npm run verify` が通る
- [ ] 生成zipをコミットしていない

## 検証方法

- `npm audit --json`
- `npm ls --all`
- `npm run verify`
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

- `npm audit --json` で依存関係の既知脆弱性を確認した。
- `npm ls --all` で依存ツリーを確認した。
- 現在コードのChrome API利用箇所を確認した。
- Chrome公式ドキュメントを確認し、`activeTab` がaction実行とcontext menu実行で一時的にURL/titleへアクセスできることを根拠に、`tabs` 権限を `activeTab` へ変更した。
- `contextMenus` と `storage` は現在コードで使っているため残した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/11-security-audit-and-permission-hardening/0-ticket-security-audit-and-permission-hardening.md`
- `tweet_page/manifest.json`

## 検証結果

### 実行したコマンド

- `npm audit --json`
- `npm ls --all`
- `rg -n "chrome\\.(tabs|contextMenus|storage|action|windows)|permissions|activeTab|tabs" tweet_page`
- `npm run verify`
- `npm run clean`
- `test ! -f tweet_page.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

### 結果

- `npm audit --json` の結果は `critical: 0`, `high: 0`, `moderate: 0`, `low: 0`, `info: 0`, `total: 0`。
- 依存ツリーは `@biomejs/biome@2.5.4`, `@types/chrome@0.0.316`, `@types/node@26.1.1`, `typescript@5.9.3` を確認した。
- 現在コードで `chrome.tabs` の直接利用はなかった。
- 現在コードで `chrome.contextMenus`, `chrome.storage`, `chrome.action`, `chrome.windows` を使っていることを確認した。
- `npm run verify` は成功した。
- `npm run clean` は成功し、`tweet_page.zip` は削除された。
- 空白確認に成功した。

## 完了条件の確認

- [x] `npm audit` で脆弱性件数を確認している
- [x] manifest権限を現在の利用箇所と比較している
- [x] `tabs` 権限を `activeTab` へ下げている
- [x] `npm run verify` が通る
- [x] 生成zipをコミットしていない

## 未完了事項

- なし

## 発見した問題

- 依存関係の既知脆弱性は見つからなかった。
- `tabs` 権限は現在の用途に対して広いため、`activeTab` へ下げた。

## Ticket外として見送った事項

- `contextMenus` 権限の削除。現在コードで右クリックメニュー作成とクリック検知に使っているため。
- `storage` 権限の削除。現在コードでprefix設定の保存と取得に使っているため。
- `windows` 権限の追加。`chrome.windows.create` は現在のmanifest権限に追加しなくても型チェックとverifyが通っており、このTicketでは権限追加を行わない。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
