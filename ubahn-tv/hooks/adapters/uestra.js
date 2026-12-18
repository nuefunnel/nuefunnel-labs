// Hannover's Fahrgastfernsehen web edition. One finished headline card
// per story, without the small thumbnails and individual article pages.
const API = /^https:\/\/api\.fahrgastfernsehen\.online\/wp-json\/uestra\/v12\/entry\/(start|line|events)\/de\/?$/
const SECTION = { start: 'News', line: 'Linie', events: 'Events' }
const IMAGE = /^https:\/\/api\.fahrgastfernsehen\.online\/wp-content\/uploads\/[\w/-]+(?:\.[\w-]+)*\.(?:jpg|jpeg|png|webp)$/i

export const name = 'uestra'
export const matches = (url) => API.test(url)

// The web edition supplies Berlin wall times without offsets. In Germany
// daylight saving runs from the last Sunday in March to the last in October.
function berlinTime(value) {
  if (!value) return undefined
  const wall = Date.parse(value.replace(' ', 'T') + 'Z')
  const year = new Date(wall).getUTCFullYear()
  const lastSunday = (month, hour) => {
    const last = Date.UTC(year, month + 1, 0, hour)
    return last - new Date(last).getUTCDay() * 86400000
  }
  const summer = wall >= lastSunday(2, 2) && wall < lastSunday(9, 3)
  return wall - (summer ? 2 : 1) * 3600000
}

export function parse(text, url) {
  const blocks = JSON.parse(text)
  if (!Array.isArray(blocks)) throw new Error('Expected ÜSTRA sections')
  const items = []
  let skipped = 0
  for (const block of blocks) {
    if (!Array.isArray(block?.entries)) continue
    for (const entry of block.entries) {
      const card = entry?.kacheln?.find((k) => k.type === 'uestra/altkachel' && k.teaser === 'big' && IMAGE.test(k.mediaURL))
      if (!card) {
        skipped++
        continue
      }
      items.push({
        title: card.header || entry.title || '',
        kind: 'image',
        mediaUrl: card.mediaURL,
        link: 'https://www.fahrgastfernsehen.city/beitrag/' + entry.id,
        validFrom: berlinTime(entry.publish_from),
        validUntil: berlinTime(entry.publish_till),
      })
    }
  }
  if (!items.length) throw new Error('No ÜSTRA cards found')
  return {
    title: 'ÜSTRA Hannover · ' + SECTION[url.match(API)[1]],
    credit: 'fahrgastfernsehen.city', ttlMin: 15, items, skipped,
  }
}
