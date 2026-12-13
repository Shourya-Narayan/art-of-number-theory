import { createRoot } from 'react-dom/client';
import { preloadInitialProof } from './data/loadProof';
import { installGlobalChunkRecovery } from './lib/chunkRecovery';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

installGlobalChunkRecovery();

// Kick off initial chapter + renderer chunk download immediately before React mounts
void preloadInitialProof();

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
