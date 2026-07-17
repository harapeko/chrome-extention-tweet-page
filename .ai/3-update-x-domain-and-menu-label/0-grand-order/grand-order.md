# Grand Order: Update X Domain And Menu Label

## この文書の位置付け

> この文書は作業管理資料であり、現在の仕様・実装のSOTではない。
> 現在状態は、ソースコード、テスト、DBスキーマ、設定、実際の入出力を確認すること。

## チケット番号

3

## 目的

Tweet投稿画面の遷移先を `x.com` に更新し、コンテキストメニュー名を分かりやすくする。

## 背景

現在の実装では、投稿画面のURLが `https://twitter.com/intent/tweet`、コンテキストメニュー名が `tweet current page` になっている。サービス名と操作名を現在の表現に寄せる。

## 要求のSOT

- 業務要件:
  - X/Twitterドメインを `x.com` に更新する。
  - コンテキストメニュー名を改善する。
- API仕様:
  - Chrome Extensions `contextMenus` API
  - Chrome Extensions `windows` API
- 外部IF:
  - `https://x.com/intent/tweet`
- その他:
  - 現在の `tweet_page/main.js`

## 対象範囲

- `tweet_page/main.js`

## 対象外

- 投稿本文の組み立て変更
- オプション機能の変更
- 選択テキスト共有
- UI変更
- 外部ライブラリ追加

## 全体処理フロー

1. 現在の `tweet_page/main.js` を確認する。
2. コンテキストメニュー名を自然な英語に変更する。
3. 投稿URLを `https://x.com/intent/tweet` に変更する。
4. 構文確認と文字列確認を行う。

## 外部依存

- `https://x.com/intent/tweet`
- Chrome Extensions `contextMenus`
- Chrome Extensions `windows`

## 制約

- 変更は小さく保つ。
- 投稿本文の仕様は変えない。
- ライブラリや依存関係を追加しない。

## 完了条件

- `tweet_page/main.js` の投稿URLが `https://x.com/intent/tweet` になっている。
- コンテキストメニュー名が現在の操作内容として分かりやすい文言になっている。
- `tweet_page/main.js` に構文エラーがない。
- 既存のprefix保存仕様に変更がない。

## Mission一覧

| No. | Mission | 状態 | 依存 | 備考 |
|---:|---|---|---|---|
| 1 | update-share-labels-and-domain | 完了 | なし | URLとメニュー名だけを更新する |

Mission一覧は初期仮説として扱う。実装結果に応じて追加、分割、統合、並べ替えを行ってよい。ただし、完了済みMissionの意味を後から別の成果へ変更しないこと。

## 現在のMission

完了

## 未確定事項

- なし。

## 判断履歴

- 2026-07-18: チケット番号3としてGrand Orderを作成。
- 2026-07-18: コンテキストメニュー名を `Share page on X` に変更し、投稿URLを `https://x.com/intent/tweet` に更新した。
- 2026-07-18: ユーザー指摘により、ユーザーに見えるコンテキストメニュー名は `Share page on Twitter` に変更した。投稿URLは `https://x.com/intent/tweet` のままとする。
- 2026-07-18: 追加指摘により、コンテキストメニュー名を `Tweet this page` に変更した。投稿URLは `https://x.com/intent/tweet` のままとする。
