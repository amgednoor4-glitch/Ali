import React from 'react';
import { ViewType } from '../types';
import Sidebar from '../components/Sidebar';
import TopNavbar from '../components/TopNavbar';

interface Props {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  children: React.ReactNode;
}

export default function DashboardLayout({ currentView, setCurrentView, children }: Props) {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* Sidebar */}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
