// Usado só no build: pré-renderiza o HTML da página (scripts/prerender.mjs).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
