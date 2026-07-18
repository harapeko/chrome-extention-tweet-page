# Tweet Page

## 開発

初回だけ依存を入れる。

```sh
npm install
```

構文確認、JSDoc型チェック、Biome checkを実行する。

```sh
npm run check
```

Node標準テストを実行する。

```sh
npm run test
```

check、test、zip生成までまとめて確認する。

```sh
npm run verify
```

## ローカル確認

Chromeで展開読み込みする場合は、`manifest.json` が直下にある `extension/` を選ぶ。

```text
/Users/harapeko/hobby/chrome-extention-tweet-page/extension
```

`scripts/` は拡張機能のルートではない。`scripts/` を選ぶと、Chromeは `manifest.json` を見つけられず、次のエラーになる。

```text
マニフェスト ファイルが見つからないか読み取れません
マニフェストを読み込めませんでした
```

手順:

1. Chromeで `chrome://extensions/` を開く。
2. デベロッパーモードを有効にする。
3. `パッケージ化されていない拡張機能を読み込む` を押す。
4. `extension/` を選ぶ。

## ZIP生成

配布用ZIPは生成物として扱い、Gitでは管理しない。

```sh
npm run package:zip
```

生成したZIPを消す。

```sh
npm run clean
```

## リリース

Chrome Web Storeのitem ID:

```text
fbegmddnoecjokdieeglakhganieihll
```

GitHub Actionsから公開する場合は、次のSecretsを登録する。

| Secret | 用途 |
|---|---|
| `CHROME_PUBLISHER_ID` | Chrome Web Store API V2のpublisher ID |
| `CHROME_CLIENT_ID` | OAuth client ID |
| `CHROME_CLIENT_SECRET` | OAuth client secret |
| `CHROME_REFRESH_TOKEN` | Chrome Web Store API用refresh token |

tagをpushすると、verify、zip生成、Chrome Web Storeへのupload、publishを行う。

```sh
git tag v0.0.5
git push origin v0.0.5
```

手動実行する場合は、GitHub Actionsの `Release` workflowを使う。`publish` をfalseにするとuploadまで、trueにするとpublishまで行う。
