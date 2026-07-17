# Ticket: Identify Disable Cause

## この文書の位置付け

> この文書は作成時点の作業指示であり、現在の仕様・実装のSOTではない。
> 実行前に現在のコード、テスト、スキーマ、設定を確認すること。

## 対象Grand Order

Restore Chrome Extension Manifest Compatibility

## 対象Mission

identify-disable-cause

## 目的

ChromeでTweet Page拡張機能が無効化または読み込み失敗する原因候補を、現在の実装とChrome拡張機能仕様から特定する。

## 参照資料

- 要求のSOT:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
  - Chrome for Developers: Manifest file format
  - Chrome for Developers: Manifest Version
  - Chrome for Developers: Migrate to a service worker
- 現在状態:
  - `tweet_page/manifest.json`
  - `tweet_page/main.js`
  - `tweet_page/options.html`
  - `tweet_page/options.js`
  - `tweet_page.zip`
- Grand Order:
  - `.ai/1-restore-chrome-extension-manifest-compatibility/0-grand-order/grand-order.md`
- 過去Ticket:
  - なし

## 前提

- 現在の `tweet_page/manifest.json` は `manifest_version: 3` である。
- 無効化の実原因はまだ確定していない。
- このTicketでは原因候補の特定までを行う。

## 対象範囲

- `tweet_page/manifest.json` のManifest V3適合状況
- `tweet_page/main.js` のservice worker利用状況
- `tweet_page/options.html` / `tweet_page/options.js` の参照整合性
- `tweet_page.zip` の内容
- Chromeでローカル検証できる範囲の読み込み結果

## 対象外

- プロダクトコードの修正
- マニフェストの修正
- ZIPの再作成
- UI変更
- ストア公開作業
- 追加機能の検討

## 実行内容

1. 現在の対象ファイルを読む。
2. `tweet_page.zip` の内容を確認し、ソースツリーとの差分を確認する。
3. Chrome公式ドキュメントのManifest V3要件と照合する。
4. 可能であればChromeで `tweet_page/` を読み込み、エラーを確認する。
5. 原因候補、根拠、次に必要な修正Ticketを実行後ログに記録する。

## 変更してよい範囲

- このTicketファイルの実行後ログ

## 変更してはいけない範囲

- `tweet_page/`
- `tweet_page.zip`
- `README.md`
- `AGENTS.md`
- `.ai/_templates/`
- Grand Order本文

## 完了条件

- [ ] 現在のマニフェストがManifest V3形式か確認している。
- [ ] service workerとして読み込み失敗し得る箇所を確認している。
- [ ] ZIP内容とソースツリーの差分を確認している。
- [ ] Chromeでの検証可否と結果を記録している。
- [ ] 次に必要なTicketを明示している。

## 検証方法

- `tweet_page/manifest.json` を確認する。
- `tweet_page/main.js` を確認する。
- `tweet_page/options.html` / `tweet_page/options.js` を確認する。
- `tweet_page.zip` の一覧と内容を確認する。
- ローカル環境で可能な場合、Chromeに `tweet_page/` を読み込ませる。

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

- `tweet_page/manifest.json` を確認した。
- `tweet_page/main.js` を確認した。
- `tweet_page/options.html` / `tweet_page/options.js` を確認した。
- `tweet_page.zip` の内容を確認した。
- Chrome公式ドキュメントのManifest V3要件と照合した。
- ローカルのGoogle Chromeで一時プロファイルを使った読み込み確認を試行した。

## 変更ファイル

- `.ai/1-restore-chrome-extension-manifest-compatibility/1-identify-disable-cause/0-ticket-identify-disable-cause.md`

## 検証結果

### 実行したコマンド

```sh
node -e "const fs=require('fs'); JSON.parse(fs.readFileSync('tweet_page/manifest.json','utf8')); console.log('manifest json ok')"
unzip -p tweet_page.zip tweet_page/manifest.json
sed -n '1,220p' tweet_page/options.html
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --version
node --check tweet_page/main.js
node --check tweet_page/options.js
python3 - <<'PY'
import json, zipfile, pathlib
root = pathlib.Path('tweet_page')
with open(root/'manifest.json') as f:
    src = json.load(f)
with zipfile.ZipFile('tweet_page.zip') as z:
    zip_manifest = json.loads(z.read('tweet_page/manifest.json'))
print('manifest_equal', src == zip_manifest)
print('zip_macosx_entries', len([n for n in z.namelist() if n.startswith('__MACOSX/')]))
print('zip_root_entries', [n for n in z.namelist() if n.count('/') <= 1][:10])
PY
python3 - <<'PY'
import json, pathlib
m=json.loads(pathlib.Path('tweet_page/manifest.json').read_text())
required=['manifest_version','name','version']
print('missing_required', [k for k in required if k not in m])
print('manifest_version', m.get('manifest_version'))
print('background', m.get('background'))
print('permissions', m.get('permissions'))
print('action', m.get('action'))
PY
python3 - <<'PY'
import zipfile
with zipfile.ZipFile('tweet_page.zip') as z:
    names=z.namelist()
    print('has_root_manifest', 'manifest.json' in names)
    print('has_nested_manifest', 'tweet_page/manifest.json' in names)
    print('macosx_count', sum(n.startswith('__MACOSX/') for n in names))
    print('dot_underscore_count', sum('/._' in n or n.startswith('._') for n in names))
PY
```

### 結果

- `tweet_page/manifest.json` はJSONとして妥当。
- `tweet_page/manifest.json` は `manifest_version: 3`。
- Manifest必須キーの `manifest_version`, `name`, `version` は存在する。
- `background.service_worker` は文字列の `main.js` であり、Manifest V3形式。
- `background.type` は `module`。現在の `main.js` に `import` はないため必須ではないが、形式上はManifest V3で許容される。
- `main.js` / `options.js` は `node --check` で構文エラーなし。
- `main.js` の `browserAction` はコメント内のみ。実APIとしては `chrome.action` を使っている。
- `tweet_page.zip` 内のmanifestはソースツリーのmanifestと一致する。
- `tweet_page.zip` にはZIPルートの `manifest.json` が存在しない。
- `tweet_page.zip` のmanifestは `tweet_page/manifest.json` に入っている。
- `tweet_page.zip` には `__MACOSX/` が9件、`._*` メタデータが9件含まれる。
- ローカルChromeは `Google Chrome 148.0.7778.217`。
- 一時プロファイルで `tweet_page/` を読み込ませる検証では、拡張読み込み失敗を示す明確なmanifestエラーは標準エラーに出なかった。
- ヘッドレスChromeでの読み込み確認は応答が戻らず打ち切ったため、成功扱いしない。

## 完了条件の確認

- [x] 現在のマニフェストがManifest V3形式か確認している。
- [x] service workerとして読み込み失敗し得る箇所を確認している。
- [x] ZIP内容とソースツリーの差分を確認している。
- [x] Chromeでの検証可否と結果を記録している。
- [x] 次に必要なTicketを明示している。

## 未完了事項

- Chrome拡張機能管理画面上の実際のエラーメッセージは未確認。
- ユーザー環境で無効化された対象が、現在の `tweet_page/` なのか、既存インストール済み拡張なのか、`tweet_page.zip` 由来の配布物なのかは未確定。

## 発見した問題

1. `tweet_page.zip` が拡張機能パッケージとして不適切な可能性が高い。
   - Chrome公式のManifest file formatでは、各拡張機能はルートディレクトリに `manifest.json` を持つ必要がある。
   - 現在のZIPは `manifest.json` がZIPルートではなく `tweet_page/manifest.json` にある。
   - `__MACOSX/` と `._*` メタデータも含まれている。
2. 現在のソースツリー上の `tweet_page/manifest.json` はManifest V3であり、MV2のまま無効化された状態ではない。
3. 現時点では、`tweet_page/manifest.json` 単体からChrome 148で即時無効化される根拠は見つかっていない。

## Ticket外として見送った事項

- `tweet_page/manifest.json` の修正。
- `tweet_page.zip` の再作成。
- Chrome拡張機能管理画面での手動確認。
- Grand Order本文のMission状態更新。

## 次に必要なTicket

1. `restore-extension-loadability`
   - 目的: Chromeが受け付ける形で拡張機能を読み込める状態にする。
   - 主な内容:
     - `tweet_page/` を拡張機能ルートとして扱う前提を明確にする。
     - 配布用ZIPを作る場合は、ZIPルートに `manifest.json` が来るように再作成する。
     - `__MACOSX/` と `._*` を含めない。
     - 必要に応じて `manifest.json` の不要または疑わしい項目を最小修正する。
     - Chromeでの読み込み確認手順を記録する。

実際に行っていない検証を、成功したものとして記載しないこと。検証できなかった場合は、その理由を明記すること。
