import { useMe } from './hooks/queries';

export default function App() {
    const { data, isPending, isError } = useMe();

    if (isPending) return <p>Loading...</p>;
    if (isError) return <p>Logged out</p>;
  
    return <p>Hello, {data.displayName}</p>;
  }