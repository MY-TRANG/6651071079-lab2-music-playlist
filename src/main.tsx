import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { CompareProvider } from './CompareContext'
import { LanguageProvider } from './LanguageContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <CompareProvider>
          <App />
        </CompareProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)