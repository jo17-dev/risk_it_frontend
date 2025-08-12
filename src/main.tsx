import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LogginPage from './pages/LogginPage'
import SignUpPage from './pages/SignUpPage'
import CustomThemeProvider from './providers/CustomThemeProvider'
import DashboardPage from './pages/DashboardPage'
import Error404Page from './pages/errors/Error404Page'
import Error401Page from './pages/errors/Error401Page'
import Error500Page from './pages/errors/Error500Page'
import UserAuthProvider from './providers/UserAuthProvider'
import ProvidersPage from './pages/ProvidersPage'
import SignalsPage from './pages/SignalsPage'
import CurrentTradesPage from './pages/CurrentTradesPage'
import TradesHistoryPage from './pages/TradesHIstoryPage'
import AddProviderPage from './pages/AddProviderPage'
import ProvidersMarketPage from './pages/ProvidersMarketPage'
import PricingPage from './pages/PricingPage'
import ContactUsPage from './pages/ContactUsPage'
import LiveHelpPage from './pages/LiveHelpPage'
import FAQPage from './pages/FAQPage'
import MyAccountPage from './pages/MyAccountPage'
import AddTradingAgentPage from './pages/AddTradingAgentPage'
import TradingAgentsPage from './pages/TradingAgentsPage'
import TradingAgentViewPage from './pages/TradingAgentViewPage'
import axios from 'axios'
import EditProviderPage from './pages/EditProviderPage'

axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <CustomThemeProvider>
        <UserAuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path='/' Component={LogginPage} />
              <Route path='/log-in' Component={LogginPage} />
              <Route path='/sign-up' Component={SignUpPage} />
              <Route path='/dashboard' Component={DashboardPage} />
              <Route path='/dashboard/subscriptions' Component={DashboardPage} />
              <Route path='/dashboard/providers' Component={ProvidersPage} />
              <Route path='/dashboard/providers/market' Component={ProvidersMarketPage} />
              <Route path='/dashboard/providers/add' Component={AddProviderPage} />
              <Route path='/dashboard/providers/:id' Component={EditProviderPage} />
              <Route path='/dashboard/signals' Component={SignalsPage} />
              <Route path='/dashboard/trades' Component={TradesHistoryPage} />
              <Route path='/dashboard/trades/currents' Component={CurrentTradesPage} />
              <Route path='/dashboard/trading_agents' Component={TradingAgentsPage} />
              <Route path='/dashboard/trading_agents/add' Component={AddTradingAgentPage} />
              <Route path='/dashboard/trading_agents/view' Component={TradingAgentViewPage} />
              <Route path='/dashboard/pricing' Component={PricingPage} />
              <Route path='/dashboard/contact' Component={ContactUsPage} />
              <Route path='/dashboard/live_help' Component={LiveHelpPage} />
              <Route path='/dashboard/faq' Component={FAQPage} />
              <Route path='/dashboard/my_account' Component={MyAccountPage} />
              <Route path='/500' Component={Error500Page} />
              <Route path='/401' Component={Error401Page} />
              <Route path='*' Component={Error404Page} />
            </Routes>
          </BrowserRouter>
        </UserAuthProvider>
      </CustomThemeProvider>
  </StrictMode>,
)