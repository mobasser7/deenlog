import { useEffect } from 'react';
import { useMe } from './hooks/queries';
import { useUiStore } from './store/uiStore';
import { utcTextToLocalDate } from './utils/dates';
import AuthForm from './components/AuthForm';
import Header from './components/Header';
import CheckinModal from './components/CheckinModal';
import HeatmapSection from './components/HeatmapSection';

export default function App() {
  const { data, isPending, isError } = useMe();
  const theme = useUiStore((state) => state.theme);

  // Copy the theme onto <html> so CSS can pick colors from data-theme.
  // 'system' removes the attribute and lets the browser's setting decide.
  // Lives in App so it also applies on the login screen.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.dataset.theme = theme;
    }
  }, [theme]);

  let content;
  if (isPending) content = <p>Loading...</p>;
  else if (isError) content = <AuthForm />;
  else {
    content = (
      <>
        <p>Hello, {data.displayName}</p>
        <CheckinModal />
        <HeatmapSection joinDate={utcTextToLocalDate(data.createdAt)} />
      </>
    );
  }

  return (
    <>
      <Header />
      {content}
    </>
  );
}