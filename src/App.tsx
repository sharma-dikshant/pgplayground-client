import { useEffect, useState } from 'react';
import { createUserSession } from './services/api';
import { MainLayout } from './components/Layout/MainLayout';
import './index.css';

function App() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initSession = async () => {
      const id = await createUserSession();
      if (id) {
        setUserId(id);
      } else {
        // Handle critical failure (e.g. backend down)
        console.error("Critical: Could not establish session.");
      }
      setLoading(false);
    };
    initSession();
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Initializing Session...</p>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="error-screen">
        <h1>Service Unavailable</h1>
        <p>Could not connect to the backend. Please ensure the server is running on port 3001.</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return <MainLayout userId={userId} />;
}

export default App;
