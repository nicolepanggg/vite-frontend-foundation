import { useTranslation } from 'react-i18next';

const FooterView = () => {
    const { t } = useTranslation();
    return (
        <footer className="footer">
            {t('footer')}
        </footer>
    )
}

export default FooterView
