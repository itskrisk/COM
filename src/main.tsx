import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext.tsx'
import { MockDatabaseProvider } from './context/MockDatabaseContext.tsx'
import { CartProvider } from './context/CartContext.tsx'

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <MockDatabaseProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </MockDatabaseProvider>
    </AuthProvider>
  </StrictMode>,
)

