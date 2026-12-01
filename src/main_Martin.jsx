import { StrictMode } from 'react'
import ComposantMartin from "./Components/ComposantMartin"
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComposantMartin />
  </StrictMode>,
)
