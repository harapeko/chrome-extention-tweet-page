# Grand Order: Refactor Extension Internals

## この文書の位置付け

> この文書は作業管理資料であり、現在の仕様・実装のSOTではない。
> 現在状態は、ソースコード、テスト、DBスキーマ、設定、実際の入出力を確認すること。

## チケット番号

4

## 目的

Tweet Pageの外部仕様を変えずに、内部実装を読みやすく保守しやすい構造へ整理する。

## 背景

今後の機能追加候補を検討する前に、現在の小さな実装をビルドなし、依存追加なしで整理する。TypeScript、lint、git hooks、SASS、bundlerなどの基盤導入は現時点では行わない。

## 要求のSOT

- 業務要件: ユーザー指示「ビルドなしで保守しやすい構造に寄せる」
- API仕様: Chrome Extension Manifest V3
- 外部IF: Twitter投稿Intent URL
- その他: 既存のソースコード、既存の動作確認結果

## 対象範囲

- `tweet_page/main.js`
- `tweet_page/options.js`
- 必要な範囲の作業管理資料

## 対象外

- 新機能追加
- URLクリーン機能
- 選択テキスト引用機能
- TypeScript、lint、formatter、git hooks、SASS、bundler、外部ライブラリの導入
- UIデザイン変更
- manifest、zip生成手順、依存関係の変更

## 全体処理フロー

1. 現在の実装を確認する
2. 変更範囲を小さく切る
3. 投稿文生成、Chrome API操作、DOM操作の責務を整理する
4. 構文確認を行う
5. 実行後ログを残す

## 外部依存

- Chrome Extension API
- Twitter投稿Intent URL

## 制約

- 外部仕様を変えない
- 依存関係を追加しない
- ビルド工程を追加しない
- 既存のプロダクトコード以外をついでに変更しない
- 生成zipはコミット対象にしない

## 完了条件

- 投稿時の表示内容、コンテキストメニュー名、オプション保存動作が変わらない
- `main.js` の投稿処理が責務ごとに読みやすく分かれている
- `options.js` のDOM操作と保存処理が読みやすく整理されている
- 構文確認が通る

## Mission一覧

| No. | Mission | 状態 | 依存 | 備考 |
|---:|---|---|---|---|
| 1 | 投稿処理とオプション処理をビルドなしで整理する | 完了 | なし | 外部仕様は変えない |
| 2 | DOM参照の整理とJSDoc追加を行う | 完了 | Mission 1 | 外部仕様は変えない |
| 3 | IDE警告として残ったPromiseとstorage参照を整理する | 完了 | Mission 2 | 外部仕様は変えない |
| 4 | JSファイルに必要な日本語コメントを追加する | 完了 | Mission 3 | 外部仕様は変えない |
| 5 | JSDocを含めて日本語コメントを補う | 完了 | Mission 4 | 外部仕様は変えない |
| 6 | JSを責務ごとにmodule分割する | 完了 | Mission 5 | 外部仕様は変えない |
| 7 | JSの型チェックと検証scriptを整備する | 完了 | Mission 6 | 外部仕様は変えない |
| 8 | 開発コマンドとREADMEを整える | 完了 | Mission 7 | 外部仕様は変えない |
| 9 | Biomeでformatterとlintを整備する | 完了 | Mission 8 | 外部仕様は変えない |
| 10 | 有力な開発支援を追加する | 完了 | Mission 9 | 外部仕様は変えない |
| 11 | 脆弱性と権限を確認して対応する | 完了 | Mission 10 | 外部仕様は変えない |
| 12 | 拡張機能ディレクトリを役割ごとに再構成する | 完了 | Mission 11 | 外部仕様は変えない |
| 13 | Chrome Web Storeリリースworkflowを追加する | 完了 | Mission 12 | 外部仕様は変えない |
| 14 | GitHub ActionsのNode 20警告へ対応する | 完了 | Mission 13 | 外部仕様は変えない |
| 15 | Chrome Web Store向けPrivacy Policyを追加する | 完了 | Mission 14 | 外部仕様は変えない |
| 16 | OAuth token取得失敗時の理由を見えるようにする | 完了 | Mission 15 | 外部仕様は変えない |

Mission一覧は初期仮説として扱う。実装結果に応じて追加、分割、統合、並べ替えを行ってよい。ただし、完了済みMissionの意味を後から別の成果へ変更しないこと。

## 現在のMission

Mission 16は完了。次のMissionは未定。

## 未確定事項

- なし

## 判断履歴

- TypeScript、lint、git hooks、SASS、bundler、外部ライブラリは現時点では導入しない。
- URLクリーンと選択テキスト引用は余計な機能になりうるため、このGrand Orderでは扱わない。
- Mission 1では、依存追加やビルド工程追加を行わず、`main.js` と `options.js` の責務整理だけを行った。
- Mission 2では、オプション画面のDOM参照を初期化時にまとめ、JSDocを型と境界の補助に限定して追加した。あわせて、Chrome Storage APIのPromise形式への整理、HTMLの`lang`属性追加、`icon@128px.png`の再圧縮を行った。
- Mission 3では、IDEがChrome拡張APIのサブプロパティを未解決扱いする箇所をブラケット記法に寄せ、async関数の戻りPromiseを明示的に扱う形へ修正した。
- Mission 4では、`main.js` と `options.js` に処理境界が分かる短い日本語コメントを追加した。
- Mission 5では、JSDocにも短い日本語説明を追加し、通常コメントも処理境界に限って補った。
- Mission 6では、背景処理とオプション画面のJSを責務ごとのmoduleへ分割した。
- Mission 7では、JavaScriptのまま `@ts-check`、`@types/chrome`、TypeScript型チェック、npm scriptsを追加した。
- Mission 8では、npm scripts前提の開発手順をREADMEへ追記し、package metadataを補った。
- Mission 9では、Biomeを追加し、formatterとlintを `npm run check` に組み込んだ。
- Mission 10では、Node標準テスト、package/clean script、README補強を追加した。
- Mission 11では、`npm audit` で既知脆弱性0件を確認し、`tabs` 権限を `activeTab` へ下げた。
- Mission 12では、拡張機能ルートを `extension/` に変更し、`background/`, `options/`, `settings/`, `support/`, `icons/` へ分けた。
- Mission 13では、CI workflowとChrome Web Store API V2を使うrelease workflowを追加した。
- Mission 14では、GitHub Actionsの公式ActionとCI実行NodeをNode 24対応版へ更新した。
- Mission 15では、Chrome Web StoreのPrivacy Policy URL欄に設定できる公開文書を追加した。
- Mission 16では、OAuth token取得失敗時にGoogleのエラー種別をログへ出すようにした。
