// import {useAccountSearchByUserId} from '@/router/Controller';
import { useTranslation } from 'react-i18next';

const HomeView = () => {
    const { t } = useTranslation();
    // const { data } = useAccountSearchByUserId();

    return (
        <main className="tpl-index">
            <h1>{t('home.title')}</h1>
            <p>{t('home.description')}</p>
        </main>
    )
}

export default HomeView
