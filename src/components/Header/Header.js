import React from 'react';
import './Header.css';

const Header = ({ onNavigate }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-container">
          <div className="logo">⚓</div>
          <h1 className="header-title">PortSense</h1>
        </div>
        <p className="header-subtitle">Surveillance environnementale</p>
        <nav className="header-nav">
          <button className="nav-button" onClick={() => onNavigate('landing')}>
            Accueil
          </button>
          <button className="nav-button" onClick={() => onNavigate('dashboard')}>
            Dashboard
          </button>
          <button className="nav-button" onClick={() => onNavigate('simulation')}>
            Simulation
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

