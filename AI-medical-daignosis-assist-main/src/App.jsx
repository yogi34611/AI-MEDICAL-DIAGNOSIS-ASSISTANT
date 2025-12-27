import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState('chat');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <div className="app">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <div className="main-container">
          <Sidebar 
            isOpen={sidebarOpen} 
            currentView={currentView}
            setCurrentView={setCurrentView}
          />
          <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
            {currentView === 'chat' ? (
              <ChatInterface />
            ) : (
              <Dashboard />
            )}
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
