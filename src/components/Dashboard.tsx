import { Beach, Swimmer, Alert } from '../types';
import { BeachCard } from './BeachCard';
import { AlertsList } from './AlertsList';
import { BeachMap } from './BeachMap';
import { RealBeachMap } from './RealBeachMap';
import { AlertTriangle, Info, TrendingUp } from 'lucide-react';

interface DashboardProps {
  beaches: Beach[];
  swimmers: Swimmer[];
  alerts: Alert[];
  onResolveAlert: (alertId: string) => void;
}

export function Dashboard({ beaches, swimmers, alerts, onResolveAlert }: DashboardProps) {
  const activeAlerts = alerts.filter(alert => !alert.resolved);
  const totalSwimmers = beaches.reduce((sum, beach) => sum + beach.swimmers, 0);
  const totalLifeguards = beaches.reduce((sum, beach) => sum + beach.lifeguards, 0);
  const criticalBeaches = beaches.filter(beach => beach.status === 'danger').length;

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Plages Surveillées</p>
              <p className="text-slate-900 mt-1">{beaches.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Baigneurs</p>
              <p className="text-slate-900 mt-1">{totalSwimmers}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Info className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Maîtres-Nageurs</p>
              <p className="text-slate-900 mt-1">{totalLifeguards}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Info className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm">Alertes Actives</p>
              <p className="text-slate-900 mt-1">{activeAlerts.length}</p>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              activeAlerts.length > 0 ? 'bg-red-100' : 'bg-gray-100'
            }`}>
              <AlertTriangle className={`w-6 h-6 ${
                activeAlerts.length > 0 ? 'text-red-600' : 'text-gray-400'
              }`} />
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-slate-900 mb-4">Alertes en Cours</h2>
          <AlertsList alerts={activeAlerts} onResolveAlert={onResolveAlert} />
        </div>
      )}

      {/* Beaches Grid */}
      <div>
        <h2 className="text-slate-900 mb-4">État des Plages</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {beaches.map(beach => (
            <BeachCard
              key={beach.id}
              beach={beach}
              swimmers={swimmers.filter(s => s.beachId === beach.id)}
              alerts={activeAlerts.filter(a => a.beachId === beach.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}