import { useCallback, useEffect, useState } from 'react';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import './App.css';

export default function App() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <>
      <Dashboard onNotify={showToast} />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
