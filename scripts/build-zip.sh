#!/bin/sh
set -eu

repo_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
output="$repo_root/tweet_page.zip"

rm -f "$output"

cd "$repo_root/tweet_page"
zip -r -X "$output" manifest.json main.js options.html options.css options.js icons
