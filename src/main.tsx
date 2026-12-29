import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// Fontes: @font-face em index.css + preload no index.html (AUD-04
// 2026-12-29, CLS de troca tardia sob rede lenta).
import App from './App';

// Frame-buster: script classico no <head> (public/frame-buster.js),
// antes deste modulo — ver index.html.

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root não encontrado.');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
