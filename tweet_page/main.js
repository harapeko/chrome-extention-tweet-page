const CONTEXT_MENU_ID = 'share'
const CONTEXT_MENU_TITLE = 'Tweet this page'
const TWEET_INTENT_URL = 'https://x.com/intent/tweet'
const POPUP_WIDTH = 600
const POPUP_HEIGHT = 400
const DEFAULT_SHARE_OPTIONS = {
  prefixText: '',
  prefixAvailable: false,
}

chrome.runtime.onInstalled.addListener(function () {
  chrome.contextMenus.create({
    id: CONTEXT_MENU_ID,
    type: 'normal',
    title: CONTEXT_MENU_TITLE,
    contexts: ['page'],
  })
})

chrome.action.onClicked.addListener(function(tab) {
  shareTweet(tab)
})

chrome.contextMenus.onClicked.addListener(function (info, tab) {
  shareTweet(tab)
})

function shareTweet(tab) {
  getShareOptions().then(function (options) {
    const tweetText = buildTweetText(tab, options)
    const tweetUrl = buildTweetIntentUrl(tweetText)

    openTweetWindow(tweetUrl)
  })
}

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

function buildTweetIntentUrl(text) {
  return `${TWEET_INTENT_URL}?text=${encodeURIComponent(text)}`
}

function openTweetWindow(url) {
  chrome.windows.create({
    url: url,
    type: 'popup',
    width: POPUP_WIDTH,
    height: POPUP_HEIGHT,
  })
}

function getShareOptions() {
  return new Promise(function(resolve) {
    chrome.storage.sync.get(DEFAULT_SHARE_OPTIONS, function(items) {
      resolve(items)
    })
  })
}
