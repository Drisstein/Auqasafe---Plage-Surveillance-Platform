export interface Beach {
  id: string;
  name: string;
  location: string;
  status: 'safe' | 'warning' | 'danger';
  lifeguards: number;
  swimmers: number;
  latitude: number;
  longitude: number;
  mapImage?: string;
}

export interface Swimmer {
  id: string;
  beachId: string;
  x: number;
  y: number;
  status: 'safe' | 'warning' | 'danger';
  name: string;
}

export type AlertType = 'warning' | 'danger' | 'info';

export interface Alert {
  id: string;
  beachId: string;
  type: AlertType;
  message: string;
  timestamp: Date;
  lifeguardName: string;
  resolved: boolean;
}