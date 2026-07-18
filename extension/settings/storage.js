// @ts-check

const DEFAULT_SHARE_OPTIONS = {
  prefixText: '',
  prefixAvailable: false,
  amazonAssociateAvailable: false,
  amazonAssociateTag: '',
}

/**
 * 保存している共有オプション。
 *
 * @typedef {object} ShareOptions
 * @property {string} prefixText
 * @property {boolean} prefixAvailable
 * @property {boolean} amazonAssociateAvailable
 * @property {string} amazonAssociateTag
 */

/**
 * 保存済みの共有オプションを読む。
 *
 * @returns {Promise<ShareOptions>}
 */
export function getShareOptions() {
  return getSyncStorage().get(DEFAULT_SHARE_OPTIONS)
}

/**
 * 共有オプションを保存する。
 *
 * @param {ShareOptions} options
 * @returns {Promise<void>}
 */
export function saveShareOptions(options) {
  return getSyncStorage().set(options)
}

// storage参照はここに寄せる。
function getSyncStorage() {
  return chrome.storage.sync
}
