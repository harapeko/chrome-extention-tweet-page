/* global chrome */

const DEFAULT_OPTIONS = {
  prefixText: '',
  prefixAvailable: false,
}

/**
 * オプション画面で使う要素。
 *
 * @typedef {object} OptionsElements
 * @property {HTMLInputElement} prefixText
 * @property {HTMLInputElement} prefixAvailable
 * @property {HTMLButtonElement} saveButton
 * @property {HTMLElement} status
 */

/**
 * 画面要素をまとめて取得する。
 *
 * @returns {OptionsElements}
 */
function getElements() {
  // 初期化時に一度だけ集める。
  return {
    prefixText: getInputElement('prefix_text'),
    prefixAvailable: getInputElement('prefix_available'),
    saveButton: getButtonElement('save'),
    status: getElement('status'),
  }
}

/**
 * 必須要素をIDで取る。
 *
 * @param {string} id
 * @returns {HTMLElement}
 */
function getElement(id) {
  const element = document.getElementById(id)

  if (!element) {
    throw new Error(`Missing element: ${id}`)
  }

  return element
}

/**
 * input要素として取る。
 *
 * @param {string} id
 * @returns {HTMLInputElement}
 */
function getInputElement(id) {
  const element = getElement(id)

  if (!(element instanceof HTMLInputElement)) {
    throw new Error(`Expected input element: ${id}`)
  }

  return element
}

/**
 * button要素として取る。
 *
 * @param {string} id
 * @returns {HTMLButtonElement}
 */
function getButtonElement(id) {
  const element = getElement(id)

  if (!(element instanceof HTMLButtonElement)) {
    throw new Error(`Expected button element: ${id}`)
  }

  return element
}

/**
 * 現在の入力値を保存する。
 *
 * @param {OptionsElements} elements
 */
async function saveOptions(elements) {
  // 保存値は画面の値をそのまま使う。
  await getSyncStorage().set({
    prefixText: elements.prefixText.value,
    prefixAvailable: elements.prefixAvailable.checked,
  })

  showStatus(elements.status, 'Options saved.')
}

/**
 * 保存済み設定を画面へ戻す。
 *
 * @param {OptionsElements} elements
 */
async function restoreOptions(elements) {
  const items = await getSyncStorage().get(DEFAULT_OPTIONS)

  // 未保存ならDEFAULT_OPTIONSが入る。
  elements.prefixText.value = items.prefixText
  elements.prefixAvailable.checked = items.prefixAvailable
}

/**
 * 保存完了を短く表示する。
 *
 * @param {HTMLElement} element
 * @param {string} message
 */
function showStatus(element, message) {
  element.textContent = message

  setTimeout(function() {
    element.textContent = ''
  }, 750)
}

function initOptions() {
  const elements = getElements()

  // 初期表示と保存は同じ要素参照を使う。
  restoreOptions(elements).catch(reportError)
  elements.saveButton.addEventListener('click', function() {
    saveOptions(elements).catch(reportError)
  })
}

// storage参照はここに寄せる。
function getSyncStorage() {
  return chrome['storage']['sync']
}

/**
 * 保存や復元の失敗を最低限ログに残す。
 *
 * @param {unknown} error
 */
function reportError(error) {
  console.error(error)
}

document.addEventListener('DOMContentLoaded', initOptions)
