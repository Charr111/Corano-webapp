import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof navigator !== 'undefined' && typeof document !== 'undefined') {
  const ua = navigator.userAgent || '';
  const isIosDevice =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInAppBrowser =
    /Instagram|FBAN|FBAV|FBIOS|FB_IAB|TikTok|BytedanceWebview|Musical_ly|Line\//i.test(ua);

  if (isIosDevice && isInAppBrowser) {
    document.documentElement.classList.add('ios-iab');
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

