import type { Track } from '../types'

const STORAGE_KEY = 'music-organizer:library:v1'

export function loadTracks(fallback: Track[]): Track[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback

    return parsed.filter((item): item is Track => {
      if (typeof item !== 'object' || item === null) return false
      const track = item as Record<string, unknown>
      return (typeof track.id === 'string' || typeof track.id === 'number') &&
        typeof track.title === 'string' &&
        typeof track.artist === 'string' &&
        typeof track.album === 'string' &&
        typeof track.year === 'number' &&
        typeof track.duration === 'string' &&
        typeof track.liked === 'boolean'
    }).map(track => ({
      ...track,
      id: typeof track.id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(track.id)
        ? track.id
        : crypto.randomUUID(),
    }))
  } catch {
    return fallback
  }
}

export function saveTracks(tracks: Track[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks))
}
