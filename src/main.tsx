import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LogginPage from './pages/LogginPage'
import SignUpPage from './pages/SignUpPage'
import CustomThemeProvider from './providers/CustomThemeProvider'
import DashboardPage from './pages/DashboardPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <CustomThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' Component={LogginPage} />
          <Route path='/log-in' Component={LogginPage} />
          <Route path='/sign-up' Component={SignUpPage} />
          <Route path='/dashboard' Component={DashboardPage} />
          <Route path='/dashboard/subscriptions' Component={DashboardPage} />
        </Routes>
      </BrowserRouter>
      </CustomThemeProvider>
  </StrictMode>,
)
