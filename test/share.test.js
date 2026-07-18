// @ts-check

import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { buildTweetIntentUrl, buildTweetText } from '../extension/background/tweet.js'

describe('buildTweetText', () => {
  it('prefixが有効なときはタイトルの前に付ける', () => {
    const text = buildTweetText(
      { title: 'Example Page', url: 'https://example.com/page' },
      { prefixText: 'Reading: ', prefixAvailable: true }
    )

    assert.equal(text, 'Reading: Example Page\nhttps://example.com/page')
  })

  it('prefixが無効なときはタイトルとURLだけにする', () => {
    const text = buildTweetText(
      { title: 'Example Page', url: 'https://example.com/page' },
      { prefixText: 'Reading: ', prefixAvailable: false }
    )

    assert.equal(text, 'Example Page\nhttps://example.com/page')
  })

  it('URLが空なら本文にURL行を足さない', () => {
    const text = buildTweetText(
      { title: 'Example Page' },
      { prefixText: '', prefixAvailable: false }
    )

    assert.equal(text, 'Example Page')
  })
})

describe('buildTweetIntentUrl', () => {
  it('日本語、絵文字、改行をintent URLへ載せる', () => {
    const url = new URL(buildTweetIntentUrl('読んだ 📝\nhttps://example.com/記事'))

    assert.equal(url.origin + url.pathname, 'https://x.com/intent/tweet')
    assert.equal(url.searchParams.get('text'), '読んだ 📝\nhttps://example.com/記事')
  })
})
