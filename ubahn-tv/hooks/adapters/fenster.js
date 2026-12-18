// Official demo galleries. The optional fragment selects a city's examples
// locally. Neither gallery is the current on-board playlist.
import { decodeEntities } from '../xml.js'

const GALLERY = /^https:\/\/mcrud\.de\/(programmformate|spotbeispiele)\/?(?:#(mf|bf|sf))?$/
const NETWORK = { mf: 'Münchner Fenster', bf: 'Berliner Fenster', sf: 'Stuttgarter Fenster' }

export const name = 'fenster'
export const matches = (url) => GALLERY.test(url)
export const fetchUrl = (url) => url.split('#')[0]

export function parse(text, url) {
  const [, gallery, city] = url.match(GALLERY)
  const ads = gallery === 'spotbeispiele'
  const group = ads ? 'spotbeispiele' : 'programm'
  const titles = new Map()
  const items = []
  const html = text.replace(/<!--[\s\S]*?-->/g, '')
  // Each thumbnail names the dialog that holds the video.
  for (const [img] of html.matchAll(/<img\s[^>]*>/gi)) {
    const target = img.match(/\sdata-target=["']#([^"']+)["']/)?.[1]
    const title = img.match(/\stitle=["']([^"']+)["']/)?.[1]
    if (target && title) titles.set(target, decodeEntities(title))
  }
  for (const [tag] of html.matchAll(/<div\s[^>]*\sdata-video-url=[^>]*>/gi)) {
    const path = tag.match(/\sdata-video-url=["'](\/wp-content\/uploads\/mcrud-(mf|bf|sf)-(programm|spotbeispiele)-[\w-]+\.(?:mp4|webm))["']/)
    if (!path || path[3] !== group || (city && path[2] !== city)) continue
    const id = tag.match(/\sid=["']([^"']+)["']/)?.[1]
    if (!titles.has(id)) continue // Some dialogs no longer have a visible thumbnail.
    items.push({
      title: titles.get(id),
      kind: 'video',
      mediaUrl: 'https://mcrud.de' + path[1],
      link: fetchUrl(url),
    })
  }
  if (!items.length) throw new Error('No Fenster demos found')
  return {
    title: (city ? NETWORK[city] : 'Fenster') + (ads ? ' · Ad demos' : ' · Programme demos'),
    credit: 'mcrud.de', ttlMin: 1440, items, skipped: 0,
  }
}
