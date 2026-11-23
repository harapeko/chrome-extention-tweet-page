# Ticket: バージョン1.1.0のリリースを準備する

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、設定を確認すること。

## 対象Grand Order

6: PDFの見出しを投稿タイトルに使う

## 対象Mission

2: バージョン1.1.0のリリースを準備する

## 目的

Amazonアソシエイトリンク実験機能とPDFタイトル取得を含む次版を、Chrome Web Storeへ送信できる状態にする。

## 参照資料

- 要求のSOT: ユーザー指示「リリース準備よろしく」
- 現在状態: `extension/manifest.json`, `README.md`, `.github/workflows/release.yml`
- Grand Order: `.ai/6-improve-pdf-title-detection/0-grand-order/grand-order.md`
- 過去Ticket: `.ai/6-improve-pdf-title-detection/1-extract-pdf-title/0-ticket-extract-pdf-title.md`

## 前提

- 現在公開中のバージョンは1.0.0である。
- 1.0.0以降の変更は後方互換性を壊さない機能追加である。
- tagのpushでRelease workflowがuploadとpublishを実行する。
- ローカルとリモートに既存tagはない。

## 対象範囲

- マニフェストのバージョンを1.1.0へ更新する。
- READMEのtag作成例を1.1.0へ更新する。
- 配布前検証とZIP内容確認を行う。

## 対象外

- コミット
- tag作成とpush
- Chrome Web Storeへのupload、publish、審査送信
- ストア掲載情報の変更
- 機能追加とリファクタリング

## 実行内容

- 変更内容をSemantic Versioning上のminor updateとして扱う。
- バージョン表記を1.1.0へ揃える。
- `npm run verify`で検査、テスト、ZIP生成を行う。
- ZIPに必要ファイルだけが含まれ、マニフェストが1.1.0であることを確認する。
- 検証後に生成ZIPを削除する。

## 変更してよい範囲

- `extension/manifest.json`
- `README.md`
- `.ai/6-improve-pdf-title-detection/`

## 変更してはいけない範囲

- 拡張機能の処理
- テストコード
- GitHub Actions
- 依存関係
- Gitのコミット、tag、リモート

## 完了条件

- [ ] マニフェストのバージョンが1.1.0である
- [ ] READMEのtag作成例が1.1.0である
- [ ] `npm run verify`が成功する
- [ ] 配布ZIPの内容とマニフェストを確認している
- [ ] 生成ZIPをGit管理対象に残していない

## 検証方法

- `npm run verify`
- `unzip -t extension.zip`
- `unzip -p extension.zip manifest.json`
- `npm run clean`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

## 実行時の注意

- 指示されていない周辺リファクタを行わない
- 現在の実装とTicketが矛盾する場合は、推測で進めず差分を報告する
- 要求のSOTと現在実装が矛盾する場合は、その差分を明示する
- 新たな作業が必要になっても、このTicketの範囲を勝手に拡張しない

---

## 実行後ログ

> ここから下は実行後に追記する。

## 実施内容

- マニフェストのバージョンを1.0.0から1.1.0へ更新した。
- READMEのtag作成例を1.1.0へ更新した。
- 検査、テスト、配布ZIP生成、ZIP内容確認を行った。
- ZIPから開発用ファイルを除外できていることを確認した。

## 変更ファイル

- `.ai/6-improve-pdf-title-detection/0-grand-order/grand-order.md`
- `.ai/6-improve-pdf-title-detection/2-prepare-release/0-ticket-prepare-1.1.0-release.md`
- `extension/manifest.json`
- `README.md`

## 検証結果

### 実行したコマンド

- `npm run verify`
- `unzip -t extension.zip`
- `unzip -p extension.zip manifest.json`
- `zipinfo -1 extension.zip`
- `wc -c extension.zip`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`
- `npm run clean`

### 結果

- 構文検査、JSDoc型検査、Biome checkが成功した。
- 16件のテストが成功した。
- 配布ZIPの整合性確認が成功した。
- ZIP内のマニフェストが1.1.0であることを確認した。
- ZIPは673,035バイトで、必要な25項目だけを含んでいた。
- `.DS_Store`、`node_modules`、`.git`、`.ai`、入れ子のZIPは含まれていなかった。
- 空白確認に成功した。

## 完了条件の確認

- [x] マニフェストのバージョンが1.1.0である
- [x] READMEのtag作成例が1.1.0である
- [x] `npm run verify`が成功する
- [x] 配布ZIPの内容とマニフェストを確認している
- [x] 生成ZIPをGit管理対象に残していない

## 未完了事項

- コミット、tag作成、push、Chrome Web Storeへの公開は対象外のため未実施。

## 発見した問題

- ローカルとリモートのどちらにも既存tagはなかった。

## Ticket外として見送った事項

- Release workflowによる公開。
- Chrome Web Store掲載情報の変更。

## 次に必要なTicket

- 1.1.0をコミットしてtagをpushし、Release workflowを実行する。
