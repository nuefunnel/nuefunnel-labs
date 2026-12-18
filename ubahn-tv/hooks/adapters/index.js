// Which adapter reads a feed URL, and loading one feed into items. Only the
// adapters know a source's format; everything past loadFeed sees items.

import { finishItem, hashKey, isExpired } from '../items.js'
import * as fenster from './fenster.js'
import * as infoscreen from './infoscreen.js'
import * as lamata from './lamata.js'
import * as lta from './lta.js'
import * as mrss from './mrss.js'
import * as mza from './mza.js'
import * as poetry from './poetry.js'
import * as regiofokus from './regiofokus.js'
import * as uestra from './uestra.js'

// Checked in order; MRSS reads anything else
const ADAPTERS = [regiofokus, fenster, uestra, mza, infoscreen, poetry, lamata, lta]

export function adapterFor(url) {
  return ADAPTERS.find((a) => a.matches(url)) ?? mrss
}

// The pane's look when no adapter brings its own, or the feeds' adapters differ
export const NEUTRAL_THEME = { name: 'neutral', lang: 'en', accent: undefined, icon: '📺' }

// One look for the whole loop, so a mixed loop never switches it clip by clip:
// an adapter's theme only when every feed uses that adapter
export function themeFor(urls) {
  const adapters = new Set(urls.map(adapterFor))
  const [only] = adapters
  return adapters.size === 1 && only.theme ? only.theme : NEUTRAL_THEME
}

// The feeds setting: URLs separated by spaces, commas or new lines
export function parseFeedList(setting) {
  const urls = String(setting ?? '')
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter((s) => /^https?:\/\//i.test(s))
  return [...new Set(urls)]
}

export function hostOf(url) {
  return url.match(/^https?:\/\/([^/?#]+)/i)?.[1]?.replace(/^www\./, '') ?? url
}

// Fetches and parses one feed. Resolves { feed, items, skipped, text }, text
// being the answer as it came, to keep; rejects with a message naming what
// went wrong.
export async function loadFeed(host, url, now) {
  const adapter = adapterFor(url)
  async function read(address) {
    const res = await host.fetch(address)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.text
  }
  let text = await read(adapter.fetchUrl ? adapter.fetchUrl(url, now) : url)
  if (adapter.variantUrl) text = await read(adapter.variantUrl(text, url))
  return { ...parseFeed(url, text, now), text }
}

// Reads one feed's text, fresh or kept from an earlier fetch, into items:
// { feed, items, skipped }. Throws when the adapter can't read it.
export function parseFeed(url, text, now) {
  const adapter = adapterFor(url)
  const parsed = adapter.parse(text, url)
  const feed = {
    url,
    key: hashKey(url),
    adapter: adapter.name,
    title: parsed.title || hostOf(url),
    label: parsed.label || '',
    city: parsed.city || '',
    credit: parsed.credit || hostOf(parsed.link || url),
    ttlMin: parsed.ttlMin || 0,
    ...(parsed.transient ? { transient: true } : {}),
  }
  const seen = new Set()
  const items = parsed.items
    .map((raw) => finishItem(raw, feed))
    .filter((item) => !isExpired(item, now) && !seen.has(item.id) && seen.add(item.id))
  return { feed, items, skipped: parsed.skipped + parsed.items.length - items.length }
}
