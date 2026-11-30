import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Track } from './types'

export const MAX_COMPARE = 3

interface CompareState {
    selected: Track[]
    isSelected: (id: number) => boolean
    toggle: (track: Track) => void
    clear: () => void
}

const CompareContext = createContext<CompareState | null>(null)

export function CompareProvider({ children }: { children: ReactNode }) {
    const [selected, setSelected] = useState<Track[]>([])

    const isSelected = (id: number) => selected.some((t) => t.trackId === id)

    const toggle = (track: Track) => {
        setSelected((prev) => {
            if (prev.some((t) => t.trackId === track.trackId)) {
                return prev.filter((t) => t.trackId !== track.trackId)
            }
            if (prev.length >= MAX_COMPARE) return prev
            return [...prev, track]
        })
    }

    const clear = () => setSelected([])

    return (
        <CompareContext.Provider value={{ selected, isSelected, toggle, clear }}>
            {children}
        </CompareContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCompare(): CompareState {
    const ctx = useContext(CompareContext)
    if (!ctx) throw new Error('useCompare phải dùng trong CompareProvider')
    return ctx
}