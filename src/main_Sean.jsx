import { StrictMode } from 'react'
import ComposantSean from './Components/ComposantSean'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComposantSean />
  </StrictMode>,
)
