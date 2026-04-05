import React from 'react';
import './SidebarNav.css';

export default function SidebarNav({ activeView, setActiveView }) {
  const navItems = [
    { id: 'standings', title: 'ROUND ROBIN STANDINGS' },
    { id: 'bracket', title: 'ELIMINATION STAGE' },
    { id: 'results', title: 'RECENT MATCHES' },
    { id: 'teams', title: 'TEAMS DATABASE' }
  ];

  return (
    <nav className="sidebar-nav surface-container-highest">
      <div className="nav-brand">
        <h3 className="display-font text-gold">MLBB EVENT</h3>
      </div>
      <div className="nav-links">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-btn ${activeView === item.id ? 'active' : ''}`}
            onClick={() => setActiveView(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>
    </nav>
  );
}
