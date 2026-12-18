import { expect, test } from 'claude-code/testing'
import { adapterFor, loadFeed, parseFeed, parseFeedList } from '../hooks/adapters/index.js'
import { REGIOFOKUS, feedFile, startSession, stubSession } from './helpers.ts'

const NOW = Date.parse('2026-12-18T11:00Z')
const PROGRAMME = 'https://mcrud.de/programmformate/'
const VIENNA = 'https://livestream.infoscreen.at/live/Wien_ULF/playlist.m3u8'
const MASTER = '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=2000000\nchunklist_w123.m3u8'
const STREAM = '#EXTM3U\n' + [71, 72, 73].map((n) => '#EXTINF:10.0,\r\nmedia_w123_' + n + '.ts\r\n').join('')

test('selects visible Fenster demos by city without sending the selector', async () => {
  const gallery = ['mf', 'bf'].map((code) =>
    `<img data-target="#modal-${code}" title="Quiz &amp; more">
     <div id="modal-${code}" data-video-url="/wp-content/uploads/mcrud-${code}-programm-quiz.mp4"></div>`).join('') +
    '<!-- <img data-target="#old" title="Old"> --><div id="old" data-video-url="/wp-content/uploads/mcrud-mf-programm-old.mp4"></div>'
  const urls = parseFeedList(PROGRAMME + '#mf ' + PROGRAMME + '#bf')
  const requests: string[] = []
  const { feed, items } = await loadFeed({ fetch: async (url) => {
    requests.push(url)
    return { ok: true, text: gallery }
  } }, urls[0], NOW)
  expect(requests).toEqual([PROGRAMME])
  expect(feed.title).toMatch(/Münchner Fenster.*demos/)
  expect(items).toHaveLength(1)
  expect(items[0]).toMatchObject({ kind: 'video', title: 'Quiz & more', mediaUrl: 'https://mcrud.de/wp-content/uploads/mcrud-mf-programm-quiz.mp4' })
  expect(parseFeed(urls[1], gallery, NOW).feed.key).not.toBe(feed.key)
  expect(parseFeed(PROGRAMME, gallery, NOW).items).toHaveLength(2)
  expect(() => parseFeed('https://mcrud.de/spotbeispiele/#mf', gallery, NOW)).toThrow(/No Fenster/)
})

test('ÜSTRA takes the full card once and applies Berlin time to cached responses', () => {
  const url = 'https://api.fahrgastfernsehen.online/wp-json/uestra/v12/entry/line/de'
  const card = { type: 'uestra/altkachel', teaser: 'big', mediaURL: 'https://api.fahrgastfernsehen.online/wp-content/uploads/2026/12/42.bus.jpg' }
  const entry = { id: 12, title: 'Umleitung', publish_from: '2026-07-01 12:00:00', publish_till: '2026-12-18 12:05:00',
    kacheln: [{ ...card, teaser: 'small' }, card] }
  const body = JSON.stringify([{ entries: [entry, entry, { kacheln: [] }] }, { title: 'Section' }])
  const { items, skipped } = parseFeed(url, body, NOW)
  expect(skipped).toBe(2)
  expect(items[0]).toMatchObject({ validFrom: Date.parse('2026-07-01T10:00Z'), validUntil: NOW + 300000,
    link: 'https://www.fahrgastfernsehen.city/beitrag/12', mediaUrl: card.mediaURL })
  expect(parseFeed(url, body, NOW + 300000).items).toHaveLength(0)
})

test('INFOSCREEN resolves one child and samples only two finite segments', async () => {
  const requests: string[] = []
  const { feed, items } = await loadFeed({ fetch: async (url) => {
    requests.push(url)
    return { ok: true, text: url === VIENNA ? MASTER : STREAM }
  } }, VIENNA, NOW)
  const base = 'https://livestream.infoscreen.at/live/Wien_ULF/'
  expect(requests).toEqual([VIENNA, base + 'chunklist_w123.m3u8'])
  expect(feed.transient).toBe(true)
  expect(items.map((i) => i.mediaUrl)).toEqual([base + 'media_w123_72.ts', base + 'media_w123_73.ts'])
  expect(items[0]).toMatchObject({ ext: 'ts', durationS: 10, kind: 'video' })
})

test('rejects unexpected stream names, off-site links and encrypted segments', () => {
  expect(adapterFor(VIENNA.replace('Wien_ULF', 'unknown')).name).toBe('mrss')
  expect(adapterFor(VIENNA.replace('.at/', '.at.example/')).name).toBe('mrss')
  expect(() => adapterFor(VIENNA).variantUrl(MASTER.replace('chunklist', 'https://example.org/chunklist'), VIENNA)).toThrow()
  expect(() => parseFeed(VIENNA, STREAM + '#EXT-X-KEY:METHOD=AES-128', NOW)).toThrow()
  expect(() => parseFeed(VIENNA, STREAM.replaceAll('media_', '../media_'), NOW)).toThrow()
})

test('a mixed session caches the ordinary playlist only and can skip to the other source',
  { options: { feeds: VIENNA + ' ' + REGIOFOKUS } }, async ($, on) => {
    const responses = new Map([[VIENNA, MASTER], [VIENNA.replace('playlist', 'chunklist_w123'), STREAM]])
    const { clock, files } = stubSession(on, {}, { responses })
    await startSession($, clock)
    expect(files.has(feedFile(VIENNA))).toBe(false)
    expect(files.has(feedFile(REGIOFOKUS))).toBe(true)
    const status = async () => (await $.command.run({ command: 'ubahn', args: 'status' })).text
    const before = await status()
    expect(before).toMatch(/infoscreen · INFOSCREEN · Wien · Flexity · 2 clips/)
    await $.command.run({ command: 'ubahn', args: 'next' })
    const after = await status()
    expect(/clip \d+\/\d+: .*Flexity/.test(before)).not.toBe(/clip \d+\/\d+: .*Flexity/.test(after))
  })

test('Warsaw keeps only uploaded example videos', () => {
  const url = 'https://www.mza.waw.pl/oferta/reklama/reklama-wewnetrzna/'
  const { items } = parseFeed(url, '<video controls src="/wp-content/uploads/2025/04/Teatr-Roma.mp4"></video><video controls src="//other/spot.mp4"></video>', NOW)
  expect(items).toHaveLength(1)
  expect(items[0].title).toBe('Teatr Roma')
})

test('a missing poster does not shift the poem and author on the next card', () => {
  const url = 'https://poetrysociety.org/poetry-in-motion/category/new-york'
  const { items, skipped } = parseFeed(url, `<div data-equalizer-watch><a href="/poetry-in-motion/old" class="entry-title">Old</a></div>
    <div data-equalizer-watch><img src="https://poetrysociety.org/assets/poetry-in-motion/été.png">
    <span class="author">A. Poet</span><a href="/poetry-in-motion/day" class="entry-title">Day</a></div>`, NOW)
  expect(skipped).toBe(1)
  expect(items[0]).toMatchObject({ title: 'Day · A. Poet', mediaUrl: 'https://poetrysociety.org/assets/poetry-in-motion/%C3%A9t%C3%A9.png' })
})

test('Lagos selects an illustrated post and ignores third-party embeds', () => {
  const url = 'https://www.lamata-ng.com/feed/'
  const src = 'https://www.lamata-ng.com/wp-content/uploads/2026/11/bus'
  const rss = `<rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
    <item><content:encoded><![CDATA[<img src="https://example.org/other.jpg">]]></content:encoded></item>
    <item><content:encoded><![CDATA[<img src="${src}.jpg" srcset="${src}-300.jpg 300w, ${src}-1080.jpg 1080w">]]></content:encoded></item>
    </channel></rss>`
  expect(parseFeed(url, rss, NOW).items.map(i => i.mediaUrl)).toEqual([src + '-1080.jpg'])
  expect(parseFeed('https://example.org/feed/', rss, NOW).items).toHaveLength(0)
})

test('Singapore traffic snapshots credit LTA and expire after 15 minutes', () => {
  const url = 'https://api.data.gov.sg/v1/transport/traffic-images'
  const camera = { image: 'https://images.data.gov.sg/api/traffic-images/2026/12/123.jpg', camera_id: '123', timestamp: '2026-12-18T19:00:00+08:00' }
  const data = JSON.stringify({ items: [{ cameras: [camera] }] })
  expect(parseFeed(url, data, NOW).items[0].link).toBe('https://data.gov.sg/open-data-licence')
  expect(parseFeed(url, data, NOW + 900000).items).toHaveLength(0)
})
