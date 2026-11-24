import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ComposantMartin from "./Components/ComposantMartin"
import ComposantSean from "./Components/ComposantSean"
import ComposantZimu from "./Components/ComposantZimu"
import { BrowserRouter, Route, Routes } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/Martin' element={<ComposantMartin />} />
        <Route path='/Zimu' element={<ComposantZimu />} />
        <Route path='/Sean' element={<ComposantSean />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
