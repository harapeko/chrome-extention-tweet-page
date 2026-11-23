// @ts-check

import { getShareOptions } from '../settings/storage.js'
import { resolveShareTitle } from './pdf-title.js'

const TWEET_INTENT_URL = 'https://x.com/intent/tweet'
const AMAZON_JAPAN_HOSTS = new Set(['amazon.co.jp', 'www.amazon.co.jp'])
const AMAZON_ASSOCIATE_TAG_PATTERN = /^[a-zA-Z0-9_-]+$/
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
  const title = await resolveShareTitle(tab)
  const tweetText = buildTweetText({ ...tab, title }, options)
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
  const url = buildShareUrl(tab.url || '', options)
  const prefix = options.prefixAvailable ? options.prefixText : ''
  const lines = [`${prefix}${title}`]

  if (url) {
    lines.push(url)
  }

  return lines.join('\n')
}

/**
 * 共有するURLを設定に合わせて選ぶ。
 *
 * @param {string} rawUrl
 * @param {import('../settings/storage.js').ShareOptions} options
 * @returns {string}
 */
export function buildShareUrl(rawUrl, options) {
  if (!options.amazonAssociateAvailable) {
    return rawUrl
  }

  return buildAmazonAssociateUrl(rawUrl, options.amazonAssociateTag) || rawUrl
}

/**
 * Amazon.co.jpの商品URLから、tagパラメータだけを付けた商品リンクを作る。
 *
 * @param {string} rawUrl
 * @param {string} associateTag
 * @returns {string}
 */
export function buildAmazonAssociateUrl(rawUrl, associateTag) {
  const tag = associateTag.trim()

  if (!tag || !AMAZON_ASSOCIATE_TAG_PATTERN.test(tag)) {
    return ''
  }

  const asin = extractAmazonJapanAsin(rawUrl)

  if (!asin) {
    return ''
  }

  const url = new URL(`https://www.amazon.co.jp/dp/${asin}`)
  url.searchParams.set('tag', tag)

  return url.toString()
}

/**
 * Amazon.co.jpの商品ページURLからASINを取り出す。
 *
 * @param {string} rawUrl
 * @returns {string}
 */
function extractAmazonJapanAsin(rawUrl) {
  let url

  try {
    url = new URL(rawUrl)
  } catch {
    return ''
  }

  if (!AMAZON_JAPAN_HOSTS.has(url.hostname)) {
    return ''
  }

  const match = url.pathname.match(/\/(?:dp|gp\/product)\/([a-zA-Z0-9]{10})(?:[/?]|$)/)

  return match ? match[1].toUpperCase() : ''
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
