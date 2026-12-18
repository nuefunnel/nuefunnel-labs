// Short excerpts from the public streams at https://www.infoscreen.at/livestream.
// Only accept the relative filenames used by this publisher. Never hand an
// open-ended playlist to the downloader or let a manifest choose another host.
const STREAM = /^https:\/\/livestream\.infoscreen\.at\/live\/(\w+)\/playlist\.m3u8$/
const CHANNELS = {
  Wien_SIS_yellow: 'Wien · Station orange',
  Wien_SIS_pink: 'Wien · Station blue',
  Wien_ULF: 'Wien · Flexity',
  Wien_Bus: 'Wien · Bus',
  WLB: 'Wiener Lokalbahnen',
  Graz_SIS: 'Graz · Station',
  Linz_SIS: 'Linz · Station',
  Linz_Mobil: 'Linz · Bus',
  Innsbruck_Bus: 'Innsbruck · Bus',
  Salzburg_SIS: 'Salzburg · Station',
  Salzburg_Bus: 'Salzburg · Bus',
  Klafu_Bus: 'Klagenfurt · Bus',
  Bregenz_SIS: 'Bregenz · Station',
}

export const name = 'infoscreen'
export const matches = (url) => Object.hasOwn(CHANNELS, url.match(STREAM)?.[1])
const sibling = (url, file) => url.replace(/playlist\.m3u8$/, file)

export function variantUrl(text, url) {
  const file = text.match(/^#EXT-X-STREAM-INF:[^\r\n]+\r?\n(chunklist_w\d+\.m3u8)\r?$/m)?.[1]
  if (!file) throw new Error('No supported INFOSCREEN stream')
  return sibling(url, file)
}

export function parse(text, url) {
  const channel = CHANNELS[url.match(STREAM)[1]]
  if (!text.startsWith('#EXTM3U') || /^#EXT-X-(KEY|MAP|BYTERANGE):/m.test(text)) throw new Error('Unsupported INFOSCREEN playlist')
  const items = []
  for (const [, duration, file] of text.matchAll(/^#EXTINF:([\d.]+),\r?\n(media_w\d+_\d+\.ts)\r?$/gm)) {
    if (!(Number(duration) > 0 && Number(duration) <= 20)) continue
    items.push({
      title: channel + ' · Excerpt',
      kind: 'video',
      durationS: Number(duration),
      mediaUrl: sibling(url, file),
      link: 'https://www.infoscreen.at/livestream',
    })
  }
  if (!items.length) throw new Error('No playable INFOSCREEN segments')
  // The oldest segment in the rolling window can disappear at any time.
  // Keep the most recent pair within the player's normal prefetch window.
  return {
    title: 'INFOSCREEN · ' + channel, credit: 'infoscreen.at', transient: true,
    items: items.slice(-2), skipped: 0,
  }
}
