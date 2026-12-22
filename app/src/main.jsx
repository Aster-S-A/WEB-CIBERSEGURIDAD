import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilo.css'
import App from './App.jsx'

const raiz = document.getElementById('root')
const datos = { ...raiz.dataset }

createRoot(raiz).render(
  <StrictMode>
    <App contacto={datos} />
  </StrictMode>,
)
