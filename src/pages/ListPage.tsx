import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { searchTracks } from '../api'
import type { Track } from '../types'

function ListPage() {
    const [tracks, setTracks] = useState<Track[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()
        searchTracks('vpop', controller.signal)
            .then((data) => {
                setTracks(data)
                setLoading(false)
            })
            .catch((e: unknown) => {
                if (e instanceof DOMException && e.name === 'AbortError') return
                setError('Có lỗi khi tải danh sách bài hát')
                setLoading(false)
            })
        return () => controller.abort()
    }, [])

    if (loading) return <p className="p-8">Đang tải...</p>
    if (error) return <p className="p-8 text-red-700">{error}</p>

    return (
        <main className="mx-auto max-w-7xl p-4">
            <h1 className="mb-4 text-3xl font-bold text-brand">Music Playlist</h1>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {tracks.map((t) => (
                    <li key={t.trackId} className="rounded-lg border p-3">
                        <Link to={`/item/${t.trackId}`} className="block">
                            <img
                                src={t.artworkUrl100}
                                alt={`Ảnh bìa bài hát ${t.trackName} của ${t.artistName}`}
                                className="mb-2 h-24 w-24 rounded"
                            />
                            <p className="font-semibold">{t.trackName}</p>
                            <p className="text-sm text-gray-700">{t.artistName}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    )
}

export default ListPage
