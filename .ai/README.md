# Grand Order / Mission / Ticket

`.ai/` は、作業を小さく分けて進めるための管理資料を置く場所とする。

## テンプレート

テンプレートは2つだけとする。

| テンプレート | 役割 | 比較できる根拠 |
|---|---|---|
| `grand-order.md` | 要求、対象範囲、完了条件、Missionの現在地を管理する | 要求SOT、対象/対象外、完了条件 |
| `ticket.md` | 1回分の作業指示と実行後ログを管理する | 目的、前提、対象範囲、変更禁止範囲、完了条件、検証方法、実施内容、検証結果、未完了事項 |

設計比較、レビュー、修正方針が必要な場合もテンプレートは増やさない。実行前に確定した内容はTicketの作業指示へ、実行後に判明した内容は同じTicketの実行後ログへ記録する。次の作業指示が必要なら新しいTicketを作成する。

## ディレクトリ構造

```text
.ai/
├── README.md
├── _templates/
│   ├── grand-order.md
│   └── ticket.md
└── {チケット番号}-{grand-order名}/
    ├── 0-grand-order/
    │   └── grand-order.md
    ├── 1-{mission名}/
    │   ├── 0-ticket-{やること}.md
    │   └── 1-ticket-{修正内容}.md
    └── 2-{次のmission名}/
        └── ...
```

Mission内の番号は時系列の増分番号とする。ファイル種別ごとに番号を固定しない。

例:

```text
0-ticket-create-endpoint.md
1-ticket-fix-validation.md
2-ticket-fix-human-feedback.md
```

## 用語

Grand Orderは、単独で受入判定できる成果を完成させる最上位の作業単位とする。APIを1つ作成する、バッチ処理を1つ作成する、既存機能を1つ移行する、独立して受入判定できる機能を1つ完成させる、といった単位で作成する。

Missionは、Grand Orderを完成させるための増分的な作業単位とする。現在の実装状態から次に積み上げるべき差分として作成する。

Ticketは、1回で実行する作業指示と実行後ログとする。実行前に確定している目的、前提、対象範囲、対象外、実行内容、変更禁止範囲、完了条件、検証方法を記録する。実行後に、実施内容、変更ファイル、検証結果、未完了事項、発見した問題、次に判断が必要な事項を追記する。

## SOT

現在のシステム状態を判断する際は、次を優先する。

1. ソースコード
2. テスト
3. DBスキーマ、マイグレーション
4. 実際の入出力や実行結果
5. 現在有効な設定

要求として本来どうあるべきかを判断する際は、次を優先する。

1. 明示された業務要件
2. API仕様書
3. 外部サービスの最新IF仕様
4. DB・データ要件
5. Grand Orderの完了条件
6. 人間が承認した判断

現在の実装が要求と異なる場合は、実装を正解として扱わず、要求と現在状態の差分を明示する。

```text
要求上あるべき状態
-
現在の実装状態
=
次に解消すべき差分
```

Grand OrderとTicketは、作成時点または実行時点の記録であり、現在状態のSOTではない。過去資料だけを読んで実装を始めない。

## 確認順序

作業開始時は、次の順番で確認する。

1. 現在のソースコード
2. 現在のテスト
3. DBスキーマ、マイグレーション
4. 現在有効な設定
5. 最新の要求仕様、API仕様、外部IF
6. 現在のGrand Order
7. 現在のMission
8. 実行対象のTicket
9. 過去のTicket

## 基本フロー

```text
Grand Orderを作成する
↓
現在の実装と要求を確認する
↓
次のMissionを決める
↓
実行できる範囲でTicketを作成する
↓
Ticketに従って作業する
↓
Ticketへ実行後ログを追記する
↓
追加修正が必要なら新しいTicketを作成する
↓
Missionの成果が成立したら完了する
↓
現在の実装を再確認する
↓
次のMissionを決める
```

## 命名

Grand Orderディレクトリ:

```text
{チケット番号}-{grand-order名}
```

例:

```text
TFO-424-upgrade-typescript
TFO-500-create-tax-free-order-api
```

Missionディレクトリ:

```text
{連番}-{mission名}
```

Mission名は、完了後に何ができるかが分かる名前にする。

悪い例:

```text
create-controller
create-service
create-repository
```

良い例:

```text
accept-order-request
validate-order-with-confirmation-api
save-confirmed-order
return-created-order-response
```

ファイル名:

```text
{増分番号}-{種別}-{やること}.md
```

種別は原則として `ticket` とする。Grand Order本体は `0-grand-order/grand-order.md` に置く。不要な種別は増やさない。

## 増分運用

- 完了済みファイルの指示内容を、後続作業に合わせて改変しない。
- 修正や再実行が必要な場合は、現在の最大番号に1を加えた新しいTicketを作成する。
- 過去資料の内容と現在の実装が食い違う場合は、過去資料を現在状態へ合わせて書き換えない。
- 差分は新しいTicketで扱う。

## API開発の例

```text
Grand Order:
注文登録APIを1つ完成させる

Mission例:
1. APIの入口と処理フローの骨格を作る
2. 外部確認API用のリクエストへ変換する
3. 外部確認APIを呼び出して結果を判定する
4. 確認済みデータを単一トランザクションで保存する
5. 全体を接続してレスポンスを返す
```

前提:

- 外部確認APIは別担当者が作成する。
- 外部サービスの認証は確認API内部で行われる。
- このGrand Orderでは、確認APIの公開IFを呼び出すところまでを対象とする。
- 確認API内部の認証や外部サービス呼び出しは対象外とする。

Missionは初期仮説であり、実装結果に応じて変更できる。
