import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/space-grotesk';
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
