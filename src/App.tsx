import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LifeguardInterface } from './components/LifeguardInterface';
import { LandingPage } from './components/LandingPage';
import { Logo } from './components/Logo';
import { Waves, Shield, Home } from 'lucide-react';
import { Alert, AlertType, Beach, Swimmer } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard' | 'lifeguard'>('landing');
  const [selectedBeach, setSelectedBeach] = useState<string>('beach-1');

  // Mock data - plages du Sénégal
  const [beaches] = useState<Beach[]>([
    {
      id: 'beach-1',
      name: 'Plage de Yoff',
      location: 'Dakar',
      status: 'safe',
      lifeguards: 3,
      swimmers: 45,
      latitude: 14.7519,
      longitude: -17.4867,
      mapImage: 'https://images.unsplash.com/photo-1713289590453-774a2fb3191b?w=800',
    },
    {
      id: 'beach-2',
      name: 'Plage de Ngor',
      location: 'Dakar',
      status: 'warning',
      lifeguards: 2,
      swimmers: 78,
      latitude: 14.7500,
      longitude: -17.5167,
      mapImage: 'https://images.unsplash.com/photo-1548758227-3b7bca568c48?w=800',
    },
    {
      id: 'beach-3',
      name: 'Plage de Saly',
      location: 'Mbour',
      status: 'safe',
      lifeguards: 4,
      swimmers: 32,
      latitude: 14.4500,
      longitude: -17.0000,
      mapImage: 'https://images.unsplash.com/photo-1709263300564-f6a07dce2db6?w=800',
    },
    {
      id: 'beach-4',
      name: 'Plage de Kayar',
      location: 'Thiès',
      status: 'safe',
      lifeguards: 2,
      swimmers: 28,
      latitude: 14.9167,
      longitude: -17.1167,
      mapImage: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
    },
    {
      id: 'beach-5',
      name: 'Plage de Bargny',
      location: 'Rufisque',
      status: 'safe',
      lifeguards: 3,
      swimmers: 41,
      latitude: 14.6833,
      longitude: -17.2667,
      mapImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    },
    {
      id: 'beach-6',
      name: 'Plage de Toubab Dialaw',
      location: 'Rufisque',
      status: 'warning',
      lifeguards: 2,
      swimmers: 35,
      latitude: 14.6167,
      longitude: -17.1833,
      mapImage: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800',
    },
  ]);

  // Mock data - baigneurs
  const [swimmers, setSwimmers] = useState<Swimmer[]>([
    { id: '1', beachId: 'beach-1', x: 20, y: 30, status: 'safe', name: 'Zone A' },
    { id: '2', beachId: 'beach-1', x: 45, y: 55, status: 'safe', name: 'Zone B' },
    { id: '3', beachId: 'beach-1', x: 70, y: 40, status: 'safe', name: 'Zone C' },
    { id: '4', beachId: 'beach-2', x: 35, y: 65, status: 'warning', name: 'Zone D' },
    { id: '5', beachId: 'beach-2', x: 60, y: 25, status: 'safe', name: 'Zone E' },
    { id: '6', beachId: 'beach-3', x: 40, y: 45, status: 'safe', name: 'Zone F' },
    { id: '7', beachId: 'beach-4', x: 50, y: 50, status: 'safe', name: 'Zone G' },
    { id: '8', beachId: 'beach-5', x: 30, y: 60, status: 'safe', name: 'Zone H' },
    { id: '9', beachId: 'beach-6', x: 55, y: 35, status: 'warning', name: 'Zone I' },
  ]);

  // Mock data - alertes
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      beachId: 'beach-2',
      type: 'warning',
      message: 'Courants forts détectés',
      timestamp: new Date(Date.now() - 10 * 60000),
      lifeguardName: 'Amadou Diallo',
      resolved: false,
    },
  ]);

  const handleAddAlert = (alert: Omit<Alert, 'id' | 'timestamp'>) => {
    const newAlert: Alert = {
      ...alert,
      id: `alert-${Date.now()}`,
      timestamp: new Date(),
    };
    setAlerts([newAlert, ...alerts]);
  };

  const handleResolveAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, resolved: true } : alert
    ));
  };

  const handleUpdateSwimmerStatus = (swimmerId: string, status: 'safe' | 'warning' | 'danger') => {
    setSwimmers(swimmers.map(swimmer =>
      swimmer.id === swimmerId ? { ...swimmer, status } : swimmer
    ));
  };

  // Show landing page
  if (currentPage === 'landing') {
    return <LandingPage onEnterDashboard={() => setCurrentPage('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage('landing')}
                className="px-4 py-2 rounded-lg transition-colors flex items-center gap-2 bg-blue-700 text-white hover:bg-blue-800"
              >
                <Home className="w-4 h-4" />
                Accueil
              </button>
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  currentPage === 'dashboard' 
                    ? 'bg-white text-blue-600' 
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                <Shield className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setCurrentPage('lifeguard')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  currentPage === 'lifeguard' 
                    ? 'bg-white text-blue-600' 
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                <Waves className="w-4 h-4" />
                Maître-Nageur
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {currentPage === 'dashboard' ? (
          <Dashboard
            beaches={beaches}
            swimmers={swimmers}
            alerts={alerts}
            onResolveAlert={handleResolveAlert}
          />
        ) : (
          <LifeguardInterface
            beaches={beaches}
            swimmers={swimmers}
            alerts={alerts}
            selectedBeach={selectedBeach}
            onSelectBeach={setSelectedBeach}
            onAddAlert={handleAddAlert}
            onUpdateSwimmerStatus={handleUpdateSwimmerStatus}
          />
        )}
      </main>
    </div>
  );
}

export default App;