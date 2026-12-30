/**
 * Extract a YouTube video ID from a full URL (watch, youtu.be, shorts, embed)
 * or return the input directly if it is already an 11-character video ID.
 */
export function extractYouTubeId(urlOrId = '') {
  const trimmed = urlOrId.trim()
  if (!trimmed) return ''

  // Already a plain 11-character YouTube video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed
  }

  try {
    const url = new URL(trimmed)
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '').slice(0, 11)
    }
    if (url.searchParams.get('v')) {
      return url.searchParams.get('v').slice(0, 11)
    }
    const pathMatch = url.pathname.match(/\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/)
    if (pathMatch) {
      return pathMatch[2]
    }
  } catch {
    // Fallback regex for partial URLs
    const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/)
    if (match) return match[1]
  }

  return trimmed
}

export function getYouTubeWatchUrl(urlOrId) {
  const id = extractYouTubeId(urlOrId)
  return id ? `https://www.youtube.com/watch?v=${id}` : '#'
}

export function getYouTubeEmbedUrl(urlOrId) {
  const id = extractYouTubeId(urlOrId)
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : ''
}

export function getYouTubeThumbnailUrl(urlOrId) {
  const id = extractYouTubeId(urlOrId)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

/**
 * Your Videos list.
 * Replace the sample entries below with your own YouTube video URLs or IDs.
 * `youtubeUrl` accepts a full YouTube URL (e.g. "https://www.youtube.com/watch?v=...")
 * or just the 11-character video ID.
 */
export const videos = [
  {
    id: 2,
    youtubeUrl: 'https://www.youtube.com/watch?v=aiVi5xlzFtA',
    title: 'Ohio Scenenery',
    title_vi: 'Ohio Scenenery',
    description: 'Watch "Ohio Scenenery" directly here or open it on YouTube.',
    description_vi: 'Xem video "Ohio Scenenery" trực tiếp tại đây hoặc mở trên YouTube.',
    publishedAt: '2026-12-30T04:04:41-08:00',
    tags: ['YouTube']
  },
  {
    id: 1,
    youtubeUrl: 'https://www.youtube.com/watch?v=bh3fPhJnXmo',
    title: 'Chiến thắng Kỷ Dậu',
    title_vi: 'Chiến thắng Kỷ Dậu',
    description: 'Watch "Chiến thắng Kỷ Dậu" directly here or open it on YouTube.',
    description_vi: 'Xem video "Chiến thắng Kỷ Dậu" trực tiếp tại đây hoặc mở trên YouTube.',
    publishedAt: '2026-12-29T21:17:33-08:00',
    tags: ['YouTube']
  }
]
