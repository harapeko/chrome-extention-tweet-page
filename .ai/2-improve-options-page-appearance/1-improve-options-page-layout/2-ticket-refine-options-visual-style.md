# Ticket: Refine Options Visual Style

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Improve Options Page Appearance

## 対象Mission

improve-options-page-layout

## 目的

既存の改善を維持しつつ、Bootstrap風に見える要素を抑えて、より軽く落ち着いたオプション画面に調整する。

## 参照資料

- 要求のSOT:
  - ユーザー指摘: 全体的には良いが、やや垢抜けず、若干Bootstrapっぽい。
- 現在状態:
  - `tweet_page/options.html`
  - `tweet_page/options.css`
- Grand Order:
  - `.ai/2-improve-options-page-appearance/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/0-ticket-improve-options-page-layout.md`

## 前提

- 外部ライブラリは追加しない。
- HTML構造と保存処理は大きく変えない。
- 見た目の調整を中心に行う。

## 対象範囲

- `tweet_page/options.css`
- このTicketの実行後ログ

## 対象外

- 外部ライブラリ追加
- 保存処理変更
- オプション項目追加
- `tweet_page/options.js` の変更

## 実行内容

1. 強いBootstrap風の青ボタン、カード影、標準フォーム感を弱める。
2. 色、余白、枠線、フォーカス表現を調整する。
3. 保存と復元が壊れていないことを確認する。
4. 表示確認を行う。

## 変更してよい範囲

- `tweet_page/options.css`
- `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/2-ticket-refine-options-visual-style.md`

## 変更してはいけない範囲

- `tweet_page/options.html`
- `tweet_page/options.js`
- `tweet_page/manifest.json`
- 外部依存関係

## 完了条件

- [ ] Bootstrap風の強い青ボタンとカード影が抑えられている。
- [ ] 外部ライブラリを追加していない。
- [ ] オプションページの保存と復元が動作する。
- [ ] 表示確認を行っている。

## 検証方法

- `sed -n '1,280p' tweet_page/options.css`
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

- `options.css` の色、影、枠線、フォーカス表現を調整した。
- 強い青ボタンをやめ、落ち着いたダークボタンに変更した。
- カード影を弱め、背景と枠線を暖色寄りのニュートラルに調整した。
- チェックボックスとフォーカスのアクセントを緑系に変更した。
- Playwright同梱Chromiumで保存と復元を確認した。
- 表示確認用スクリーンショットを一時生成して確認し、コミット対象に残さず削除した。

## 変更ファイル

- `tweet_page/options.css`
- `.ai/2-improve-options-page-appearance/1-improve-options-page-layout/2-ticket-refine-options-visual-style.md`

## 検証結果

### 実行したコマンド

```sh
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

- `options.css` は外部ライブラリに依存していない。
- `options.css` の読み込みを確認した。
- 保存後のstatusは `Options saved.`。
- 保存された値:
  - `prefixText`: `Reading: `
  - `prefixAvailable`: `true`
- リロード後に同じ値が復元された。
- 横スクロールは発生していない。
- 表示確認では、強い青ボタンと重いカード影が抑えられていることを確認した。

## 完了条件の確認

- [x] Bootstrap風の強い青ボタンとカード影が抑えられている。
- [x] 外部ライブラリを追加していない。
- [x] オプションページの保存と復元が動作する。
- [x] 表示確認を行っている。

## 未完了事項

- なし。

## 発見した問題

- なし。

## Ticket外として見送った事項

- `tweet_page/options.html` の追加変更。
- `tweet_page/options.js` の変更。
- 外部ライブラリ追加。

## 次に必要なTicket

- なし。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
