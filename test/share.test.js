// @ts-check

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  buildAmazonAssociateUrl,
  buildShareUrl,
  buildTweetIntentUrl,
  buildTweetText,
} from '../extension/background/tweet.js'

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
  it('Amazon.co.jpのdp URLから公式形式のアソシエイトリンクを作る', () => {
    const url = buildAmazonAssociateUrl(
      'https://www.amazon.co.jp/dp/B07H36HFBD?ref_=abc',
      'example-tag-22'
    )

    assert.equal(url, 'https://www.amazon.co.jp/dp/B07H36HFBD/ref=nosim?tag=example-tag-22')
  })

  it('Amazon.co.jpのgp/product URLからASINを取り出す', () => {
    const url = buildAmazonAssociateUrl(
      'https://amazon.co.jp/gp/product/b07h36hfbd',
      'example-tag-22'
    )

    assert.equal(url, 'https://www.amazon.co.jp/dp/B07H36HFBD/ref=nosim?tag=example-tag-22')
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

    assert.equal(url, 'https://www.amazon.co.jp/dp/B07H36HFBD/ref=nosim?tag=example-tag-22')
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
