import { useMe } from './hooks/queries';
import AuthForm from './components/AuthForm';
import Header from './components/Header';
import CheckinModal from './components/CheckinModal';
import { utcTextToLocalDate } from './utils/dates';

export default function App() {

  console.log(utcTextToLocalDate('2026-11-15 23:35:15'));
  console.log(utcTextToLocalDate('2026-11-16 02:00:00'));
  const { data, isPending, isError } = useMe();

  let content;
  if (isPending) content = <p>Loading...</p>;
  else if (isError) content = <AuthForm />;
  else {
    content = (
      <>
        <p>Hello, {data.displayName}</p>
        <CheckinModal />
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