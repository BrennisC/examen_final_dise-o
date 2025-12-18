import React, { useState } from 'react';
import { View, Role, Patient } from './types';
import { Dashboard } from './components/Dashboard';
import { Consultation } from './components/Consultation';
import { ClientPortal } from './components/ClientPortal';
import { Inventory } from './components/Inventory';
import { Agenda } from './components/Agenda';
import { Patients } from './components/Patients';
import { Billing } from './components/Billing';
import { Button } from './components/ui';
import { LayoutDashboard, Calendar, Users, FileText, Settings, LogOut, Search, Bell, ShoppingBag, CreditCard } from 'lucide-react';
import { AppProvider } from './context/AppContext';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const [userRole, setUserRole] = useState<Role>('VET');
  const [selectedPatientForConsult, setSelectedPatientForConsult] = useState<Patient | null>(null);

  // Router Switch
  const renderView = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard navigateTo={setCurrentView} />;
      case 'CONSULTATION':
        if (!selectedPatientForConsult) return <Patients onSelectPatient={(p) => { setSelectedPatientForConsult(p); setCurrentView('CONSULTATION'); }} />;
        return <Consultation patient={selectedPatientForConsult} onClose={() => { setSelectedPatientForConsult(null); setCurrentView('PATIENTS'); }} />;
      case 'CLIENT_PORTAL':
        return <ClientPortal userEmail="owner@example.com" />;
      case 'INVENTORY':
          return <Inventory />;
      case 'AGENDA':
        return <Agenda />;
      case 'PATIENTS':
      case 'REGISTRATION': // Handled inside Patients component state
          return <Patients onSelectPatient={(p) => { setSelectedPatientForConsult(p); setCurrentView('CONSULTATION'); }} />;
      case 'BILLING':
          return <Billing />;
      default:
        return <Dashboard navigateTo={setCurrentView} />;
    }
  };

  // If Client Role, show Portal only
  if (userRole === 'CLIENT') {
      return (
          <div className="min-h-screen bg-gray-50">
              <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                       <div className="w-8 h-8 bg-vet-500 rounded-lg flex items-center justify-center text-white font-bold">P</div>
                       <span className="font-bold text-xl text-gray-800">PETCARE<span className="text-vet-500">VET</span></span>
                  </div>
                  <Button variant="ghost" onClick={() => setUserRole('VET')}>Switch to Staff View</Button>
              </div>
              <div className="p-6">
                  <ClientPortal userEmail="test" />
              </div>
          </div>
      )
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-vet-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">P</div>
          <span className="font-bold text-xl text-gray-900 tracking-tight">PETCARE<span className="text-vet-500">VET</span></span>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={currentView === 'DASHBOARD'} onClick={() => setCurrentView('DASHBOARD')} />
          <NavItem icon={Calendar} label="Agenda" active={currentView === 'AGENDA'} onClick={() => setCurrentView('AGENDA')} />
          <NavItem icon={Users} label="Patients" active={currentView === 'PATIENTS'} onClick={() => setCurrentView('PATIENTS')} />
          <NavItem icon={FileText} label="Consultations" active={currentView === 'CONSULTATION'} onClick={() => setCurrentView('CONSULTATION')} />
          <NavItem icon={ShoppingBag} label="Inventory" active={currentView === 'INVENTORY'} onClick={() => setCurrentView('INVENTORY')} />
          <NavItem icon={CreditCard} label="Billing" active={currentView === 'BILLING'} onClick={() => setCurrentView('BILLING')} />
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <img src="https://i.pravatar.cc/150?img=11" alt="Dr. House" className="w-10 h-10 rounded-full bg-gray-300" />
            <div className="overflow-hidden">
                <p className="text-sm font-medium text-gray-900 truncate">Dr. Gregory House</p>
                <p className="text-xs text-gray-500 truncate">Chief Veterinarian</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start text-red-600 hover:bg-red-50" icon={LogOut}>Logout</Button>
          <div className="mt-2 pt-2 border-t border-gray-100">
             <button onClick={() => setUserRole('CLIENT')} className="text-xs text-blue-500 hover:underline w-full text-left px-2">
                Simulate Client View
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10 flex-shrink-0">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search patients, appointments..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-vet-500 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Scrollable View Area */}
        <div className="flex-1 overflow-auto p-6 relative bg-gray-100">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: any, label: string, active?: boolean, onClick: () => void }> = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
      active 
        ? 'bg-vet-50 text-vet-700' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-vet-600' : 'text-gray-400 group-hover:text-gray-500'}`} />
    {label}
  </button>
);

const App: React.FC = () => (
    <AppProvider>
        <AppContent />
    </AppProvider>
);

export default App;