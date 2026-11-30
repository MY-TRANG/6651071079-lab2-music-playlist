import { Link } from 'react-router-dom'
import { useCompare } from '../CompareContext'
import { formatCurrency } from '../utils'

function ComparePage() {
    const { selected, toggle, clear } = useCompare()

    if (selected.length < 2) {
        return (
            <main className="mx-auto max-w-3xl p-4">
                <Link to="/" className="text-brand-dark underline">← Quay lại danh sách</Link>
                <p className="mt-4">Hãy chọn ít nhất 2 bài hát ở trang danh sách để so sánh.</p>
            </main>
        )
    }

    const rows: { label: string; value: (i: number) => string }[] = [
        { label: 'Nghệ sĩ', value: (i) => selected[i].artistName },
        { label: 'Album', value: (i) => selected[i].collectionName ?? '—' },
        { label: 'Thể loại', value: (i) => selected[i].primaryGenreName },
        {
            label: 'Ngày phát hành',
            value: (i) => new Date(selected[i].releaseDate).toLocaleDateString('vi-VN'),
        },
        {
            label: 'Giá',
            value: (i) => {
                const p = selected[i].trackPrice
                return p !== undefined && p >= 0 ? formatCurrency(p, selected[i].currency ?? 'USD') : '—'
            },
        },
    ]

    return (
        <main className="mx-auto max-w-5xl p-4">
            <Link to="/" className="text-brand-dark underline">← Quay lại danh sách</Link>
            <h1 className="my-4 text-3xl font-bold text-brand">So sánh bài hát</h1>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr>
                            <th className="border p-2" scope="col">Tiêu chí</th>
                            {selected.map((t) => (
                                <th key={t.trackId} className="border p-2 align-top" scope="col">
                                    <img
                                        src={t.artworkUrl100}
                                        alt={`Ảnh bìa bài hát ${t.trackName}`}
                                        className="mb-2 h-20 w-20 rounded"
                                    />
                                    <p>{t.trackName}</p>
                                    <button
                                        type="button"
                                        onClick={() => toggle(t)}
                                        className="mt-1 text-sm text-red-700 underline"
                                    >
                                        Bỏ khỏi so sánh
                                    </button>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((r) => (
                            <tr key={r.label}>
                                <th className="border p-2 font-medium" scope="row">{r.label}</th>
                                {selected.map((t, i) => (
                                    <td key={t.trackId} className="border p-2">{r.value(i)}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <button
                type="button"
                onClick={clear}
                className="mt-4 rounded bg-brand-dark px-3 py-1.5 font-medium text-white"
            >
                Xóa tất cả
            </button>
        </main>
    )
}

export default ComparePage
