# Grand Order: Amazon Associate Link Experiment

## この文書の位置付け

この文書は、Tweet PageにAmazon.co.jp向けアソシエイトリンク実験機能を追加するための最上位作業単位である。

現在の実装状態を判断する場合は、ソースコード、テスト、実行結果を優先する。過去のTicketや判断履歴だけで現在状態を推測しない。

## 目的

Amazon.co.jpの商品ページを共有するとき、ユーザー設定に応じてアソシエイトリンクを使えるようにする。

## 対象範囲

- オプション画面に実験機能のON/OFFを追加する
- Amazon.co.jp向けtracking IDを保存できるようにする
- Amazon.co.jpの商品URLからASINを抽出する
- 公式ヘルプに記載されたシンプルなテキストリンク形式を生成する
- 日本のAmazon.co.jpでのみ動作確認済みであることを画面に明記する

## 対象外

- SiteStripe UIの自動操作
- クリップボード読み取り
- Amazon Product Advertising API連携
- Amazon.co.jp以外の国のAmazon対応
- アソシエイトリンクの有効性をAmazon側へ問い合わせる機能
- 新しい外部サーバー

## 要求上の完了条件

- 設定がOFFなら既存どおり元URLを共有する
- 設定がONでもAmazon.co.jpの商品URLでなければ元URLを共有する
- 設定がONでAmazon.co.jpの商品URLかつtracking IDが有効ならアソシエイトリンクを共有する
- オプション画面に「実験機能」「日本のみで動作確認済み」が分かる表示がある
- 追加権限なしで実装する

## 全体処理フロー

1. ユーザーがオプション画面で実験機能ON/OFFとtracking IDを保存する。
2. ユーザーが拡張機能ボタンまたはコンテキストメニューから共有する。
3. 共有対象URLがAmazon.co.jpの商品ページか確認する。
4. ASINとtracking IDがそろう場合だけ、Amazon.co.jp公式形式のアソシエイトリンクを組み立てる。
5. 投稿本文のURL行へ使用する。

## 外部依存

- Amazon.co.jp アソシエイト・プログラム
- Amazon.co.jpの商品URL形式
- Chrome Extensions API

## 制約

- SiteStripeからショートリンクを自動取得しない。
- tracking ID以外のAmazon認証情報を保存しない。
- PA-APIのSecretを拡張機能へ入れない。
- 追加権限を増やさない。

## Mission一覧

| No. | Mission | 状態 | 依存 | 備考 |
|---:|---|---|---|---|
| 1 | 実現可能性を調査し、安全な生成方式で実装する | 完了 | なし | SiteStripe操作は対象外 |

## 現在のMission

Mission 1は完了。次のMissionは未定。

## 判断履歴

- Amazon.co.jp公式ヘルプで、特定商品のシンプルなテキストリンク形式として `https://www.amazon.co.jp/dp/ASIN/ref=nosim?tag=あなたのアソシエイトID` が示されているため、この形式を使う。
- SiteStripeは公式ヘルプ上、Amazon.co.jp画面上部のツールバーから生成してコピーするUIとして説明されている。拡張機能からの自動取得は画面操作とクリップボードに依存し、壊れやすいため採用しない。
- PA-APIは公式APIだが、Access KeyとSecret Access Keyが必要になる。Chrome拡張へSecretを入れる設計は避ける。
