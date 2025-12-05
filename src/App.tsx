import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import TenantDashboard from './pages/tenant/TenantDashboard'
import PropertiesPage from './pages/PropertiesPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/dashboard" element={<TenantDashboard />} />
      </Routes>
    </Router>
  )
}

export default App
