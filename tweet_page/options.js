// @ts-check

import { reportError } from './errors.js'
import { getElements, showStatus } from './options_dom.js'
import { getShareOptions, saveShareOptions } from './storage.js'

/**
 * 現在の入力値を保存する。
 *
 * @param {import('./options_dom.js').OptionsElements} elements
 */
async function saveOptions(elements) {
  // 保存値は画面の値をそのまま使う。
  await saveShareOptions({
    prefixText: elements.prefixText.value,
    prefixAvailable: elements.prefixAvailable.checked,
  })

  showStatus(elements.status, 'Options saved.')
}

/**
 * 保存済み設定を画面へ戻す。
 *
 * @param {import('./options_dom.js').OptionsElements} elements
 */
async function restoreOptions(elements) {
  const items = await getShareOptions()

  // 未保存ならDEFAULT_OPTIONSが入る。
  elements.prefixText.value = items.prefixText
  elements.prefixAvailable.checked = items.prefixAvailable
}

function initOptions() {
  const elements = getElements()

  // 初期表示と保存は同じ要素参照を使う。
  restoreOptions(elements).catch(reportError)
  elements.saveButton.addEventListener('click', function() {
    saveOptions(elements).catch(reportError)
  })
}

document.addEventListener('DOMContentLoaded', initOptions)
