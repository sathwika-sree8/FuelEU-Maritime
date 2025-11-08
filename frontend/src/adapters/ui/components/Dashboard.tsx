import { useState } from 'react';
import type { TabType } from '../../../shared/types';
import RoutesTab from './RoutesTab';
import CompareTab from './CompareTab';
import BankingTab from './BankingTab';
import PoolingTab from './PoolingTab';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<TabType>('routes');

  const tabs: { key: TabType; label: string; icon: string }[] = [
    { key: 'routes', label: 'Routes', icon: '📍' },
    { key: 'compare', label: 'Compare', icon: '📊' },
    { key: 'banking', label: 'Banking', icon: '🏦' },
    { key: 'pooling', label: 'Pooling', icon: '🤝' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'routes':
        return <RoutesTab />;
      case 'compare':
        return <CompareTab />;
      case 'banking':
        return <BankingTab />;
      case 'pooling':
        return <PoolingTab />;
      default:
        return <RoutesTab />;
    }
  };

  return (
    <div className="app-container">
      <header className="dashboard-header">
        <h1 className="text-4xl font-bold mb-2">🚢 Fuel EU Maritime Compliance</h1>
        <p className="text-blue-100">Dashboard for EU Fuel Regulation Compliance Monitoring</p>
      </header>

      <nav className="tab-navigation">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`tab-button ${activeTab === tab.key ? 'active' : ''}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-6">
        <div className="card">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
