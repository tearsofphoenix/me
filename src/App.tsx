import { HomePage } from './pages/HomePage';
import { useSystemStatus } from './hooks/useSystemStatus';

export default function App() {
  const status = useSystemStatus();

  return <HomePage status={status} />;
}
