// The Poetry Society's city archives include historical print posters too.
import { decodeEntities } from '../xml.js'

const GALLERY = /^https:\/\/poetrysociety\.org\/poetry-in-motion\/category\/(new-york|los-angeles|nashville|providence|san-francisco)\/?$/
export const name = 'poetry-in-motion'
export const matches = (url) => GALLERY.test(url)

export function parse(text, url) {
  const city = url.match(GALLERY)[1].split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join(' ')
  const items = []
  let skipped = 0
  // Stay inside one card. Some poems have a link but no poster.
  for (const card of text.split('data-equalizer-watch>').slice(1)) {
    const file = card.match(/<img\s+src="https:\/\/poetrysociety\.org\/assets\/poetry-in-motion\/([^"\/?#]+\.(?:png|jpe?g))"/i)?.[1]
    const entry = card.match(/<a href="(\/poetry-in-motion\/[\w-]+)" class="entry-title">([^<]+)<\/a>/)
    const author = card.match(/class="author">([^<]+)</)?.[1]
    if (!file || !entry) {
      skipped++
      continue
    }
    items.push({
      title: decodeEntities([entry[2], author].filter(Boolean).join(' · ')),
      kind: 'image',
      mediaUrl: 'https://poetrysociety.org/assets/poetry-in-motion/' + encodeURIComponent(decodeEntities(file)),
      durationS: 20,
      link: 'https://poetrysociety.org' + entry[1],
    })
  }
  if (!items.length) throw new Error('No Poetry in Motion posters found')
  return { title: 'Poetry in Motion · ' + city, credit: 'poetrysociety.org', ttlMin: 1440, items, skipped }
}
