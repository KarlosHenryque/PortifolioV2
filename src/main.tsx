import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Fontes auto-hospedadas (só latin e pesos usados): sem CSS bloqueante de outra origem
import '@fontsource/syne/latin-700.css'
import '@fontsource/syne/latin-800.css'
import '@fontsource-variable/dm-sans/wght.css'
import './index.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// No build o HTML vem pré-renderizado (hidrata); no dev, renderiza do zero
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
