import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LogginPage from './pages/LogginPage'
import SignUpPage from './pages/SignUpPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={LogginPage} />
        <Route path='/log-in' Component={LogginPage} />
        <Route path='/sign-up' Component={SignUpPage} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
