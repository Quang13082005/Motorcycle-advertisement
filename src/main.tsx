import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import { App } from './App';

const rootEl = document.getElementById('root')!;
const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

const app = (
  <StrictMode>
    <App pathname={pathname} />
  </StrictMode>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
