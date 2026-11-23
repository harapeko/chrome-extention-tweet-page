// @ts-check

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  buildAmazonAssociateUrl,
  buildShareUrl,
  buildTweetIntentUrl,
  buildTweetText,
} from '../extension/background/tweet.js'
import { selectPdfTitle, shouldExtractPdfTitle } from '../extension/pdf-title/title.js'

describe('buildTweetText', () => {
  it('prefixが有効なときはタイトルの前に付ける', () => {
    const text = buildTweetText(
      { title: 'Example Page', url: 'https://example.com/page' },
      {
        prefixText: 'Reading: ',
        prefixAvailable: true,
        amazonAssociateAvailable: false,
        amazonAssociateTag: '',
      }
    )

    assert.equal(text, 'Reading: Example Page\nhttps://example.com/page')
  })

  it('prefixが無効なときはタイトルとURLだけにする', () => {
    const text = buildTweetText(
      { title: 'Example Page', url: 'https://example.com/page' },
      {
        prefixText: 'Reading: ',
        prefixAvailable: false,
        amazonAssociateAvailable: false,
        amazonAssociateTag: '',
      }
    )

    assert.equal(text, 'Example Page\nhttps://example.com/page')
  })

  it('URLが空なら本文にURL行を足さない', () => {
    const text = buildTweetText(
      { title: 'Example Page' },
      {
        prefixText: '',
        prefixAvailable: false,
        amazonAssociateAvailable: false,
        amazonAssociateTag: '',
      }
    )

    assert.equal(text, 'Example Page')
  })
})

describe('buildAmazonAssociateUrl', () => {
  it('Amazon.co.jpのdp URLからtag付きの商品リンクを作る', () => {
    const url = buildAmazonAssociateUrl(
      'https://www.amazon.co.jp/dp/B07H36HFBD?ref_=abc',
      'example-tag-22'
    )

    assert.equal(url, 'https://www.amazon.co.jp/dp/B07H36HFBD?tag=example-tag-22')
  })

  it('Amazon.co.jpのgp/product URLからASINを取り出す', () => {
    const url = buildAmazonAssociateUrl(
      'https://amazon.co.jp/gp/product/b07h36hfbd',
      'example-tag-22'
    )

    assert.equal(url, 'https://www.amazon.co.jp/dp/B07H36HFBD?tag=example-tag-22')
  })

  it('Amazon.co.jp以外は変換しない', () => {
    const url = buildAmazonAssociateUrl('https://www.amazon.com/dp/B07H36HFBD', 'example-tag-22')

    assert.equal(url, '')
  })

  it('tracking IDが空または不正なら変換しない', () => {
    assert.equal(buildAmazonAssociateUrl('https://www.amazon.co.jp/dp/B07H36HFBD', ''), '')
    assert.equal(buildAmazonAssociateUrl('https://www.amazon.co.jp/dp/B07H36HFBD', 'bad tag'), '')
  })
})

describe('buildShareUrl', () => {
  it('設定がONならAmazon.co.jpの商品URLをアソシエイトリンクにする', () => {
    const url = buildShareUrl('https://www.amazon.co.jp/dp/B07H36HFBD', {
      prefixText: '',
      prefixAvailable: false,
      amazonAssociateAvailable: true,
      amazonAssociateTag: 'example-tag-22',
    })

    assert.equal(url, 'https://www.amazon.co.jp/dp/B07H36HFBD?tag=example-tag-22')
  })

  it('設定がOFFならAmazon.co.jpの商品URLも元URLのままにする', () => {
    const sourceUrl = 'https://www.amazon.co.jp/dp/B07H36HFBD'
    const url = buildShareUrl(sourceUrl, {
      prefixText: '',
      prefixAvailable: false,
      amazonAssociateAvailable: false,
      amazonAssociateTag: 'example-tag-22',
    })

    assert.equal(url, sourceUrl)
  })
})

describe('buildTweetIntentUrl', () => {
  it('日本語、絵文字、改行をintent URLへ載せる', () => {
    const url = new URL(buildTweetIntentUrl('読んだ 📝\nhttps://example.com/記事'))

    assert.equal(url.origin + url.pathname, 'https://x.com/intent/tweet')
    assert.equal(url.searchParams.get('text'), '読んだ 📝\nhttps://example.com/記事')
  })
})

describe('shouldExtractPdfTitle', () => {
  it('PDFファイル名相当のタブタイトルは解析対象にする', () => {
    assert.equal(
      shouldExtractPdfTitle('https://www.oita-u.ac.jp/000071540.pdf', 'oita-u.ac.jp/000071540.pdf'),
      true
    )
  })

  it('有効なPDFタイトルはそのまま使う', () => {
    assert.equal(
      shouldExtractPdfTitle('https://example.com/report.pdf', 'Annual Report 2026'),
      false
    )
  })

  it('PDF以外は解析対象にしない', () => {
    assert.equal(shouldExtractPdfTitle('https://example.com/report.html', 'report.html'), false)
  })
})

describe('selectPdfTitle', () => {
  it('PDFメタデータにタイトルがあれば優先する', () => {
    assert.equal(selectPdfTitle('Research Report', []), 'Research Report')
  })

  it('先頭ページの文字サイズと配置から複数行の見出しを選ぶ', () => {
    const title = selectPdfTitle('', [
      textItem('PRESS RELEASE', 10.56, 63.84, 758.52, 83.76),
      textItem('県政記者クラブ各社 殿', 12, 70.92, 728.04, 144),
      textItem('国立大学法人大分大学', 12, 390.36, 711.36, 132),
      textItem('チェイサーで二日酔いは防げない', 14.04, 86.76, 678.96, 210.89),
      textItem('―鍵は「水」ではなく「酒量」', 14.04, 311.69, 678.96, 196.71),
      textItem('飲水の効果を科学的に検証', 14.04, 213.24, 660.96, 168.77),
      textItem(
        '大分大学医学部医学生物学講座及び医療倫理学講座は、研究結果を発表しました。',
        11.52,
        82.44,
        613.68,
        430
      ),
    ])

    assert.equal(
      title,
      'チェイサーで二日酔いは防げない ―鍵は「水」ではなく「酒量」 飲水の効果を科学的に検証'
    )
  })

  it('文字を取得できなければ空文字を返す', () => {
    assert.equal(selectPdfTitle('', [{ str: '', transform: [] }, null]), '')
  })
})

/**
 * @param {string} str
 * @param {number} height
 * @param {number} x
 * @param {number} y
 * @param {number} width
 */
function textItem(str, height, x, y, width) {
  return {
    str,
    width,
    height,
    transform: [height, 0, 0, height, x, y],
  }
}
