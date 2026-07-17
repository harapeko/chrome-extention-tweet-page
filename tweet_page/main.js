/* global chrome */

import { reportError } from './errors.js'
import { shareTweet } from './share.js'

const CONTEXT_MENU_ID = 'share'
const CONTEXT_MENU_TITLE = 'Tweet this page'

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
 * @param {import('./share.js').ShareTab | undefined} tab
 */
function handleShareRequest(tab) {
  // ChromeのイベントハンドラにはPromiseを返さない。
  void shareTweet(tab).catch(reportError)
}
