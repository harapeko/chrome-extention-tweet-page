/* global chrome */

const CONTEXT_MENU_ID = 'share'
const CONTEXT_MENU_TITLE = 'Tweet this page'
const TWEET_INTENT_URL = 'https://x.com/intent/tweet'
const POPUP_WIDTH = 600
const POPUP_HEIGHT = 400
const DEFAULT_SHARE_OPTIONS = {
  prefixText: '',
  prefixAvailable: false,
}

/**
 * @typedef {object} ShareOptions
 * @property {string} prefixText
 * @property {boolean} prefixAvailable
 */

/**
 * @typedef {object} ShareTab
 * @property {string} [title]
 * @property {string} [url]
 */

// WebStorm向け。Chrome APIの型定義は追加しない。
chrome['runtime']['onInstalled']['addListener'](function () {
  chrome['contextMenus']['create']({
    id: CONTEXT_MENU_ID,
    type: 'normal',
    title: CONTEXT_MENU_TITLE,
    contexts: ['page'],
  })
})

chrome['action']['onClicked']['addListener'](handleShareRequest)

chrome['contextMenus']['onClicked']['addListener'](function (info, tab) {
  // 他のメニューが増えてもここでは共有だけを見る。
  if (info['menuItemId'] !== CONTEXT_MENU_ID) {
    return
  }

  handleShareRequest(tab)
})

/**
 * @param {ShareTab | undefined} tab
 */
function handleShareRequest(tab) {
  // ChromeのイベントハンドラにはPromiseを返さない。
  void shareTweet(tab).catch(reportError)
}

/**
 * @param {ShareTab | undefined} tab
 */
async function shareTweet(tab) {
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
 * @param {ShareTab} tab
 * @param {ShareOptions} options
 * @returns {string} Unencoded text for Twitter intent.
 */
function buildTweetText(tab, options) {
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
 * @param {string} text
 * @returns {string}
 */
function buildTweetIntentUrl(text) {
  // intent URLへ渡す直前でまとめてエンコードする。
  return `${TWEET_INTENT_URL}?text=${encodeURIComponent(text)}`
}

/**
 * @param {string} url
 */
function openTweetWindow(url) {
  chrome['windows']['create']({
    url: url,
    type: 'popup',
    width: POPUP_WIDTH,
    height: POPUP_HEIGHT,
  })
}

/**
 * @returns {Promise<ShareOptions>}
 */
function getShareOptions() {
  return getSyncStorage().get(DEFAULT_SHARE_OPTIONS)
}

function getSyncStorage() {
  return chrome['storage']['sync']
}

/**
 * @param {unknown} error
 */
function reportError(error) {
  console.error(error)
}
