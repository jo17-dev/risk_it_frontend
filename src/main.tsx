import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LogginPage from './pages/LogginPage'
import Error404Page from './pages/errors/Error404Page'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={LogginPage} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
