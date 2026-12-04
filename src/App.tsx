/*
lazy: Downloads a component only when it needs to be displayed.
Suspense: Displays a loading indicator while the component is being downloaded.
*/

import '@/styles/App.css';
import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';

const HomeView = lazy(() => import('@/features/HomeView'));
const FooterView = lazy(() => import('@/layouts/FooterView'));
const HeaderView = lazy(() => import('@/layouts/HeaderView'));
const AboutView = lazy(() => import('@/features/AboutView'));

function App() {
  const { t } = useTranslation();

  return (
    <Suspense fallback={<p role="status">{t('loading')}</p>}>
      <HeaderView />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/about" element={<AboutView />} />
      </Routes>
      <FooterView />

    </Suspense>
  )
}

export default App
