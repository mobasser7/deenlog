import { useMe } from './hooks/queries';
import { utcTextToLocalDate } from './utils/dates';
import AuthForm from './components/AuthForm';
import Header from './components/Header';
import CheckinModal from './components/CheckinModal';
import HeatmapSection from './components/HeatmapSection';

export default function App() {
  const { data, isPending, isError } = useMe();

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