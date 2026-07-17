# Grand Order: Restore Chrome Extension Manifest Compatibility

## この文書の位置付け

> この文書は作業管理資料であり、現在の仕様・実装のSOTではない。
> 現在状態は、ソースコード、テスト、DBスキーマ、設定、実際の入出力を確認すること。

## チケット番号

1

## 目的

Chromeで無効化されたTweet Page拡張機能を、現在のChrome拡張機能仕様に追随させて再び利用可能にする。

## 背景

Chromeの拡張機能ではManifest V2の段階的廃止が進んでおり、Manifest V2拡張機能はChromeで無効化される。Google公式のChrome for DevelopersではManifest V2のサポート終了タイムラインとManifest V3への移行が案内されている。

一方、現在の `tweet_page/manifest.json` は `manifest_version: 3` である。そのため、無効化の原因を「Manifest V2のまま」と決め打ちせず、現在のChromeが受け付けないマニフェスト項目、API利用、パッケージ内容、読み込み時エラーを確認して差分を解消する。

## 要求のSOT

- 業務要件:
  - ChromeでTweet Page拡張機能を有効化できること。
  - 現在ページのタイトルとURLをTweet投稿画面へ渡す既存機能を維持すること。
  - オプション画面のprefix設定を維持すること。
- API仕様:
  - Chrome Extensions Manifest V3仕様。
  - Chrome Extensions `action`, `contextMenus`, `storage`, `tabs`, `windows` API仕様。
- 外部IF:
  - Chrome for Developers: Manifest V2 support timeline
    - https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline
  - Chrome for Developers: Manifest V3 migration documentation
    - https://developer.chrome.com/docs/extensions/develop/migrate
- その他:
  - 現在のソースコード。
  - Chrome拡張機能の読み込み結果、エラー表示、実行結果。

## 対象範囲

- `tweet_page/manifest.json`
- `tweet_page/main.js`
- `tweet_page/options.html`
- `tweet_page/options.js`
- `tweet_page/icons/`
- 拡張機能パッケージに含める必要があるファイル
- Chromeでの読み込み確認に必要な最小限の検証

## 対象外

- Tweet投稿画面以外の共有先追加
- UIデザイン刷新
- オプション機能の追加
- Chrome以外のブラウザ対応
- ストア公開作業
- 不要なリファクタリング

## 全体処理フロー

1. 現在のマニフェスト、background service worker、利用API、オプション画面を確認する。
2. Chromeの現在仕様と照合し、無効化または読み込み失敗の原因候補を特定する。
3. 最小修正Ticketを作成する。
4. Ticketに従ってマニフェストまたは関連コードを修正する。
5. Chromeで拡張機能を読み込み、有効化できることを確認する。
6. 右クリックメニューまたは拡張機能ボタンからTweet投稿画面を開けることを確認する。
7. オプション画面のprefix設定が保存され、投稿文に反映されることを確認する。

## 外部依存

- Google Chrome
- Chrome Extensions Manifest V3
- `https://twitter.com/intent/tweet`
- `chrome.*` extension APIs

## 制約

- 実原因を確認する前に、Manifest V2からManifest V3への移行作業と決め打ちしない。
- 現在の機能を維持する。
- Ticketで指定していない周辺改善を行わない。
- パッケージや依存関係を追加しない。
- 検証できていないChrome動作を成功扱いしない。

## 完了条件

- Chromeで拡張機能を無効化されずに読み込める。
- `tweet_page/manifest.json` が現在のChrome拡張機能仕様に適合している。
- 拡張機能ボタンまたはコンテキストメニューからTweet投稿画面を開ける。
- 現在ページのタイトルとURLがTweet投稿画面へ渡る。
- オプション画面でprefix設定を保存でき、Tweet本文に反映される。
- 対応内容と検証結果がTicketの実行後ログに記録されている。

## Mission一覧

| No. | Mission | 状態 | 依存 | 備考 |
|---:|---|---|---|---|
| 1 | identify-disable-cause | 完了 | なし | 現在のManifest V3実装とChromeの読み込みエラーを確認し、最小修正範囲を決める |
| 2 | restore-extension-loadability | 完了 | Mission 1 | Chromeで拡張機能を有効化できる状態にする |
| 3 | verify-share-and-options-flow | 未着手 | Mission 2 | 共有操作とprefix設定の既存機能を確認する |

Mission一覧は初期仮説として扱う。実装結果に応じて追加、分割、統合、並べ替えを行ってよい。ただし、完了済みMissionの意味を後から別の成果へ変更しないこと。

## 現在のMission

3. verify-share-and-options-flow

## 未確定事項

- Chromeが拡張機能を無効化した具体的なエラーメッセージ。
- 対象Chromeバージョン。
- 無効化された対象が現在の `tweet_page/` なのか、過去にパッケージ化された `tweet_page.zip` なのか。
- Chrome Web Store配布を想定するか、ローカルのパッケージ/展開読み込みを想定するか。

## 判断履歴

- 2026-07-17: チケット番号1としてGrand Orderを作成。
- 2026-07-17: 現在の `tweet_page/manifest.json` は `manifest_version: 3` であるため、MV2移行作業と決め打ちせず、Chromeの無効化原因を確認するMissionから開始する方針とした。
- 2026-07-17: `tweet_page.zip` はZIPルートに `manifest.json` がなく、`__MACOSX/` と `._*` メタデータを含んでいたため、Chrome拡張機能ルートとして扱えるZIP構造へ再作成した。
- 2026-07-17: `tweet_page.zip` は生成物であるためGit管理から外し、`scripts/build-zip.sh` で再生成する方針に変更した。
