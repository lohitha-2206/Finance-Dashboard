import React from 'react'
import '../styles/Header.css'

const Header = ({ darkMode, setDarkMode, role, setRole }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="header-title">Finance Dashboard</h1>
          <p className="header-subtitle">Personal analytics for income, expenses, and savings</p>
        </div>
        <div className="header-right">
          <div className="role-selector">
            <label htmlFor="role">Role:</label>
            <select 
              id="role"
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="role-dropdown"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button 
            className="dark-mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
      <div className="header-info">
        <p className="role-badge">
          {role === 'admin' ? 'Admin Mode - Full Access' : 'Viewer Mode - Read Only'}
        </p>
      </div>
    </header>
  )
}

export default Header
