import type { ItunesResponse, Track } from './types'

export async function searchTracks(term: string, signal?: AbortSignal): Promise<Track[]> {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=50&country=vn`
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error('Không tải được dữ liệu')
    const data = (await res.json()) as ItunesResponse
    return data.results
}

export async function getTrack(id: string, signal?: AbortSignal): Promise<Track | undefined> {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${encodeURIComponent(id)}&country=vn`, { signal })
    if (!res.ok) throw new Error('Không tải được dữ liệu')
    const data = (await res.json()) as ItunesResponse
    return data.results[0]
}
