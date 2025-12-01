import { Alert } from '../types';
import { AlertTriangle, Info, XCircle, Check } from 'lucide-react';

interface AlertsListProps {
  alerts: Alert[];
  onResolveAlert: (alertId: string) => void;
}

export function AlertsList({ alerts, onResolveAlert }: AlertsListProps) {
  const typeIcons = {
    warning: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
    danger: <XCircle className="w-5 h-5 text-red-600" />,
    info: <Info className="w-5 h-5 text-blue-600" />,
  };

  const typeColors = {
    warning: 'bg-yellow-50 border-yellow-200',
    danger: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200',
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 60000); // minutes
    
    if (diff < 1) return "À l'instant";
    if (diff < 60) return `Il y a ${diff} min`;
    
    const hours = Math.floor(diff / 60);
    return `Il y a ${hours}h`;
  };

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`border rounded-lg p-4 ${typeColors[alert.type]} ${
            alert.resolved ? 'opacity-50' : ''
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-0.5">{typeIcons[alert.type]}</div>
              <div className="flex-1">
                <p className="text-slate-900 mb-1">{alert.message}</p>
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <span>{alert.lifeguardName}</span>
                  <span>•</span>
                  <span>{formatTime(alert.timestamp)}</span>
                </div>
              </div>
            </div>
            {!alert.resolved && (
              <button
                onClick={() => onResolveAlert(alert.id)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm"
              >
                <Check className="w-4 h-4" />
                Résoudre
              </button>
            )}
            {alert.resolved && (
              <span className="text-sm text-green-600 flex items-center gap-1">
                <Check className="w-4 h-4" />
                Résolue
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
