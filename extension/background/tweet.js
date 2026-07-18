// @ts-check

import { getShareOptions } from '../settings/storage.js'

const TWEET_INTENT_URL = 'https://x.com/intent/tweet'
const POPUP_WIDTH = 600
const POPUP_HEIGHT = 400

/**
 * 投稿に使うタブ情報。
 *
 * @typedef {object} ShareTab
 * @property {string} [title]
 * @property {string} [url]
 */

/**
 * タブ情報と設定から投稿画面を開く。
 *
 * @param {ShareTab | undefined} tab
 */
export async function shareTweet(tab) {
  if (!tab) {
    return
  }

  // ここではまだTwitter用にエンコードしない。
  const options = await getShareOptions()
  const tweetText = buildTweetText(tab, options)
  const tweetUrl = buildTweetIntentUrl(tweetText)

  openTweetWindow(tweetUrl)
}

/**
 * 投稿本文を生文字列で組み立てる。
 *
 * @param {ShareTab} tab
 * @param {import('../settings/storage.js').ShareOptions} options
 * @returns {string} Twitter intentに渡す前の本文
 */
export function buildTweetText(tab, options) {
  const title = tab.title || ''
  const url = tab.url || ''
  const prefix = options.prefixAvailable ? options.prefixText : ''
  const lines = [`${prefix}${title}`]

  if (url) {
    lines.push(url)
  }

  return lines.join('\n')
}

/**
 * 投稿本文をTwitter intent URLへ変換する。
 *
 * @param {string} text
 * @returns {string}
 */
export function buildTweetIntentUrl(text) {
  // intent URLへ渡す直前でまとめてエンコードする。
  const url = new URL(TWEET_INTENT_URL)
  url.searchParams.set('text', text)

  return url.toString()
}

/**
 * Twitter投稿画面を小さな別窓で開く。
 *
 * @param {string} url
 */
function openTweetWindow(url) {
  chrome.windows.create({
    url: url,
    type: 'popup',
    width: POPUP_WIDTH,
    height: POPUP_HEIGHT,
  })
}
