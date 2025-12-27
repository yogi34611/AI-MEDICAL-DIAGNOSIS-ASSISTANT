import React from 'react';
import { Menu, Stethoscope } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="logo">
          <div className="logo-icon-wrapper">
            <Stethoscope size={32} className="logo-icon" />
          </div>
          <div className="logo-text">
            <h1>MediAid Navigator</h1>
            <p>AI-Powered Health Assistant</p>
          </div>
        </div>
      </div>
      <div className="header-right">
        <div className="status-indicator">
          <span className="status-dot"></span>
          <span>System Online</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
