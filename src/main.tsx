import { createRoot } from 'react-dom/client';
import { preloadInitialProof } from './data/loadProof';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

// Let Vite reject failed lazy imports. The reader handles obsolete chunks, while
// background sync and pack downloads must be allowed to report failure and retry.
// Kick off initial chapter + renderer chunk download immediately before React mounts
// App handles presentation and retry. The early preload can fail before mount.
void preloadInitialProof().catch(() => {});

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
