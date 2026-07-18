# Ticket: Add Biome Checks

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

4: Refactor Extension Internals

## 対象Mission

9: Biomeでformatterとlintを整備する

## 目的

JavaScript、CSS、HTML、JSONの書式と基本lintをBiomeで確認できるようにする。

## 参照資料

- 要求のSOT: ユーザー指示「next go」
- 現在状態: `package.json`, `tweet_page/`, `scripts/`
- Grand Order: `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/4-refactor-extension-internals/8-document-modern-dev-flow/0-ticket-document-modern-dev-flow.md`

## 前提

- TypeScript化は行わない。
- bundlerは導入しない。
- git hooksは導入しない。
- 外部仕様は変えない。

## 対象範囲

- `package.json`
- `package-lock.json`
- `biome.json`
- Biomeによる書式変更が必要な既存ファイル
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- このTicketの実行後ログ

## 対象外

- 新機能追加
- UI見た目変更
- manifestの意味変更
- TypeScript化
- bundler導入
- git hooks導入
- 生成zipのコミット

## 実行内容

- `@biomejs/biome` をdevDependencyに追加する。
- Biome設定を追加する。
- `package.json` に `format`, `lint`, `biome:check` を追加する。
- `check` にBiome checkを組み込む。
- 必要な自動整形を実行する。
- `npm run verify` を通す。

## 変更してよい範囲

- `package.json`
- `package-lock.json`
- `biome.json`
- `tweet_page/`
- `scripts/`
- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/9-add-biome-checks/0-ticket-add-biome-checks.md`

## 変更してはいけない範囲

- 画像、アイコン
- 生成zip
- `.idea/`
- `.DS_Store`

## 完了条件

- [ ] `npm run check` がBiomeを含めて通る
- [ ] `npm run verify` が通る
- [ ] Biome設定がある
- [ ] 自動整形後の差分が機能変更になっていない
- [ ] 生成zipをコミットしていない

## 検証方法

- `npm run format`
- `npm run check`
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

- `@biomejs/biome` をdevDependencyに追加した。
- `biome.json` を追加した。
- `package.json` に `format`, `lint`, `biome:check` を追加した。
- `check` scriptに `biome:check` を組み込んだ。
- `biome migrate --write` で設定の非推奨を解消した。
- `npm run format` と `npx biome check --write` で書式と安全なlint修正を反映した。

## 変更ファイル

- `.ai/4-refactor-extension-internals/0-grand-order/grand-order.md`
- `.ai/4-refactor-extension-internals/9-add-biome-checks/0-ticket-add-biome-checks.md`
- `biome.json`
- `package.json`
- `package-lock.json`
- `tweet_page/main.js`
- `tweet_page/manifest.json`
- `tweet_page/options.css`
- `tweet_page/options.js`
- `tweet_page/options_dom.js`

## 検証結果

### 実行したコマンド

- `npm install --save-dev --save-exact @biomejs/biome`
- `npx biome migrate --write`
- `npm run format`
- `npm run biome:check`
- `npx biome check --write`
- `npm run verify`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `GIT_CONFIG_GLOBAL=/dev/null git status --short --ignored`

### 結果

- `npm install` は成功し、脆弱性は0件だった。
- Biome設定は `preset: recommended` へ移行済み。
- `npm run verify` は成功した。
- 空白確認に成功した。
- 生成zipはignore対象のまま。

## 完了条件の確認

- [x] `npm run check` がBiomeを含めて通る
- [x] `npm run verify` が通る
- [x] Biome設定がある
- [x] 自動整形後の差分が機能変更になっていない
- [x] 生成zipをコミットしていない

## 未完了事項

- なし

## 発見した問題

- なし

## Ticket外として見送った事項

- git hooksの導入。
- TypeScript化。
- bundler導入。

## 次に必要なTicket

- 現時点ではなし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
