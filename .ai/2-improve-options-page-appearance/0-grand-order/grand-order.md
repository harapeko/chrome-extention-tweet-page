# Grand Order: Improve Options Page Appearance

## この文書の位置付け

> この文書は作業管理資料であり、現在の仕様・実装のSOTではない。
> 現在状態は、ソースコード、テスト、DBスキーマ、設定、実際の入出力を確認すること。

## チケット番号

2

## 目的

Tweet Page拡張機能のオプションページを、軽量なまま読みやすく操作しやすい体裁に改善する。

## 背景

現在の `tweet_page/options.html` は最低限のHTMLのみで、余白、ラベル、入力欄、保存ボタン、保存状態表示の体裁が整っていない。

## 要求のSOT

- 業務要件:
  - オプションページの体裁を改善する。
  - ライブラリや依存関係を追加しない。
  - 生CSSで対応する。
- API仕様:
  - Chrome extension options page
- 外部IF:
  - なし
- その他:
  - 現在の `tweet_page/options.html`
  - 現在の `tweet_page/options.js`

## 対象範囲

- `tweet_page/options.html`
- `tweet_page/options.css`
- 必要な場合のみ `tweet_page/options.js`

## 対象外

- JavaScriptライブラリの追加
- npmなどの依存関係追加
- ビルド設定追加
- オプション項目の追加
- 保存仕様の変更
- Tweet共有処理の変更

## 全体処理フロー

1. 現在のオプションページ構造と保存処理を確認する。
2. 既存のprefix設定機能を保ったままHTML構造を整理する。
3. 素のCSSで余白、入力欄、ボタン、保存状態表示を整える。
4. オプション保存と復元が壊れていないことを確認する。

## 外部依存

- Chrome extension `chrome.storage.sync`
- ブラウザ標準HTML/CSS

## 制約

- 外部ライブラリを追加しない。
- 依存関係やビルド手順を増やさない。
- 既存の保存キー `prefixText` と `prefixAvailable` を変更しない。
- `id="prefix_text"`, `id="prefix_available"`, `id="save"`, `id="status"` を維持する。

## 完了条件

- オプションページが読みやすく操作しやすい体裁になっている。
- 外部ライブラリや依存関係を追加していない。
- prefixテキストを保存できる。
- prefix有効/無効を保存できる。
- 保存後のステータス表示が機能する。

## Mission一覧

| No. | Mission | 状態 | 依存 | 備考 |
|---:|---|---|---|---|
| 1 | improve-options-page-layout | 完了 | なし | HTMLとCSSでオプションページの見た目を整え、保存動作を確認する |

Mission一覧は初期仮説として扱う。実装結果に応じて追加、分割、統合、並べ替えを行ってよい。ただし、完了済みMissionの意味を後から別の成果へ変更しないこと。

## 現在のMission

完了

## 未確定事項

- なし。

## 判断履歴

- 2026-07-17: チケット番号2としてGrand Orderを作成。
- 2026-07-17: `options.html` と `options.css` でオプションページの体裁を改善し、保存と復元を確認した。
- 2026-07-17: `scripts/build-zip.sh` に `options.css` を追加し、配布用ZIPにもCSSが含まれることを確認した。
- 2026-07-17: Bootstrap風に見える強い青ボタンとカード影を抑え、落ち着いた見た目へ再調整した。
- 2026-07-17: 画面上の見出しを `Tweet Page Options` に変更した。
