import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTrack } from '../api'
import type { Track } from '../types'

function DetailPage() {
    const { id } = useParams<{ id: string }>()
    const [track, setTrack] = useState<Track | undefined>()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!id) return
        const controller = new AbortController()
        getTrack(id, controller.signal)
            .then((data) => {
                setTrack(data)
                setLoading(false)
            })
            .catch((e: unknown) => {
                if (e instanceof DOMException && e.name === 'AbortError') return
                setLoading(false)
            })
        return () => controller.abort()
    }, [id])

    if (loading) return <p className="p-8">Đang tải...</p>
    if (!track) return <p className="p-8">Không tìm thấy bài hát.</p>

    return (
        <main className="mx-auto max-w-2xl p-4">
            <Link to="/" className="text-brand underline">← Quay lại danh sách</Link>
            <h1 className="mt-4 text-3xl font-bold">{track.trackName}</h1>
            <p className="text-gray-700">{track.artistName}</p>
            <img
                src={track.artworkUrl100.replace('100x100', '300x300')}
                alt={`Ảnh bìa bài hát ${track.trackName}`}
                className="my-4 rounded"
            />
            <p>Thể loại: {track.primaryGenreName}</p>
            <p>Ngày phát hành: {new Date(track.releaseDate).toLocaleDateString('vi-VN')}</p>
            {track.previewUrl && <audio controls src={track.previewUrl} className="mt-4" />}
        </main>
    )
}

export default DetailPage