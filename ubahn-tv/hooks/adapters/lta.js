// Singapore LTA traffic snapshots. Images have distinct URLs per capture.
export const name = 'lta'
export const matches = (url) => url === 'https://api.data.gov.sg/v1/transport/traffic-images'

export function parse(text) {
  const cameras = JSON.parse(text)?.items?.[0]?.cameras
  if (!Array.isArray(cameras)) throw new Error('Expected LTA traffic cameras')
  const items = []
  for (const camera of cameras) {
    if (!/^https:\/\/images\.data\.gov\.sg\/api\/traffic-images\/[\w/-]+\.jpg$/.test(camera.image)) continue
    const captured = Date.parse(camera.timestamp)
    if (!Number.isFinite(captured)) continue
    items.push({
      title: 'Camera ' + camera.camera_id + ' · ' + camera.timestamp.slice(0, 16).replace('T', ' ') + ' SGT',
      kind: 'image', mediaUrl: camera.image,
      link: 'https://data.gov.sg/open-data-licence', linkTitle: 'Singapore Open Data Licence',
      validUntil: captured + 15 * 60 * 1000,
    })
  }
  return {
    title: 'Singapore · Traffic Images', credit: 'LTA · data.gov.sg', ttlMin: 5,
    items, skipped: cameras.length - items.length,
  }
}
