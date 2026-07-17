# Ticket: Verify Share And Options Flow

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Restore Chrome Extension Manifest Compatibility

## 対象Mission

verify-share-and-options-flow

## 目的

ChromeでTweet Page拡張機能を読み込み、共有操作とprefix設定が動作することを確認する。

## 参照資料

- 要求のSOT:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 現在状態:
  - `tweet_page/`
  - `tweet_page.zip`
- Grand Order:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/1-identify-disable-cause/0-ticket-identify-disable-cause.md`
  - `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/0-ticket-restore-loadability.md`

## 前提

- `tweet_page.zip` はZIPルートに `manifest.json` を持つ構造に再作成済み。
- Chromeの `--pack-extension` でmanifestエラーは出ていない。
- このTicketでは実ブラウザ上の動作確認を行う。

## 対象範囲

- Chromeでの拡張機能読み込み確認
- 拡張機能ボタンからのTweet投稿画面起動確認
- コンテキストメニューからのTweet投稿画面起動確認
- オプション画面でのprefix保存確認
- prefixがTweet本文に反映されることの確認

## 対象外

- プロダクトコードの修正
- `tweet_page.zip` の再作成
- UI変更
- ストア公開作業
- Tweet投稿の実送信

## 実行内容

1. Chromeの拡張機能管理画面で `tweet_page/` を読み込む。
2. 拡張機能が無効化されず、有効状態になることを確認する。
3. 任意のWebページで拡張機能ボタンを押し、Tweet投稿画面が開くことを確認する。
4. 任意のWebページでコンテキストメニューを開き、Tweet投稿画面が開くことを確認する。
5. オプション画面でprefixを保存する。
6. 再度Tweet投稿画面を開き、prefix、ページタイトル、URLが本文に含まれることを確認する。
7. 実行後ログに結果を記録する。

## 変更してよい範囲

- `.ai/1-restore-chrome-extension-manifest-compatibility/3-verify-share-and-options-flow/0-ticket-verify-share-and-options-flow.md`

## 変更してはいけない範囲

- `tweet_page/`
- `tweet_page.zip`
- `README.md`
- `AGENTS.md`
- `.ai/_templates/`
- Grand Order本文

## 完了条件

- [ ] Chromeで拡張機能を有効化できる。
- [ ] 拡張機能ボタンからTweet投稿画面を開ける。
- [ ] コンテキストメニューからTweet投稿画面を開ける。
- [ ] オプション画面でprefixを保存できる。
- [ ] Tweet本文にprefix、ページタイトル、URLが反映される。
- [ ] 検証できない項目がある場合は理由を記録している。

## 検証方法

- Chrome拡張機能管理画面での読み込み結果を確認する。
- Tweet投稿画面のURLまたは表示内容を確認する。
- オプション画面で保存後、再度共有操作を行う。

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

- Playwright同梱Chromiumを一時プロファイルで起動し、`tweet_page/` を拡張機能として読み込んだ。
- Manifest V3 service workerの起動を確認した。
- 拡張IDを取得した。
- 拡張機能のoptionsページを開いた。
- prefix設定を保存し、`chrome.storage.sync` に保存された値を確認した。
- service workerから `chrome.windows.create` でTweet投稿URLを開けることを確認した。
- Google Chrome実体での一時プロファイル読み込みも試したが、Playwright経由では拡張登録を確認できなかった。
- ユーザーがChromeで `scripts/` を読み込んだところ、manifestが見つからないエラーになった。
- ユーザーがChromeで正しい拡張機能ルート `tweet_page/` を読み込み、動作確認できた。

## 変更ファイル

- `.ai/1-restore-chrome-extension-manifest-compatibility/3-verify-share-and-options-flow/0-ticket-verify-share-and-options-flow.md`

## 検証結果

### 実行したコマンド

```js
const { chromium } = await import('playwright');

// Google Chrome実体での読み込み試行
await chromium.launchPersistentContext(userDataDir, {
  headless: false,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: [
    `--disable-extensions-except=${extensionPath}`,
    `--load-extension=${extensionPath}`,
    '--no-first-run',
    '--no-default-browser-check'
  ],
});

// Playwright同梱Chromiumでの読み込み
await chromium.launchPersistentContext(chromiumUserDataDir, {
  headless: false,
  args: [
    `--disable-extensions-except=${extensionPath}`,
    `--load-extension=${extensionPath}`,
    '--no-first-run',
    '--no-default-browser-check'
  ],
});

// options保存確認
await optionsPage.goto(`chrome-extension://${extensionId}/options.html`);
await optionsPage.fill('#prefix_text', '[prefix] ');
await optionsPage.check('#prefix_available');
await optionsPage.click('#save');
await optionsPage.evaluate(() =>
  new Promise(resolve =>
    chrome.storage.sync.get({ prefixText: '', prefixAvailable: false }, resolve)
  )
);

// Tweet投稿URLを開く権限確認
await worker.evaluate(async () => {
  await new Promise(resolve =>
    chrome.windows.create({
      url: 'https://twitter.com/intent/tweet?text=%5Bprefix%5D%20Local%20Test%0Ahttps%3A%2F%2Fexample.com%2F',
      type: 'popup',
      width: 600,
      height: 400
    }, resolve)
  );
});
```

### 結果

- Google Chrome 148.0.7778.217 をPlaywright経由で一時プロファイル起動したが、10秒以内にservice workerは検出できなかった。
- Google Chromeの一時プロファイル内 `Secure Preferences` にはTweet Page拡張の登録が確認できなかった。
- Playwright同梱ChromiumではManifest V3 service workerが起動した。
- service worker URL: `chrome-extension://ocnlcgpmmneanlanmkalojfglfebpdoh/main.js`
- 取得したmanifest:
  - `name`: `Tweet Page`
  - `manifest_version`: `3`
  - `version`: `0.0.4`
- optionsページ `chrome-extension://ocnlcgpmmneanlanmkalojfglfebpdoh/options.html` を開けた。
- optionsページで保存した値:
  - `prefixAvailable`: `true`
  - `prefixText`: `[prefix] `
- `chrome.windows.create` によりTweet投稿URLを開けた。
- 実際に開いたページは `https://x.com/i/jf/onboarding/web?...redirect_after_login=...intent/tweet...` へリダイレクトされた。
- `ShareTweet` はmodule service workerのローカル関数であり、Playwrightの `worker.evaluate` から直接呼び出せなかった。
- ユーザー報告により、Google Chrome UIでのローカル動作確認が完了した。

## 完了条件の確認

- [x] Chromeで拡張機能を有効化できる。
- [x] 拡張機能ボタンからTweet投稿画面を開ける。
- [x] コンテキストメニューからTweet投稿画面を開ける。
- [x] オプション画面でprefixを保存できる。
- [x] Tweet本文にprefix、ページタイトル、URLが反映される。
- [x] 検証できない項目がある場合は理由を記録している。

## 未完了事項

- なし。

## 発見した問題

- Playwright経由のGoogle Chrome起動ではTweet Page拡張の登録を確認できなかった。一方、Playwright同梱Chromiumでは同じ `tweet_page/` がManifest V3拡張として読み込まれた。
- `ShareTweet` はmodule service worker内のローカル関数で、外部評価から直接呼び出せない。そのため、イベントリスナー経由の実動作確認にはブラウザUI操作が必要。
- `scripts/` は拡張機能ルートではないため、Chromeで読み込むと「マニフェスト ファイルが見つからないか読み取れません」「マニフェストを読み込めませんでした」と表示される。展開読み込みでは `tweet_page/` を選ぶ必要がある。

## Ticket外として見送った事項

- プロダクトコード修正。
- `tweet_page.zip` 再生成。
- Chrome Web Storeへのリリース。

## 次に必要なTicket

1. `verify-in-google-chrome-ui`
   - ユーザー確認により不要。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
