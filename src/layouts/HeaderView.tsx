import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const HeaderView = () => {
    const { t, i18n } = useTranslation();


    return (
        <header className="header">
            <div className="logo">
                <h1>logo</h1>
            </div>
            <div className="language-switcher" role="group" aria-label={t('language')}>
                <button type="button" aria-pressed={i18n.resolvedLanguage === 'en'} onClick={() => void i18n.changeLanguage('en')}>English</button>
                <button type="button" aria-pressed={i18n.resolvedLanguage === 'zh-TW'} onClick={() => void i18n.changeLanguage('zh-TW')}>繁體中文</button>
            </div>

            <NavLink to="/">{t('navigation.home')}</NavLink>
            <NavLink to="/about">{t('navigation.about')}</NavLink>
        </header>
    )
}

export default HeaderView
