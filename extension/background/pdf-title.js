// @ts-check

import {
  PDF_TITLE_REQUEST_TARGET,
  PDF_TITLE_RESPONSE_TARGET,
  shouldExtractPdfTitle,
} from '../pdf-title/title.js'

const OFFSCREEN_DOCUMENT_PATH = 'pdf-title/offscreen.html'
/** @type {Promise<void> | undefined} */
let creatingOffscreenDocument
let activeRequests = 0

/**
 * PDFビューアーのタイトルがファイル名相当なら、先頭ページから補う。
 *
 * @param {import('./tweet.js').ShareTab} tab
 * @returns {Promise<string>}
 */
export async function resolveShareTitle(tab) {
  const fallbackTitle = tab.title?.trim() || ''

  if (!shouldExtractPdfTitle(tab.url, fallbackTitle)) {
    return fallbackTitle
  }

  try {
    return (await requestPdfTitle(tab.url || '')) || fallbackTitle
  } catch {
    return fallbackTitle
  }
}

/**
 * @param {string} url
 * @returns {Promise<string>}
 */
async function requestPdfTitle(url) {
  await ensureOffscreenDocument()
  activeRequests += 1

  try {
    const response = await chrome.runtime.sendMessage({
      target: PDF_TITLE_REQUEST_TARGET,
      url,
    })

    return readPdfTitleResponse(response)
  } finally {
    activeRequests -= 1

    if (activeRequests === 0) {
      await closeOffscreenDocument().catch(() => undefined)
    }
  }
}

/**
 * @returns {Promise<void>}
 */
async function ensureOffscreenDocument() {
  if (await hasOffscreenDocument()) {
    return
  }

  if (!creatingOffscreenDocument) {
    creatingOffscreenDocument = chrome.offscreen.createDocument({
      url: OFFSCREEN_DOCUMENT_PATH,
      reasons: ['WORKERS'],
      justification: 'Read the first page of a PDF without blocking the extension service worker.',
    })
  }

  try {
    await creatingOffscreenDocument
  } finally {
    creatingOffscreenDocument = undefined
  }
}

/**
 * @returns {Promise<boolean>}
 */
async function hasOffscreenDocument() {
  const documentUrl = chrome.runtime.getURL(OFFSCREEN_DOCUMENT_PATH)
  const contexts = await chrome.runtime.getContexts({
    contextTypes: [chrome.runtime.ContextType.OFFSCREEN_DOCUMENT],
    documentUrls: [documentUrl],
  })

  return contexts.length > 0
}

/**
 * @returns {Promise<void>}
 */
async function closeOffscreenDocument() {
  if (await hasOffscreenDocument()) {
    await chrome.offscreen.closeDocument()
  }
}

/**
 * @param {unknown} response
 * @returns {string}
 */
function readPdfTitleResponse(response) {
  if (typeof response !== 'object' || response === null) {
    return ''
  }

  const target = Reflect.get(response, 'target')
  const title = Reflect.get(response, 'title')

  return target === PDF_TITLE_RESPONSE_TARGET && typeof title === 'string' ? title : ''
}
