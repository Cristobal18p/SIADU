import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { ToastProvider } from './components/ui/Toast.jsx'
import './index.css'

const montar = () =>
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter>
        <ToastProvider>
          <App />
        </ToastProvider>
      </BrowserRouter>
    </React.StrictMode>
  )

// Demo pública: la API simulada corre en el navegador
if (import.meta.env.MODE === 'demo') {
  import('../mock-server/demo.js').then(({ iniciarDemo }) => {
    iniciarDemo()
    montar()
  })
} else {
  montar()
}
