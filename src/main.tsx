import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted Inter (variable font). Avoids a render-blocking request to Google
// Fonts and gives us every weight (400-800) from a single file.
import '@fontsource-variable/inter';
import './index.css';
import { App } from './App';

const rootElement = document.getElementById('root');

// Fail loudly if index.html is missing #root, instead of a silent blank page.
if (!rootElement) {
  throw new Error('Root element #root not found in index.html');
}

createRoot(rootElement).render(
  // StrictMode double-invokes effects in development, which surfaces missing
  // cleanups (e.g. the event listeners in Header) early.
  <StrictMode>
    <App />
  </StrictMode>,
);
