import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ComposantZimu from './Components/ComposantZimu.jsx'
import "./Zimu.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComposantZimu />
  </StrictMode>
);
