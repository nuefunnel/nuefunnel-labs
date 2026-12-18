// Lagos transport news uses embedded WordPress photos instead of enclosures.
// Restrict this fallback to LAMATA's own uploads in its official feed.
import { child, childrenNamed, parseXml, textOf } from '../xml.js'

export const name = 'lamata'
export const matches = (url) => /^https:\/\/www\.lamata-ng\.com\/feed\/?$/.test(url)
const PHOTO = /^https:\/\/www\.lamata-ng\.com\/wp-content\/uploads\/\d{4}\/\d{2}\/[\w-]+\.(?:jpe?g|png|webp)$/i

function photo(html) {
  for (const [img] of html.matchAll(/<img\s[^>]+>/gi)) {
    const sizes = img.match(/\ssrcset="([^"]+)"/)?.[1] || ''
    const candidates = [...sizes.matchAll(/(\S+)\s+(\d+)w/g)]
      .filter(([, src, width]) => PHOTO.test(src) && Number(width) <= 1920)
      .sort((a, b) => Number(b[2]) - Number(a[2]))
    const src = candidates[0]?.[1] || img.match(/\ssrc="([^"]+)"/)?.[1]
    if (PHOTO.test(src)) return src
  }
}

export function parse(text) {
  const channel = child(parseXml(text), 'channel')
  if (!channel) throw new Error('Expected LAMATA RSS')
  const items = []
  let skipped = 0
  for (const item of childrenNamed(channel, 'item')) {
    const mediaUrl = photo(textOf(item, '{http://purl.org/rss/1.0/modules/content/}encoded'))
    if (mediaUrl) items.push({ title: textOf(item, 'title'), kind: 'image', mediaUrl, link: textOf(item, 'link') })
    else skipped++
  }
  return { title: 'LAMATA · Lagos', credit: 'lamata-ng.com', items, skipped }
}
