// @ts-check

import { GlobalWorkerOptions, getDocument } from '../vendor/pdfjs/pdf.mjs'
import {
  PDF_TITLE_REQUEST_TARGET,
  PDF_TITLE_RESPONSE_TARGET,
  selectPdfTitle,
  shouldExtractPdfTitle,
} from './title.js'

const MAX_PDF_BYTES = 20 * 1024 * 1024
const DOWNLOAD_TIMEOUT_MS = 5_000
const PARSE_TIMEOUT_MS = 5_000

GlobalWorkerOptions.workerSrc = chrome.runtime.getURL('vendor/pdfjs/pdf.worker.mjs')

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!isPdfTitleRequest(message) || sender.id !== chrome.runtime.id) {
    return false
  }

  void extractPdfTitle(message.url).then(
    (title) => sendResponse({ target: PDF_TITLE_RESPONSE_TARGET, title }),
    () => sendResponse({ target: PDF_TITLE_RESPONSE_TARGET, title: '' })
  )

  return true
})

/**
 * @typedef {object} PdfTitleRequest
 * @property {string} target
 * @property {string} url
 */

/**
 * @param {unknown} message
 * @returns {message is PdfTitleRequest}
 */
function isPdfTitleRequest(message) {
  if (typeof message !== 'object' || message === null) {
    return false
  }

  const target = Reflect.get(message, 'target')
  const url = Reflect.get(message, 'url')

  return (
    target === PDF_TITLE_REQUEST_TARGET && typeof url === 'string' && shouldExtractPdfTitle(url, '')
  )
}

/**
 * @param {string} url
 * @returns {Promise<string>}
 */
async function extractPdfTitle(url) {
  const data = await downloadPdf(url)
  const loadingTask = getDocument({
    data,
    isEvalSupported: false,
  })

  try {
    const pdf = await withTimeout(loadingTask.promise, PARSE_TIMEOUT_MS)
    const metadata = await withTimeout(pdf.getMetadata(), PARSE_TIMEOUT_MS).catch(() => null)
    const metadataTitle = metadata?.info?.Title
    const page = await withTimeout(pdf.getPage(1), PARSE_TIMEOUT_MS)

    try {
      const textContent = await withTimeout(page.getTextContent(), PARSE_TIMEOUT_MS)
      return selectPdfTitle(metadataTitle, textContent.items)
    } finally {
      page.cleanup()
    }
  } finally {
    await loadingTask.destroy()
  }
}

/**
 * @param {string} url
 * @returns {Promise<Uint8Array>}
 */
async function downloadPdf(url) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), DOWNLOAD_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      credentials: 'include',
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`PDF request failed: ${response.status}`)
    }

    const contentLength = Number(response.headers.get('content-length'))

    if (Number.isFinite(contentLength) && contentLength > MAX_PDF_BYTES) {
      throw new Error('PDF is too large')
    }

    const data = await readResponseBody(response)

    if (!hasPdfHeader(data)) {
      throw new Error('Response is not a PDF')
    }

    return data
  } finally {
    clearTimeout(timeoutId)
  }
}

/**
 * Content-Lengthがない応答も、受信中に上限を超えた時点で止める。
 *
 * @param {Response} response
 * @returns {Promise<Uint8Array>}
 */
async function readResponseBody(response) {
  if (!response.body) {
    const data = new Uint8Array(await response.arrayBuffer())

    if (data.byteLength > MAX_PDF_BYTES) {
      throw new Error('PDF is too large')
    }

    return data
  }

  const reader = response.body.getReader()
  /** @type {Uint8Array[]} */
  const chunks = []
  let totalBytes = 0

  while (true) {
    const { done, value } = await reader.read()

    if (done) {
      break
    }

    totalBytes += value.byteLength

    if (totalBytes > MAX_PDF_BYTES) {
      await reader.cancel()
      throw new Error('PDF is too large')
    }

    chunks.push(value)
  }

  const data = new Uint8Array(totalBytes)
  let offset = 0

  for (const chunk of chunks) {
    data.set(chunk, offset)
    offset += chunk.byteLength
  }

  return data
}

/**
 * PDFヘッダーは先頭付近に置かれる。
 *
 * @param {Uint8Array} data
 * @returns {boolean}
 */
function hasPdfHeader(data) {
  const header = [0x25, 0x50, 0x44, 0x46, 0x2d]
  const searchLength = Math.min(data.length, 1_024)

  for (let offset = 0; offset <= searchLength - header.length; offset += 1) {
    if (header.every((byte, index) => data[offset + index] === byte)) {
      return true
    }
  }

  return false
}

/**
 * @template T
 * @param {Promise<T>} promise
 * @param {number} timeoutMs
 * @returns {Promise<T>}
 */
function withTimeout(promise, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => reject(new Error('PDF parsing timed out')), timeoutMs)

    promise.then(
      (value) => {
        clearTimeout(timeoutId)
        resolve(value)
      },
      (error) => {
        clearTimeout(timeoutId)
        reject(error)
      }
    )
  })
}
