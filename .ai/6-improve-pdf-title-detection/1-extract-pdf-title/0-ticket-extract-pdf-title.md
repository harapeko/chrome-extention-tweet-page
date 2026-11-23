# Ticket: PDF先頭ページから投稿タイトルを取得する

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、設定を確認すること。

## 対象Grand Order

6: PDFの見出しを投稿タイトルに使う

## 対象Mission

1: PDFタイトル取得の実現可能性を確認して実装する

## 目的

Chromeが有効なPDFタイトルを返さない場合に、PDFのメタデータまたは先頭ページから投稿タイトルを取得する。

## 参照資料

- 要求のSOT: ユーザー指定のPDFと改善指示
- 現在状態: `extension/background/tweet.js`, `extension/manifest.json`, `test/share.test.js`
- Grand Order: `.ai/6-improve-pdf-title-detection/0-grand-order/grand-order.md`
- 外部IF: Chrome Extensions Offscreen API、Extension Service Worker、PDF.js API

## 前提

- 対象PDFのメタデータTitleは空である。
- 対象PDFの先頭ページには文字データと見出しのサイズ・座標が含まれる。
- ChromeのService Worker上ではPDF.jsのWorkerを直接起動できない。
- Offscreen Document上ではPDF.jsによる日本語テキスト抽出が動作する。

## 対象範囲

- PDFタイトル判定とOffscreen Documentの管理
- PDF.js 6.2.108の必要ファイルとライセンスの同梱
- PDFメタデータと先頭ページからのタイトル選択
- 投稿処理への接続
- 自動テスト
- プライバシーポリシーの現在動作への更新

## 対象外

- OCR
- 複数ページ解析
- 設定画面の追加
- 拡張機能バージョンの更新
- 配布、公開

## 実行内容

- 有効なPDFタブタイトルか判定する。
- 必要なときだけOffscreen Documentを作成する。
- PDFのサイズと処理時間に上限を設ける。
- メタデータTitleを優先し、空の場合は先頭ページの見出し候補を選ぶ。
- 取得失敗時は元のタブタイトルへ戻す。
- PDF.jsの由来、バージョン、ライセンスを記録する。
- 対象PDFの見出し構造を再現したテストを追加する。

## 変更してよい範囲

- `.ai/6-improve-pdf-title-detection/`
- `extension/background/`
- `extension/pdf-title/`
- `extension/vendor/pdfjs/`
- `extension/manifest.json`
- `scripts/build-zip.sh`
- `test/`
- `PRIVACY.md`

## 変更してはいけない範囲

- オプション画面と設定項目
- GitHub Actions
- 拡張機能バージョン
- 生成ZIPのコミット

## 完了条件

- [ ] 対象PDF相当の見出しをタイトルとして選べる
- [ ] PDF以外と有効なPDFタブタイトルは解析しない
- [ ] 解析失敗時は元タイトルを使う
- [ ] host permissionを追加していない
- [ ] PDF.jsのライセンスと取得元を記録している
- [ ] `npm run verify`が成功する

## 検証方法

- `npm run verify`
- Chromeへ一時拡張を読み込み、対象PDFから日本語テキストを抽出する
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
> 実行前の作業指示を、実行後に別目的へ書き換えないこと。

## 実施内容

- 対象PDFのHTTPヘッダー、PDFメタデータ、Chromeのタブタイトルを確認した。
- PDF.jsをMV3 Service WorkerとOffscreen Documentで比較し、Offscreen Documentで日本語テキストを取得できることを確認した。
- PDFファイル名相当のタブタイトルだけを解析対象にした。
- PDFメタデータまたは先頭ページの文字サイズと配置からタイトルを選ぶ処理を追加した。
- ダウンロードを20MB、ダウンロードと解析を各5秒に制限した。
- Content-Lengthがない応答も、受信中に20MBを超えた時点で停止するようにした。
- 失敗時は元のタブタイトルを使うようにした。
- PDF.js 6.2.108の非圧縮配布ファイル、ライセンス、取得元、チェックサムを記録した。
- PDF解析時のローカル処理をプライバシーポリシーへ追記した。

## 変更ファイル

- `.ai/6-improve-pdf-title-detection/0-grand-order/grand-order.md`
- `.ai/6-improve-pdf-title-detection/1-extract-pdf-title/0-ticket-extract-pdf-title.md`
- `extension/background/pdf-title.js`
- `extension/background/tweet.js`
- `extension/pdf-title/main.js`
- `extension/pdf-title/offscreen.html`
- `extension/pdf-title/title.js`
- `extension/vendor/pdfjs/LICENSE`
- `extension/vendor/pdfjs/README.md`
- `extension/vendor/pdfjs/pdf.d.mts`
- `extension/vendor/pdfjs/pdf.mjs`
- `extension/vendor/pdfjs/pdf.worker.mjs`
- `extension/manifest.json`
- `scripts/build-zip.sh`
- `test/share.test.js`
- `PRIVACY.md`

## 検証結果

### 実行したコマンド

- `npm test`
- `npm run typecheck`
- `npm run biome:check`
- Playwrightで一時拡張を読み込み、対象PDFをPDF.jsで解析
- 製品と同じファイル構成の一時拡張で対象PDFのタイトルを取得
- PDF.js 6.2.108を指定した一時packageで`npm audit --omit=dev --json`
- `npm run verify`
- `unzip -l extension.zip`
- `npm run clean`
- `GIT_CONFIG_GLOBAL=/dev/null git diff --check`

### 結果

- 16件のテストが成功した。
- 型チェックとBiome checkが成功した。
- 対象PDFから次のタイトルを取得した。

```text
チェイサーで二日酔いは防げない ―鍵は「水」ではなく「酒量」 飲水の効果を科学的に検証
```

- PDF.js 6.2.108について、npm auditの既知脆弱性は0件だった。
- 配布ZIPは673,035バイトで、PDF.js本体、Worker、ライセンスを含むことを確認した。
- マニフェストにhost permissionがないことを確認した。
- 生成したZIPと一時検証ファイルは削除した。
- 空白確認に成功した。

## 完了条件の確認

- [x] 対象PDF相当の見出しをタイトルとして選べる
- [x] PDF以外と有効なPDFタブタイトルは解析しない
- [x] 解析失敗時は元タイトルを使う
- [x] host permissionを追加していない
- [x] PDF.jsのライセンスと取得元を記録している
- [x] `npm run verify`が成功する

## 未完了事項

- 公開版Tweet Pageを使った手動操作確認は未実施。

## 発見した問題

- MV3 Service Workerでは子WorkerとDynamic Importを使えず、PDF.jsを直接遅延起動できない。

## Ticket外として見送った事項

- 画像だけのPDFを対象にしたOCR。
- `.pdf`で終わらないURLのContent-Type判定。

## 次に必要なTicket

なし。
