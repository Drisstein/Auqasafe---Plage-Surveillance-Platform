import { Swimmer } from '../types';
import { AlertTriangle } from 'lucide-react';

interface BeachMapProps {
  swimmers: Swimmer[];
  compact?: boolean;
  onSwimmerClick?: (swimmer: Swimmer) => void;
}

export function BeachMap({ swimmers, compact = false, onSwimmerClick }: BeachMapProps) {
  const height = compact ? 'h-48' : 'h-96';

  const statusColors = {
    safe: 'bg-green-500 border-green-600',
    warning: 'bg-yellow-500 border-yellow-600',
    danger: 'bg-red-500 border-red-600',
  };

  return (
    <div className={`${height} bg-gradient-to-b from-blue-100 to-blue-200 rounded-lg relative overflow-hidden border-2 border-blue-300`}>
      {/* Wave pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="waves" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 Q 25 40, 50 50 T 100 50" stroke="#0284c7" strokeWidth="1" fill="none" />
              <path d="M0 60 Q 25 50, 50 60 T 100 60" stroke="#0284c7" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#waves)" />
        </svg>
      </div>

      {/* Shore area */}
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-yellow-100 to-transparent opacity-50" />

      {/* Swimmers */}
      {swimmers.map((swimmer) => (
        <button
          key={swimmer.id}
          onClick={() => onSwimmerClick?.(swimmer)}
          className={`absolute w-8 h-8 rounded-full border-2 shadow-lg transition-all hover:scale-125 cursor-pointer ${statusColors[swimmer.status]}`}
          style={{
            left: `${swimmer.x}%`,
            top: `${swimmer.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          title={swimmer.name}
        >
          {swimmer.status === 'danger' && (
            <AlertTriangle className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          )}
        </button>
      ))}

      {/* Legend (only in full view) */}
      {!compact && (
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg p-3 shadow-lg text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-green-600" />
              <span className="text-slate-700">Sûr</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-yellow-600" />
              <span className="text-slate-700">Vigilance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-red-600" />
              <span className="text-slate-700">Danger</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
