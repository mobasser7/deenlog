import { useEffect } from 'react';
import { useMe } from './hooks/queries';
import { useUiStore } from './store/uiStore';
import { utcTextToLocalDate } from './utils/dates';
import Header from './components/Header';
import AuthForm from './components/AuthForm';
import CheckinModal from './components/CheckinModal';
import HeatmapSection from './components/HeatmapSection';
import Footer from './components/Footer';

export default function App() {
  const { data, isPending } = useMe();
  const theme = useUiStore((state) => state.theme);

  // 'system' removes the attribute so the prefers-color-scheme rule in index.css applies.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = theme;
    }
  }, [theme]);

  return (
    <>
      <Header />
      {isPending ? (
        <p>Loading...</p>
      ) : data ? (
        <>
          <div className="greeting-row">
            <p>Assalamualaikum, {data.displayName}</p>
            <CheckinModal />
          </div>
          <HeatmapSection joinDate={utcTextToLocalDate(data.createdAt)} />
        </>
      ) : (
        <AuthForm />
      )}
        <Footer />
    </>
  );
}