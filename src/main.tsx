import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LogginPage from './pages/LogginPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={LogginPage} />
        <Route path='/log-in' Component={LogginPage} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
