import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/base.css'
import { App } from './App'
import { AuthProvider } from './lib/auth'
import { ToastProvider } from './components/ui/Toast'

document.documentElement.dataset.theme = localStorage.getItem('ledgerly.theme') || 'light'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
