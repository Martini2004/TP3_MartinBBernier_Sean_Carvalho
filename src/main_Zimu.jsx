import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ComposantZimu from './Components/ComposantZimu'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComposantZimu />
  </StrictMode>,
)
