import './lib/funcsea-runtime-compat';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { CONSENT, loadAdScripts, readConsent, startPosthog } from './lib/analytics';
import './index.css';

loadAdScripts();
if (readConsent() === CONSENT.granted) startPosthog();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
