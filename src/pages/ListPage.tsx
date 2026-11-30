import { MAX_COMPARE, useCompare } from '../CompareContext'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { searchTracks } from '../api'
import type { Track } from '../types'
import { formatCurrency } from '../utils'
import { useLanguage } from '../LanguageContext'

function validPrice(t: Track): number | undefined {
    return t.trackPrice !== undefined && t.trackPrice >= 0 ? t.trackPrice : undefined
}

const inputClass = 'w-full rounded border border-gray-400 px-2 py-1'

function ListPage() {
    const [tracks, setTracks] = useState<Track[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [fromDate, setFromDate] = useState('')
    const [toDate, setToDate] = useState('')
    const { selected, isSelected, toggle } = useCompare()
    const { t } = useLanguage()

    useEffect(() => {
        const controller = new AbortController()
        searchTracks('vpop', controller.signal)
            .then((data) => {
                setTracks(data)
                setLoading(false)
            })
            .catch((e: unknown) => {
                if (e instanceof DOMException && e.name === 'AbortError') return
                setError('load')
                setLoading(false)
            })
        return () => controller.abort()
    }, [])

    const filtered = useMemo(() => {
        return tracks.filter((t) => {
            if (minPrice !== '' || maxPrice !== '') {
                const price = validPrice(t)
                if (price === undefined) return false
                if (minPrice !== '' && price < Number(minPrice)) return false
                if (maxPrice !== '' && price > Number(maxPrice)) return false
            }
            const time = new Date(t.releaseDate).getTime()
            if (fromDate !== '' && time < new Date(`${fromDate}T00:00:00`).getTime()) return false
            if (toDate !== '' && time > new Date(`${toDate}T23:59:59`).getTime()) return false
            return true
        })
    }, [tracks, minPrice, maxPrice, fromDate, toDate])

    function resetFilters() {
        setMinPrice('')
        setMaxPrice('')
        setFromDate('')
        setToDate('')
    }

    if (loading) return <p className="p-8">{t('loading')}</p>
    if (error) return <p className="p-8 text-red-700">{t('loadError')}</p>

    return (
        <main className="mx-auto max-w-7xl p-4">
            <h1 className="mb-4 text-3xl font-bold text-brand">{t('appTitle')}</h1>

            <section
                aria-label={t('filters')}
                className="mb-4 grid grid-cols-1 gap-3 rounded-lg border p-3 sm:grid-cols-2 lg:grid-cols-5"
            >
                <div>
                    <label htmlFor="minPrice" className="block text-sm font-medium">
                        {t('priceFrom')}
                    </label>
                    <input
                        id="minPrice"
                        type="number"
                        min="0"
                        step="0.01"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className={inputClass}
                    />
                </div>
                <div>
                    <label htmlFor="maxPrice" className="block text-sm font-medium">
                        {t('priceTo')}
                    </label>
                    <input
                        id="maxPrice"
                        type="number"
                        min="0"
                        step="0.01"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className={inputClass}
                    />
                </div>
                <div>
                    <label htmlFor="fromDate" className="block text-sm font-medium">
                        {t('dateFrom')}
                    </label>
                    <input
                        id="fromDate"
                        type="date"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                        className={inputClass}
                    />
                </div>
                <div>
                    <label htmlFor="toDate" className="block text-sm font-medium">
                        {t('dateTo')}
                    </label>
                    <input
                        id="toDate"
                        type="date"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                        className={inputClass}
                    />
                </div>
                <div className="flex items-end">
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="w-full rounded bg-brand-dark px-3 py-1.5 font-medium text-white"
                    >
                        {t('clearFilters')}
                    </button>
                </div>
            </section>

            <p className="mb-3 text-sm" aria-live="polite">
                {t('compareChecked')}: {selected.length}/{MAX_COMPARE}{' '}
                {selected.length >= 2 && (
                    <Link to="/compare" className="font-medium text-brand-dark underline">
                        {t('viewCompare')}
                    </Link>
                )}
            </p>

            <p className="mb-3 text-sm text-gray-700" aria-live="polite">
                {t('showing')} {filtered.length} / {tracks.length} {t('songs')}
            </p>

            {filtered.length === 0 ? (
                <p>{t('noResults')}</p>
            ) : (
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filtered.map((t) => {
                        const price = validPrice(t)
                        return (
                            <li key={t.trackId} className="rounded-lg border p-3">
                                <Link to={`/item/${t.trackId}`} className="block">
                                    <img
                                        src={t.artworkUrl100}
                                        alt={`Ảnh bìa bài hát ${t.trackName} của ${t.artistName}`}
                                        className="mb-2 h-24 w-24 rounded"
                                    />
                                    <p className="font-semibold">{t.trackName}</p>
                                    <p className="text-sm text-gray-700">{t.artistName}</p>
                                    <p className="text-sm text-gray-700">
                                        {new Date(t.releaseDate).toLocaleDateString('vi-VN')}
                                        {price !== undefined && ` · ${formatCurrency(price, t.currency ?? 'USD')}`}
                                    </p>
                                </Link>
                                <label className="mt-2 flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={isSelected(t.trackId)}
                                        disabled={!isSelected(t.trackId) && selected.length >= MAX_COMPARE}
                                        onChange={() => toggle(t)}
                                    />
                                    {t('compare')}
                                </label>
                            </li>
                        )
                    })}
                </ul>
            )}
        </main>
    )
}

export default ListPage