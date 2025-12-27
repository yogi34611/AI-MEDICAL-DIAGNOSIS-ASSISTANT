import React from 'react';
import { MessageSquare, LayoutDashboard, History, Settings, FileText } from 'lucide-react';

const Sidebar = ({ isOpen, currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'chat', icon: MessageSquare, label: 'Chat Assistant', badge: null },
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null },
    { id: 'history', icon: History, label: 'History', badge: '12' },
    { id: 'reports', icon: FileText, label: 'Reports', badge: null },
    { id: 'settings', icon: Settings, label: 'Settings', badge: null },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${currentView === item.id ? 'active' : ''}`}
              onClick={() => setCurrentView(item.id)}
            >
              <Icon size={20} />
              {isOpen && (
                <>
                  <span className="sidebar-label">{item.label}</span>
                  {item.badge && <span className="sidebar-badge">{item.badge}</span>}
                </>
              )}
            </button>
          );
        })}
      </nav>
      
      {isOpen && (
        <div className="sidebar-footer">
          <div className="quick-stats">
            <div className="stat-item">
              <span className="stat-label">Total Consultations</span>
              <span className="stat-value">127</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">This Month</span>
              <span className="stat-value">24</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
