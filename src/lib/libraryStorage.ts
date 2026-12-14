import type { Track } from '../types'

const STORAGE_KEY = 'music-organizer:library:v1'

export function loadTracks(fallback: Track[]): Track[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback
    return parsed.filter((item): item is Track =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'number' &&
      typeof item.title === 'string' &&
      typeof item.artist === 'string' &&
      typeof item.album === 'string' &&
      typeof item.year === 'number' &&
      typeof item.duration === 'string' &&
      typeof item.liked === 'boolean'
    )
  } catch {
    return fallback
  }
}

export function saveTracks(tracks: Track[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks))
}
