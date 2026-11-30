import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { en } from './i18n/en'
import { vi } from './i18n/vi'

export type Lang = 'vi' | 'en'
export type TextKey = keyof typeof vi

const dictionaries: Record<Lang, Record<TextKey, string>> = { vi, en }

interface LanguageState {
    lang: Lang
    t: (key: TextKey) => string
    toggleLang: () => void
}

const LanguageContext = createContext<LanguageState | null>(null)

function readStoredLang(): Lang {
    try {
        return localStorage.getItem('lang') === 'en' ? 'en' : 'vi'
    } catch {
        return 'vi'
    }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>(readStoredLang)

    useEffect(() => {
        document.documentElement.lang = lang
        try {
            localStorage.setItem('lang', lang)
        } catch {
            // bỏ qua nếu trình duyệt chặn localStorage
        }
    }, [lang])

    const t = (key: TextKey) => dictionaries[lang][key]
    const toggleLang = () => setLang((l) => (l === 'vi' ? 'en' : 'vi'))

    return (
        <LanguageContext.Provider value={{ lang, t, toggleLang }}>
            {children}
        </LanguageContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageState {
    const ctx = useContext(LanguageContext)
    if (!ctx) throw new Error('useLanguage phải dùng trong LanguageProvider')
    return ctx
}
