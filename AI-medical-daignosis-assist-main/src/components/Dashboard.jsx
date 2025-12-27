import React from 'react';
import { TrendingUp, Users, FileText, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { icon: Users, label: 'Total Patients', value: '1,247', change: '+12%', color: '#4f46e5' },
    { icon: FileText, label: 'Consultations', value: '856', change: '+8%', color: '#06b6d4' },
    { icon: TrendingUp, label: 'Accuracy Rate', value: '94.2%', change: '+2.1%', color: '#10b981' },
    { icon: AlertCircle, label: 'Critical Cases', value: '23', change: '-5%', color: '#ef4444' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p className="dashboard-subtitle">Monitor your medical assistant performance</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
                <Icon size={24} style={{ color: stat.color }} />
              </div>
              <div className="stat-details">
                <p className="stat-label">{stat.label}</p>
                <h3 className="stat-value">{stat.value}</h3>
                <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                  {stat.change} from last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">💬</div>
              <div className="activity-details">
                <p className="activity-title">New consultation started</p>
                <p className="activity-time">2 minutes ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">📊</div>
              <div className="activity-details">
                <p className="activity-title">Report generated</p>
                <p className="activity-time">1 hour ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">✅</div>
              <div className="activity-details">
                <p className="activity-title">Diagnosis completed</p>
                <p className="activity-time">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="system-info">
          <h3>System Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Model Version</span>
              <span className="info-value">v2.4.1</span>
            </div>
            <div className="info-item">
              <span className="info-label">Last Updated</span>
              <span className="info-value">Nov 15, 2025</span>
            </div>
            <div className="info-item">
              <span className="info-label">API Status</span>
              <span className="info-value status-online">● Online</span>
            </div>
            <div className="info-item">
              <span className="info-label">Response Time</span>
              <span className="info-value">1.2s avg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
