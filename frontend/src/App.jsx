import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { Activity, LayoutDashboard, TrendingUp, MessageSquare, Settings as SettingsIcon, User } from 'lucide-react'

// Pages
import Overview from './pages/Overview'
import Forecasting from './pages/Forecasting'
import FeedbackNLP from './pages/FeedbackNLP'
import Settings from './pages/Settings'
import Profile from './pages/Profile'

function App() {
  return (
    <Router>
      <div className="dashboard-container">
        
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="logo-area animate-fade-in" style={{ animationDelay: '0s' }}>
            <Activity className="logo-icon" />
            <span>Nexus Analytics</span>
          </div>
          <nav className="nav-menu animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <NavLink to="/" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")} end>
              <LayoutDashboard size={20} />
              Overview
            </NavLink>
            <NavLink to="/forecasting" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              <TrendingUp size={20} />
              Forecasting
            </NavLink>
            <NavLink to="/nlp" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              <MessageSquare size={20} />
              Feedback NLP
            </NavLink>
            
            <div style={{marginTop: 'auto'}}>
                <NavLink to="/settings" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
                  <SettingsIcon size={20} />
                  Settings
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
                  <User size={20} />
                  Profile
                </NavLink>
            </div>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/forecasting" element={<Forecasting />} />
            <Route path="/nlp" element={<FeedbackNLP />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

      </div>
    </Router>
  )
}

export default App
