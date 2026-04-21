import { useState } from 'react';
import { ViewType } from './types';
import DashboardLayout from './layouts/DashboardLayout';

// View Components
import DashboardView from './pages/DashboardView';
import LibraryView from './pages/LibraryView';
import CasesView from './pages/CasesView';
import AIView from './pages/AIView';
import ContractsView from './pages/ContractsView';
import BillingView from './pages/BillingView';
import CloudView from './pages/CloudView';
import SettingsView from './pages/SettingsView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView />;
      case 'library': return <LibraryView />;
      case 'cases': return <CasesView />;
      case 'contracts': return <ContractsView />;
      case 'ai': return <AIView />;
      case 'billing': return <BillingView />;
      case 'cloud': return <CloudView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <DashboardLayout currentView={currentView} setCurrentView={setCurrentView}>
      {renderView()}
    </DashboardLayout>
  );
}
