# Ticket: Restore Loadability

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Restore Chrome Extension Manifest Compatibility

## 対象Mission

restore-extension-loadability

## 目的

配布用ZIPをChrome拡張機能として読み込める構造に修正する。

## 参照資料

- 要求のSOT:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
  - Chrome for Developers: Manifest file format
- 現在状態:
  - `tweet_page/manifest.json`
  - `tweet_page.zip`
- Grand Order:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 過去Ticket:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/1-identify-disable-cause/0-ticket-identify-disable-cause.md`

## 前提

- `tweet_page/manifest.json` はManifest V3形式である。
- 現在の `tweet_page.zip` はZIPルートに `manifest.json` がない。
- 現在の `tweet_page.zip` には `__MACOSX/` と `._*` メタデータが含まれている。

## 対象範囲

- `tweet_page.zip`
- このTicketの実行後ログ

## 対象外

- `tweet_page/manifest.json` の変更
- `tweet_page/main.js` の変更
- `tweet_page/options.html` / `tweet_page/options.js` の変更
- アイコン画像の変更
- UI変更
- ストア公開作業

## 実行内容

1. 現在の `tweet_page/` の内容を確認する。
2. `tweet_page/` の中身をZIPルートとして `tweet_page.zip` を再作成する。
3. `__MACOSX/` と `._*` を含めない。
4. 再作成後のZIPに、ルートの `manifest.json` と必要ファイルが含まれることを確認する。
5. 再作成後のZIP内manifestが `tweet_page/manifest.json` と一致することを確認する。

## 変更してよい範囲

- `tweet_page.zip`
- `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/0-ticket-restore-loadability.md`

## 変更してはいけない範囲

- `tweet_page/manifest.json`
- `tweet_page/main.js`
- `tweet_page/options.html`
- `tweet_page/options.js`
- `tweet_page/icons/`
- `README.md`
- `AGENTS.md`
- `.ai/_templates/`
- Grand Order本文

## 完了条件

- [ ] `tweet_page.zip` のルートに `manifest.json` が存在する。
- [ ] `tweet_page.zip` に `main.js`, `options.html`, `options.js`, `icons/` が含まれる。
- [ ] `tweet_page.zip` に `__MACOSX/` が含まれない。
- [ ] `tweet_page.zip` に `._*` メタデータが含まれない。
- [ ] ZIP内manifestが `tweet_page/manifest.json` と一致する。

## 検証方法

- `unzip -l tweet_page.zip`
- `unzip -p tweet_page.zip manifest.json`
- `tweet_page/manifest.json` とのJSON比較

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

- `tweet_page/` の現在ファイル一覧を確認した。
- 既存の `tweet_page.zip` を削除した。
- `tweet_page/` の中身をZIPルートとして `tweet_page.zip` を再作成した。
- 再作成後のZIP内容を確認した。
- ZIP内manifestと `tweet_page/manifest.json` の一致を確認した。
- 一時ディレクトリでChromeの `--pack-extension` を実行し、拡張パッケージとして受け付けられることを確認した。

## 変更ファイル

- `tweet_page.zip`
- `.ai/1-restore-chrome-extension-manifest-compatibility/2-restore-extension-loadability/0-ticket-restore-loadability.md`

## 検証結果

### 実行したコマンド

```sh
find tweet_page -maxdepth 3 -type f -print | sort
rm -f tweet_page.zip && (cd tweet_page && zip -r -X ../tweet_page.zip manifest.json main.js options.html options.js icons)
unzip -l tweet_page.zip
unzip -p tweet_page.zip manifest.json
python3 - <<'PY'
import json, zipfile, pathlib
src=json.loads(pathlib.Path('tweet_page/manifest.json').read_text())
with zipfile.ZipFile('tweet_page.zip') as z:
    names=z.namelist()
    zip_manifest=json.loads(z.read('manifest.json'))
    print('has_root_manifest', 'manifest.json' in names)
    print('has_nested_manifest', 'tweet_page/manifest.json' in names)
    print('has_main_js', 'main.js' in names)
    print('has_options_html', 'options.html' in names)
    print('has_options_js', 'options.js' in names)
    print('has_icons', all(n in names for n in ['icons/icon@16px.png','icons/icon@48px.png','icons/icon@128px.png']))
    print('macosx_count', sum(n.startswith('__MACOSX/') for n in names))
    print('dot_underscore_count', sum('/._' in n or n.startswith('._') for n in names))
    print('manifest_equal', src == zip_manifest)
PY
tmp_dir=$(mktemp -d /tmp/tweet-page-pack.XXXXXX); cp -R tweet_page "$tmp_dir/tweet_page"; "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --pack-extension="$tmp_dir/tweet_page" 2>&1 | sed -n '1,240p'; find "$tmp_dir" -maxdepth 2 -type f -print | sort; rm -rf "$tmp_dir"
```

### 結果

- `tweet_page.zip` は8ファイル構成になった。
- ZIPルートに `manifest.json` が存在する。
- ZIPルートに `main.js`, `options.html`, `options.js` が存在する。
- ZIP内に `icons/icon@16px.png`, `icons/icon@48px.png`, `icons/icon@128px.png` が存在する。
- `tweet_page/manifest.json` のようなネストしたmanifestは存在しない。
- `__MACOSX/` は含まれない。
- `._*` メタデータは含まれない。
- ZIP内manifestは `tweet_page/manifest.json` とJSONとして一致する。
- Chromeの `--pack-extension` は一時ディレクトリ内に `tweet_page.crx` と `tweet_page.pem` を作成した。
- `--pack-extension` 実行時にmanifestエラーは出ていない。

## 完了条件の確認

- [x] `tweet_page.zip` のルートに `manifest.json` が存在する。
- [x] `tweet_page.zip` に `main.js`, `options.html`, `options.js`, `icons/` が含まれる。
- [x] `tweet_page.zip` に `__MACOSX/` が含まれない。
- [x] `tweet_page.zip` に `._*` メタデータが含まれない。
- [x] ZIP内manifestが `tweet_page/manifest.json` と一致する。

## 未完了事項

- Chrome拡張機能管理画面での手動読み込み確認は未実施。
- Tweet投稿画面とオプション画面の動作確認は未実施。

## 発見した問題

- なし。

## Ticket外として見送った事項

- `tweet_page/manifest.json` の変更。
- `tweet_page/main.js` の変更。
- Chrome Web Storeへのアップロード。
- Chrome拡張機能管理画面での手動確認。

## 次に必要なTicket

1. `verify-share-and-options-flow`
   - 目的: Chromeに拡張機能を読み込み、共有操作とprefix設定が動作することを確認する。
   - 主な内容:
     - `tweet_page/` または再作成した `tweet_page.zip` を使ってChromeで読み込み確認を行う。
     - 拡張機能ボタンまたはコンテキストメニューからTweet投稿画面を開く。
     - オプション画面でprefix設定を保存し、Tweet本文に反映されることを確認する。
     - 検証できない場合は理由を記録する。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
