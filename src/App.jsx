import React, { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DocumentPanel } from './components/dashboard/DocumentPanel';
import { StatusPanel } from './components/dashboard/StatusPanel';
import { LoginPage } from './components/auth/LoginPage';
import { TopNav } from './components/layout/TopNav';
import { CollaborationView } from './components/collaboration/CollaborationView';
import { PRODUCTS } from './lib/data';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(PRODUCTS[0]);
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'collaboration'

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleViewTwin = () => {
    setCurrentView('dashboard');
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <TopNav
        currentProduct={currentProduct}
        onProductChange={setCurrentProduct}
        onLogout={handleLogout}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {currentView === 'dashboard' ? (
        <main className="flex-1 p-4 md:p-6 overflow-hidden flex flex-col max-w-[1920px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full min-h-[800px]">
            {/* Left Column: Status & 3D Twin (Visual Focus) */}
            <div className="lg:col-span-1 h-full min-h-0 flex flex-col">
              <StatusPanel product={currentProduct} />
            </div>

            {/* Right Column: Documentation (Data Focus) */}
            <div className="lg:col-span-1 h-full min-h-0 flex flex-col">
              <DocumentPanel product={currentProduct} />
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1 overflow-hidden">
          <CollaborationView onViewTwin={handleViewTwin} />
        </main>
      )}
    </div>
  );
}

export default App;
