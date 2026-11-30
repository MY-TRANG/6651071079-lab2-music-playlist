import { useLanguage } from '../LanguageContext'

function LanguageSwitcher() {
    const { lang, t, toggleLang } = useLanguage()
    return (
        <button
            type="button"
            onClick={toggleLang}
            aria-label={t('switchLang')}
            className="rounded border border-brand-dark px-3 py-1 font-medium text-brand-dark"
        >
            {lang === 'vi' ? 'EN' : 'VI'}
        </button>
    )
}

export default LanguageSwitcher