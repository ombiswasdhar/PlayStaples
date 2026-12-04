import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeConfigProvider } from './config/ThemeContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeConfigProvider>
      <App />
    </ThemeConfigProvider>
  </StrictMode>,
);
