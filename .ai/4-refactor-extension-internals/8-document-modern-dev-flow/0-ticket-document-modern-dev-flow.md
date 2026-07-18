# Ticket: Document Modern Dev Flow

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

8: 開発コマンドとREADMEを整える

## 目的

型チェックとzip生成をnpm scriptsへ寄せた現在の開発手順を、READMEとpackage metadataに反映する。

## 参照資料

- 要求のSOT: ユーザー指示「go next」
- 現在状態: `package.json`, `README.md`, `scripts/build-zip.sh`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/4-refactor-extension-internals/7-add-js-typecheck-tooling/0-ticket-add-js-typecheck-tooling.md`

## 前提

- 外部仕様は変えない。
- プロダクトコードは変更しない。
- npm scriptsは前Missionで追加済み。

## 対象範囲

- `package.json`
- `README.md`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- `tweet_page/*.js`
- manifest変更
- UI見た目変更
- 新機能追加
- 依存関係追加
- 生成zipのコミット

## 実行内容

- `package.json` に説明、最低Nodeバージョン、filesを追加する。
- READMEに `npm install`, `npm run check`, `npm run build:zip`, `npm run verify` を追記する。
- 既存のローカル確認手順は残す。

## 変更してよい範囲

- `package.json`
- `README.md`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/8-document-modern-dev-flow/0-ticket-document-modern-dev-flow.md`

## 変更してはいけない範囲

- `tweet_page/`
- `scripts/build-zip.sh`
- `package-lock.json`
- `tsconfig.json`
- 画像、アイコン
- 生成zip

## 完了条件

- [ ] READMEに開発コマンドが書かれている
- [ ] READMEのzip生成手順がnpm scriptを案内している
- [ ] `package.json` に最低限のmetadataがある
- [ ] プロダクトコードを変更していない
- [ ] `npm run verify` が通る

## 検証方法

- `npm run verify`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --name-only`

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

- `package.json` にdescription、engines、filesを追加した。
- READMEに `npm install`, `npm run check`, `npm run verify` を追加した。
- ZIP生成手順を `npm run build:zip` に更新した。
- 既存のローカル確認手順は残した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/8-document-modern-dev-flow/0-ticket-document-modern-dev-flow.md`
- `README.md`
- `package.json`

## 検証結果

### 実行したコマンド

- `npm run verify`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --name-only`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

### 結果

- `npm run verify` は成功した。
- 変更ファイルが作業管理資料、README、package.jsonだけであることを確認した。
- 空白確認に成功した。

## 完了条件の確認

- [x] READMEに開発コマンドが書かれている
- [x] READMEのzip生成手順がnpm scriptを案内している
- [x] `package.json` に最低限のmetadataがある
- [x] プロダクトコードを変更していない
- [x] `npm run verify` が通る

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- lint、formatter、git hooksの導入。
- README全体の大きな再構成。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
