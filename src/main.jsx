import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'

// === STARTUP ENV VALIDATION ===
// Runs once when the app boots. Check your browser console for these logs.
// If any key shows EMPTY/MISSING, fill it in your .env file and restart the dev server.
console.group('[SpacePulse] Startup Environment Check');
console.log(
  'VITE_NEWS_API_KEY:',
  import.meta.env.VITE_NEWS_API_KEY?.trim()
    ? `✓ Loaded (length: ${import.meta.env.VITE_NEWS_API_KEY.trim().length})`
    : `✗ EMPTY or MISSING — add to .env file`
);
console.log(
  'VITE_AI_TOKEN:',
  import.meta.env.VITE_AI_TOKEN?.trim()
    ? `✓ Loaded (length: ${import.meta.env.VITE_AI_TOKEN.trim().length})`
    : `✗ EMPTY or MISSING — add to .env file`
);
console.log('Mode:', import.meta.env.MODE);
console.log('Base URL:', import.meta.env.BASE_URL);
console.groupEnd();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
