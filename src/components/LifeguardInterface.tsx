import { useState } from 'react';
import { Beach, Swimmer, Alert, AlertType } from '../types';
import { BeachMap } from './BeachMap';
import { AlertsList } from './AlertsList';
import { 
  AlertTriangle, 
  Send, 
  MapPin, 
  Users,
  Info,
  XCircle,
  Clock
} from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

interface LifeguardInterfaceProps {
  beaches: Beach[];
  swimmers: Swimmer[];
  alerts: Alert[];
  selectedBeach: string;
  onSelectBeach: (beachId: string) => void;
  onAddAlert: (alert: Omit<Alert, 'id' | 'timestamp'>) => void;
  onUpdateSwimmerStatus: (swimmerId: string, status: 'safe' | 'warning' | 'danger') => void;
}

export function LifeguardInterface({
  beaches,
  swimmers,
  alerts,
  selectedBeach,
  onSelectBeach,
  onAddAlert,
  onUpdateSwimmerStatus,
}: LifeguardInterfaceProps) {
  const [alertType, setAlertType] = useState<AlertType>('warning');
  const [alertMessage, setAlertMessage] = useState('');
  const [selectedSwimmer, setSelectedSwimmer] = useState<Swimmer | null>(null);

  const currentBeach = beaches.find(b => b.id === selectedBeach);
  const beachSwimmers = swimmers.filter(s => s.beachId === selectedBeach);
  const beachAlerts = alerts.filter(a => a.beachId === selectedBeach && !a.resolved);

  const handleSendAlert = () => {
    if (!alertMessage.trim() || !currentBeach) return;

    onAddAlert({
      beachId: selectedBeach,
      type: alertType,
      message: alertMessage,
      lifeguardName: 'Maître-Nageur', // In real app, this would be the logged-in user
      resolved: false,
    });

    setAlertMessage('');
  };

  const handleSwimmerClick = (swimmer: Swimmer) => {
    setSelectedSwimmer(swimmer);
  };

  const handleUpdateSwimmer = (status: 'safe' | 'warning' | 'danger') => {
    if (!selectedSwimmer) return;
    onUpdateSwimmerStatus(selectedSwimmer.id, status);
    setSelectedSwimmer(null);
  };

  const dangerSwimmers = beachSwimmers.filter(s => s.status === 'danger');
  const warningSwimmers = beachSwimmers.filter(s => s.status === 'warning');

  return (
    <div className="space-y-6">
      {/* Beach Selection */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-slate-900 mb-4">Sélectionner une Plage</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {beaches.map(beach => (
            <button
              key={beach.id}
              onClick={() => onSelectBeach(beach.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedBeach === beach.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-slate-900">{beach.name}</h3>
                {selectedBeach === beach.id && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                {beach.location}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map View */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Baigneurs</p>
                  <p className="text-slate-900">{beachSwimmers.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Vigilance</p>
                  <p className="text-slate-900">{warningSwimmers.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Danger</p>
                  <p className="text-slate-900">{dangerSwimmers.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-slate-900 mb-4">Carte de Surveillance</h3>
            <BeachMap 
              swimmers={beachSwimmers} 
              onSwimmerClick={handleSwimmerClick}
            />
          </div>

          {/* Active Alerts */}
          {beachAlerts.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-slate-900 mb-4">Alertes Actives</h3>
              <AlertsList 
                alerts={beachAlerts} 
                onResolveAlert={() => {}} 
              />
            </div>
          )}
        </div>

        {/* Alert Panel */}
        <div className="space-y-6">
          {/* Create Alert */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-slate-900 mb-4">Créer une Alerte</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="alert-type">Type d'alerte</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <button
                    onClick={() => setAlertType('info')}
                    className={`px-3 py-2 rounded-lg border-2 transition-colors text-sm ${
                      alertType === 'info'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-600 hover:border-blue-300'
                    }`}
                  >
                    <Info className="w-4 h-4 mx-auto mb-1" />
                    Info
                  </button>
                  <button
                    onClick={() => setAlertType('warning')}
                    className={`px-3 py-2 rounded-lg border-2 transition-colors text-sm ${
                      alertType === 'warning'
                        ? 'border-yellow-600 bg-yellow-50 text-yellow-700'
                        : 'border-slate-200 text-slate-600 hover:border-yellow-300'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4 mx-auto mb-1" />
                    Vigilance
                  </button>
                  <button
                    onClick={() => setAlertType('danger')}
                    className={`px-3 py-2 rounded-lg border-2 transition-colors text-sm ${
                      alertType === 'danger'
                        ? 'border-red-600 bg-red-50 text-red-700'
                        : 'border-slate-200 text-slate-600 hover:border-red-300'
                    }`}
                  >
                    <XCircle className="w-4 h-4 mx-auto mb-1" />
                    Danger
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="alert-message">Message</Label>
                <Textarea
                  id="alert-message"
                  value={alertMessage}
                  onChange={(e) => setAlertMessage(e.target.value)}
                  placeholder="Décrivez la situation..."
                  className="mt-2"
                  rows={4}
                />
              </div>

              <Button
                onClick={handleSendAlert}
                disabled={!alertMessage.trim()}
                className="w-full"
              >
                <Send className="w-4 h-4 mr-2" />
                Envoyer l'alerte
              </Button>
            </div>
          </div>

          {/* Swimmer Detail */}
          {selectedSwimmer && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-slate-900 mb-4">Zone Sélectionnée</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-900 mb-2">{selectedSwimmer.name}</p>
                  <p className="text-sm text-slate-600">
                    Position: {Math.round(selectedSwimmer.x)}%, {Math.round(selectedSwimmer.y)}%
                  </p>
                </div>

                <div>
                  <Label>Changer le statut</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <Button
                      variant="outline"
                      onClick={() => handleUpdateSwimmer('safe')}
                      className="flex-col h-auto py-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-green-500 mb-1" />
                      <span className="text-xs">Sûr</span>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleUpdateSwimmer('warning')}
                      className="flex-col h-auto py-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-yellow-500 mb-1" />
                      <span className="text-xs">Vigilance</span>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleUpdateSwimmer('danger')}
                      className="flex-col h-auto py-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-red-500 mb-1" />
                      <span className="text-xs">Danger</span>
                    </Button>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => setSelectedSwimmer(null)}
                  className="w-full"
                >
                  Fermer
                </Button>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-slate-900 mb-4">Actions Rapides</h3>
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => {
                  setAlertType('warning');
                  setAlertMessage('Courants forts détectés');
                }}
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Courants forts
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => {
                  setAlertType('danger');
                  setAlertMessage('Baigneur en difficulté');
                }}
              >
                <XCircle className="w-4 h-4 mr-2" />
                Baigneur en difficulté
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => {
                  setAlertType('info');
                  setAlertMessage('Conditions météo favorables');
                }}
              >
                <Info className="w-4 h-4 mr-2" />
                Conditions favorables
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
