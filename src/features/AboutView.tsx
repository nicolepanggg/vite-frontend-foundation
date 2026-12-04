import { useTranslation } from 'react-i18next';

const AboutView = () => {
    const { t } = useTranslation();
    return (
        <main className="tpl-about-us">
            {t('about.description')}
        </main>
    )
}

export default AboutView
