/* global chrome */

const DEFAULT_OPTIONS = {
  prefixText: '',
  prefixAvailable: false,
}

/**
 * @typedef {object} OptionsElements
 * @property {HTMLInputElement} prefixText
 * @property {HTMLInputElement} prefixAvailable
 * @property {HTMLButtonElement} saveButton
 * @property {HTMLElement} status
 */

/**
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
 * @param {OptionsElements} elements
 */
async function restoreOptions(elements) {
  const items = await getSyncStorage().get(DEFAULT_OPTIONS)

  // 未保存ならDEFAULT_OPTIONSが入る。
  elements.prefixText.value = items.prefixText
  elements.prefixAvailable.checked = items.prefixAvailable
}

/**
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

function getSyncStorage() {
  return chrome['storage']['sync']
}

/**
 * @param {unknown} error
 */
function reportError(error) {
  console.error(error)
}

document.addEventListener('DOMContentLoaded', initOptions)
