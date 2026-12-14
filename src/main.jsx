import { StrictMode } from 'react'
import App from './App'
import { createRoot } from 'react-dom/client'

import gsap from 'gsap';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Animation d'apparition des cartes

gsap.from(".Endroits img", {
    opacity: 0,
    duration: 1,
    stagger: 0.2,
});

