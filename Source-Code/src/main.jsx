import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

// Bundled offline fonts (no CDN / internet needed!)
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import '@fontsource/nunito/500.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';

import './index.css';
import App from './App.jsx';

async function initNativeUI() {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setBackgroundColor({ color: '#4AA8FF' });
    await StatusBar.setStyle({ style: Style.Light });
  } catch {
    // Safe no-op if StatusBar plugin unavailable
  }
  try {
    await SplashScreen.hide({ fadeOutDuration: 350 });
  } catch {
    // Safe no-op if SplashScreen plugin unavailable
  }
}

initNativeUI();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
