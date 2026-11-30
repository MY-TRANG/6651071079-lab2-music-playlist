export interface Track {
    trackId: number
    trackName: string
    artistName: string
    collectionName?: string
    artworkUrl100: string
    trackPrice?: number
    currency?: string
    releaseDate: string
    previewUrl?: string
    primaryGenreName: string
}

export interface ItunesResponse {
    results: Track[]
}