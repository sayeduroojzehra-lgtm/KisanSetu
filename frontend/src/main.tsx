import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

// Register Service Worker with automatic updates
registerSW({
  immediate: true,
  onNeedRefresh() {
    console.log('[KisanSetu PWA] New content available; automatic background update triggered.');
  },
  onOfflineReady() {
    console.log('[KisanSetu PWA] App ready to work offline.');
  },
  onRegistered(registration) {
    if (registration) {
      // Periodically check for service worker updates every hour
      setInterval(() => {
        registration.update();
      }, 60 * 60 * 1000);
    }
  },
  onRegisterError(error) {
    console.error('[KisanSetu PWA] Service Worker registration failed:', error);
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
