import { Beach, Swimmer, Alert } from '../types';
import { MapPin, Users, Shield, AlertTriangle, CheckCircle, Map } from 'lucide-react';
import { BeachMap } from './BeachMap';
import { RealBeachMap } from './RealBeachMap';
import { useState } from 'react';

interface BeachCardProps {
  beach: Beach;
  swimmers: Swimmer[];
  alerts: Alert[];
}

export function BeachCard({ beach, swimmers, alerts }: BeachCardProps) {
  const [showRealMap, setShowRealMap] = useState(false);

  const statusColors = {
    safe: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    danger: 'bg-red-100 text-red-700 border-red-200',
  };

  const statusIcons = {
    safe: <CheckCircle className="w-4 h-4" />,
    warning: <AlertTriangle className="w-4 h-4" />,
    danger: <AlertTriangle className="w-4 h-4" />,
  };

  const statusLabels = {
    safe: 'Sécurisée',
    warning: 'Vigilance',
    danger: 'Danger',
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-slate-900 mb-1">{beach.name}</h3>
            <div className="flex items-center gap-2 text-slate-600 text-sm">
              <MapPin className="w-4 h-4" />
              {beach.location}
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full border text-sm flex items-center gap-1 ${statusColors[beach.status]}`}>
            {statusIcons[beach.status]}
            {statusLabels[beach.status]}
          </span>
        </div>

        {/* Map Toggle */}
        <div className="mb-2 flex gap-2">
          <button
            onClick={() => setShowRealMap(false)}
            className={`flex-1 px-3 py-1.5 text-sm rounded-lg transition-colors ${
              !showRealMap 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Surveillance
          </button>
          <button
            onClick={() => setShowRealMap(true)}
            className={`flex-1 px-3 py-1.5 text-sm rounded-lg transition-colors flex items-center justify-center gap-1 ${
              showRealMap 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Map className="w-3 h-3" />
            Carte Réelle
          </button>
        </div>

        {/* Map Visualization */}
        <div className="mb-4">
          {showRealMap ? (
            <RealBeachMap 
              latitude={beach.latitude}
              longitude={beach.longitude}
              name={beach.name}
              compact
            />
          ) : (
            <BeachMap swimmers={swimmers} compact />
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Baigneurs</p>
              <p className="text-slate-900">{beach.swimmers}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">MN Actifs</p>
              <p className="text-slate-900">{beach.lifeguards}</p>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="border-t pt-4">
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertTriangle className="w-4 h-4" />
              {alerts.length} alerte{alerts.length > 1 ? 's' : ''} active{alerts.length > 1 ? 's' : ''}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}