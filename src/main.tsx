import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DSThemeProvider, LifeSGTheme } from '@lifesg/react-design-system'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DSThemeProvider theme={LifeSGTheme}>
      <App />
    </DSThemeProvider>
  </StrictMode>,
)
