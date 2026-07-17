# Ticket: Improve Options Page Layout

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Improve Options Page Appearance

## 対象Mission

improve-options-page-layout

## 目的

外部ライブラリを使わず、オプションページの余白、ラベル、入力欄、保存ボタン、保存状態表示の体裁を整える。

## 参照資料

- 要求のSOT:
  - ユーザー指示: ライブラリを入れず、生CSSでオプションページの体裁を改善する。
- 現在状態:
  - `tweet_page/options.html`
  - `tweet_page/options.js`
- Grand Order:
  - `.ai/2-improve-options-page-appearance/0-grand-order/grand-order.md`
- 過去Ticket:
  - なし

## 前提

- 現在の保存処理は `options.js` が `prefixText` と `prefixAvailable` を `chrome.storage.sync` に保存している。
- HTML上の `id` を変えると保存処理に影響する。

## 対象範囲

- `tweet_page/options.html`
- `tweet_page/options.css`
- このTicketの実行後ログ

## 対象外

- 外部ライブラリ追加
- 依存関係追加
- ビルド設定追加
- 保存キー変更
- 共有処理変更
- `tweet_page/options.js` のロジック変更

## 実行内容

1. `options.html` の構造を整理する。
2. `options.css` を追加して体裁を整える。
3. `options.html` から `options.css` を読み込む。
4. 既存の `id` を維持する。
5. オプションページが表示でき、保存処理が動くことを確認する。

## 変更してよい範囲

- `tweet_page/options.html`
- `tweet_page/options.css`
- `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/0-ticket-improve-options-page-layout.md`

## 変更してはいけない範囲

- `tweet_page/options.js`
- `tweet_page/main.js`
- `tweet_page/manifest.json`
- `tweet_page/icons/`
- 依存関係ファイル
- ビルド設定

## 完了条件

- [ ] `options.html` が `options.css` を読み込んでいる。
- [ ] `prefix_text`, `prefix_available`, `save`, `status` の各idが維持されている。
- [ ] 外部ライブラリを追加していない。
- [ ] オプションページの保存と復元が動作する。
- [ ] 表示確認を行っている。

## 検証方法

- `sed -n '1,220p' tweet_page/options.html`
- `sed -n '1,260p' tweet_page/options.css`
- Playwright同梱Chromiumで拡張機能を読み込み、optionsページで保存と復元を確認する。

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

- `options.html` のタイトルと構造を整理した。
- `options.html` から `options.css` を読み込むようにした。
- `options.css` を追加し、余白、入力欄、チェックボックス行、保存ボタン、保存状態表示の体裁を整えた。
- `prefix_text`, `prefix_available`, `save`, `status` の各idを維持した。
- Playwright同梱Chromiumで拡張機能を読み込み、optionsページの表示、保存、復元を確認した。
- 表示確認用スクリーンショットを一時生成して確認し、コミット対象に残さず削除した。

## 変更ファイル

- `tweet_page/options.html`
- `tweet_page/options.css`
- `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/0-ticket-improve-options-page-layout.md`

## 検証結果

### 実行したコマンド

```sh
sed -n '1,220p' tweet_page/options.html
sed -n '1,280p' tweet_page/options.css
```

```js
const { chromium } = await import('playwright');

const context = await chromium.launchPersistentContext(userDataDir, {
  headless: false,
  args: [
    `--disable-extensions-except=${extensionPath}`,
    `--load-extension=${extensionPath}`,
    '--no-first-run',
    '--no-default-browser-check'
  ],
});

const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker', { timeout: 10000 });
const extensionId = worker.url().split('/')[2];
const page = await context.newPage();
await page.goto(`chrome-extension://${extensionId}/options.html`);
await page.fill('#prefix_text', 'Reading: ');
await page.check('#prefix_available');
await page.click('#save');
const stored = await page.evaluate(() =>
  new Promise(resolve =>
    chrome.storage.sync.get({ prefixText: '', prefixAvailable: false }, resolve)
  )
);
await page.reload();
const restored = {
  prefixText: await page.locator('#prefix_text').inputValue(),
  prefixAvailable: await page.locator('#prefix_available').isChecked(),
};
```

### 結果

- `options.html` は `options.css` を読み込んでいる。
- `prefix_text`, `prefix_available`, `save`, `status` の各idは維持されている。
- Playwright同梱ChromiumでManifest V3 service workerが起動した。
- optionsページのタイトルは `Tweet Page Options`。
- `h1` は `Tweet Page`。
- `options.css` の読み込みを確認した。
- 保存ボタン、テキスト入力、チェックボックスが表示されている。
- 保存後のstatusは `Options saved.`。
- 保存された値:
  - `prefixText`: `Reading: `
  - `prefixAvailable`: `true`
- リロード後に同じ値が復元された。
- 横スクロールは発生していない。

## 完了条件の確認

- [x] `options.html` が `options.css` を読み込んでいる。
- [x] `prefix_text`, `prefix_available`, `save`, `status` の各idが維持されている。
- [x] 外部ライブラリを追加していない。
- [x] オプションページの保存と復元が動作する。
- [x] 表示確認を行っている。

## 未完了事項

- なし。

## 発見した問題

- `options.css` を追加したため、配布用ZIP生成スクリプトにも `options.css` を含める必要がある。

## Ticket外として見送った事項

- `tweet_page/options.js` の変更。
- オプション項目の追加。
- 外部ライブラリ追加。

## 次に必要なTicket

- `include-options-css-in-zip`

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
