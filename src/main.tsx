import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource-variable/hanken-grotesk';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
