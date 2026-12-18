// Warsaw MZA's examples of ads shown inside city buses.
export const name = 'mza'
export const matches = (url) => /^https:\/\/www\.mza\.waw\.pl\/oferta\/reklama\/reklama-wewnetrzna\/?$/.test(url)

export function parse(text, url) {
  const items = []
  for (const [, path, file] of text.matchAll(/<video\s[^>]*\ssrc=["'](\/wp-content\/uploads\/\d{4}\/\d{2}\/([\w-]+)\.mp4)["']/gi)) {
    items.push({ title: file.replace(/[-_]/g, ' '), kind: 'video', mediaUrl: 'https://www.mza.waw.pl' + path, link: url })
  }
  if (!items.length) throw new Error('No MZA ad demos found')
  return { title: 'MZA Warszawa · Ad demos', credit: 'mza.waw.pl', ttlMin: 1440, items, skipped: 0 }
}
