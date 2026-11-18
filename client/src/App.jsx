import { useMe } from './hooks/queries';
import AuthForm from './components/AuthForm';

export default function App() {
    const { data, isPending, isError } = useMe();

    if (isPending) return <p>Loading...</p>;
    if (isError) return <AuthForm/>;
  
    return <p>Hello, {data.displayName}</p>;
  }