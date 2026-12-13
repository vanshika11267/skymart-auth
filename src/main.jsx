import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import MystoreProvider from './contextapi/Auth.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MystoreProvider>
      <App />
    </MystoreProvider>
  </StrictMode>
);