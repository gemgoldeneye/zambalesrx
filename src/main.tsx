import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import './styles/index.css';

if (import.meta.env.DEV) {
  // Fire-and-forget; if it fails (e.g. import resolution issue) we don't want
  // it to block app startup.
  void import('./lib/devAxe').then((m) => m.startDevAxe());
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
