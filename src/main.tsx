import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import "./sass/app.scss"
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { CartProvider } from 'react-use-cart';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <MantineProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </MantineProvider>
    </StrictMode>
)
