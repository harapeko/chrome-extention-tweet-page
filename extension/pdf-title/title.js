// @ts-check

export const PDF_TITLE_REQUEST_TARGET = 'pdf-title-request'
export const PDF_TITLE_RESPONSE_TARGET = 'pdf-title-response'

const MAX_TEXT_ITEMS = 2_000
const MAX_TITLE_LENGTH = 180
const MIN_TITLE_LETTERS = 4

/**
 * PDF.jsから受け取る文字片。
 *
 * @typedef {object} PdfTextItem
 * @property {string} str
 * @property {number} [width]
 * @property {number} [height]
 * @property {number[]} [transform]
 */

/**
 * PDF共有時に本文解析が必要か判定する。
 *
 * @param {string | undefined} rawUrl
 * @param {string | undefined} tabTitle
 * @returns {boolean}
 */
export function shouldExtractPdfTitle(rawUrl, tabTitle) {
  const url = parseHttpPdfUrl(rawUrl)

  if (!url) {
    return false
  }

  return isPdfViewerTitle(tabTitle, url)
}

/**
 * メタデータまたは先頭ページから投稿に使うタイトルを選ぶ。
 *
 * @param {unknown} metadataTitle
 * @param {unknown[]} textItems
 * @returns {string}
 */
export function selectPdfTitle(metadataTitle, textItems) {
  const metadata = normalizeTitle(metadataTitle)

  if (metadata && !looksLikePdfFileName(metadata)) {
    return limitTitleLength(metadata)
  }

  const lines = buildTextLines(textItems)
  const eligibleLines = lines.filter((line) => countLetters(line.text) >= MIN_TITLE_LETTERS)

  if (eligibleLines.length === 0) {
    return ''
  }

  const maximumFontSize = Math.max(...eligibleLines.map((line) => line.fontSize))
  const anchorLines = eligibleLines.filter((line) => line.fontSize >= maximumFontSize * 0.9)
  let bestTitle = ''
  let bestScore = 0

  for (const anchor of anchorLines) {
    const anchorIndex = lines.indexOf(anchor)
    const group = [anchor]

    for (let index = anchorIndex + 1; index < lines.length && group.length < 3; index += 1) {
      const previous = group[group.length - 1]
      const current = lines[index]
      const verticalGap = previous.y - current.y
      const maximumGap = Math.max(previous.fontSize, current.fontSize) * 1.8

      if (verticalGap <= 0 || verticalGap > maximumGap) {
        break
      }

      if (current.fontSize < anchor.fontSize * 0.75) {
        break
      }

      group.push(current)
    }

    const title = normalizeTitle(group.map((line) => line.text).join(' '))
    const score = anchor.fontSize ** 2.4 * Math.min(countLetters(title), 60)

    if (score > bestScore) {
      bestScore = score
      bestTitle = title
    }
  }

  return limitTitleLength(bestTitle)
}

/**
 * @typedef {object} TextFragment
 * @property {string} text
 * @property {number} x
 * @property {number} y
 * @property {number} width
 * @property {number} fontSize
 */

/**
 * @typedef {object} TextLine
 * @property {string} text
 * @property {number} y
 * @property {number} fontSize
 */

/**
 * @param {unknown[]} textItems
 * @returns {TextLine[]}
 */
function buildTextLines(textItems) {
  const fragments = textItems
    .slice(0, MAX_TEXT_ITEMS)
    .map(readTextFragment)
    .filter((fragment) => fragment !== null)
    .sort((left, right) => right.y - left.y || left.x - right.x)

  /** @type {Array<{y: number, fontSize: number, fragments: TextFragment[]}>} */
  const groupedLines = []

  for (const fragment of fragments) {
    const currentLine = groupedLines[groupedLines.length - 1]
    const tolerance = Math.max(1.5, fragment.fontSize * 0.2)

    if (currentLine && Math.abs(currentLine.y - fragment.y) <= tolerance) {
      currentLine.fragments.push(fragment)
      currentLine.fontSize = Math.max(currentLine.fontSize, fragment.fontSize)
      continue
    }

    groupedLines.push({
      y: fragment.y,
      fontSize: fragment.fontSize,
      fragments: [fragment],
    })
  }

  return groupedLines
    .map((line) => ({
      text: joinFragments(line.fragments),
      y: line.y,
      fontSize: line.fontSize,
    }))
    .filter((line) => line.text)
}

/**
 * @param {unknown} value
 * @returns {TextFragment | null}
 */
function readTextFragment(value) {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const text = Reflect.get(value, 'str')
  const transform = Reflect.get(value, 'transform')

  if (typeof text !== 'string' || !text.trim() || !Array.isArray(transform)) {
    return null
  }

  const x = transform[4]
  const y = transform[5]
  const rawHeight = Reflect.get(value, 'height')
  const fallbackHeight = Math.hypot(Number(transform[2]), Number(transform[3]))
  const fontSize = Number.isFinite(rawHeight) && rawHeight > 0 ? rawHeight : fallbackHeight
  const rawWidth = Reflect.get(value, 'width')
  const width = Number.isFinite(rawWidth) && rawWidth >= 0 ? rawWidth : 0

  if (![x, y, fontSize, width].every(Number.isFinite) || fontSize <= 0) {
    return null
  }

  return { text, x, y, width, fontSize }
}

/**
 * 同じ行の文字片を、PDF上の間隔を残してつなぐ。
 *
 * @param {TextFragment[]} fragments
 * @returns {string}
 */
function joinFragments(fragments) {
  const ordered = [...fragments].sort((left, right) => left.x - right.x)
  let text = ''
  /** @type {TextFragment | undefined} */
  let previous

  for (const fragment of ordered) {
    if (previous) {
      const gap = fragment.x - (previous.x + previous.width)
      const spacingThreshold = Math.max(1, Math.min(previous.fontSize, fragment.fontSize) * 0.2)

      if (gap > spacingThreshold && !text.endsWith(' ') && !fragment.text.startsWith(' ')) {
        text += ' '
      }
    }

    text += fragment.text
    previous = fragment
  }

  return normalizeTitle(text)
}

/**
 * @param {string | undefined} rawUrl
 * @returns {URL | null}
 */
function parseHttpPdfUrl(rawUrl) {
  if (!rawUrl) {
    return null
  }

  try {
    const url = new URL(rawUrl)
    const isHttp = url.protocol === 'https:' || url.protocol === 'http:'
    return isHttp && url.pathname.toLowerCase().endsWith('.pdf') ? url : null
  } catch {
    return null
  }
}

/**
 * @param {string | undefined} title
 * @param {URL} url
 * @returns {boolean}
 */
function isPdfViewerTitle(title, url) {
  const normalized = normalizeTitle(title)

  if (!normalized || looksLikePdfFileName(normalized)) {
    return true
  }

  return normalized.includes(url.hostname) && normalized.includes(url.pathname)
}

/**
 * @param {string} title
 * @returns {boolean}
 */
function looksLikePdfFileName(title) {
  const normalized = title.toLowerCase()
  return (
    normalized.endsWith('.pdf') ||
    normalized.startsWith('http://') ||
    normalized.startsWith('https://')
  )
}

/**
 * @param {unknown} value
 * @returns {string}
 */
function normalizeTitle(value) {
  return typeof value === 'string' ? value.replaceAll('\u0000', '').replace(/\s+/g, ' ').trim() : ''
}

/**
 * @param {string} text
 * @returns {number}
 */
function countLetters(text) {
  return text.match(/\p{L}/gu)?.length ?? 0
}

/**
 * @param {string} title
 * @returns {string}
 */
function limitTitleLength(title) {
  if (title.length <= MAX_TITLE_LENGTH) {
    return title
  }

  return `${title.slice(0, MAX_TITLE_LENGTH - 1).trimEnd()}…`
}
