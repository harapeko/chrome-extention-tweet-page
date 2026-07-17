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
 * 保存している共有オプション。
 *
 * @typedef {object} ShareOptions
 * @property {string} prefixText
 * @property {boolean} prefixAvailable
 */

/**
 * 投稿に使うタブ情報。
 *
 * @typedef {object} ShareTab
 * @property {string} [title]
 * @property {string} [url]
 */

// WebStorm向け。Chrome APIの型定義は追加しない。
chrome['runtime']['onInstalled']['addListener'](function () {
  // インストール時に右クリックメニューを用意する。
  chrome['contextMenus']['create']({
    id: CONTEXT_MENU_ID,
    type: 'normal',
    title: CONTEXT_MENU_TITLE,
    contexts: ['page'],
  })
})

chrome['action']['onClicked']['addListener'](handleShareRequest)

// 右クリックメニューからの投稿。
chrome['contextMenus']['onClicked']['addListener'](function (info, tab) {
  // 他のメニューが増えてもここでは共有だけを見る。
  if (info['menuItemId'] !== CONTEXT_MENU_ID) {
    return
  }

  handleShareRequest(tab)
})

/**
 * Chromeイベントから投稿処理へ渡す入口。
 *
 * @param {ShareTab | undefined} tab
 */
function handleShareRequest(tab) {
  // ChromeのイベントハンドラにはPromiseを返さない。
  void shareTweet(tab).catch(reportError)
}

/**
 * タブ情報と設定から投稿画面を開く。
 *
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
 * 投稿本文を生文字列で組み立てる。
 *
 * @param {ShareTab} tab
 * @param {ShareOptions} options
 * @returns {string} Twitter intentに渡す前の本文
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
 * 投稿本文をTwitter intent URLへ変換する。
 *
 * @param {string} text
 * @returns {string}
 */
function buildTweetIntentUrl(text) {
  // intent URLへ渡す直前でまとめてエンコードする。
  return `${TWEET_INTENT_URL}?text=${encodeURIComponent(text)}`
}

/**
 * Twitter投稿画面を小さな別窓で開く。
 *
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
 * 保存済みの共有オプションを読む。
 *
 * @returns {Promise<ShareOptions>}
 */
function getShareOptions() {
  return getSyncStorage().get(DEFAULT_SHARE_OPTIONS)
}

// storage参照はここに寄せる。
function getSyncStorage() {
  return chrome['storage']['sync']
}

/**
 * イベントハンドラ内で握りつぶさず、最低限ログに出す。
 *
 * @param {unknown} error
 */
function reportError(error) {
  console.error(error)
}
