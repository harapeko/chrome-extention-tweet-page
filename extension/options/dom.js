// @ts-check

/**
 * オプション画面で使う要素。
 *
 * @typedef {object} OptionsElements
 * @property {HTMLInputElement} prefixText
 * @property {HTMLInputElement} prefixAvailable
 * @property {HTMLInputElement} amazonAssociateAvailable
 * @property {HTMLInputElement} amazonAssociateTag
 * @property {HTMLButtonElement} saveButton
 * @property {HTMLElement} status
 */

/**
 * 画面要素をまとめて取得する。
 *
 * @returns {OptionsElements}
 */
export function getElements() {
  // 初期化時に一度だけ集める。
  return {
    prefixText: getInputElement('prefix_text'),
    prefixAvailable: getInputElement('prefix_available'),
    amazonAssociateAvailable: getInputElement('amazon_associate_available'),
    amazonAssociateTag: getInputElement('amazon_associate_tag'),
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
 * 保存完了を短く表示する。
 *
 * @param {HTMLElement} element
 * @param {string} message
 */
export function showStatus(element, message) {
  element.textContent = message

  setTimeout(() => {
    element.textContent = ''
  }, 750)
}
