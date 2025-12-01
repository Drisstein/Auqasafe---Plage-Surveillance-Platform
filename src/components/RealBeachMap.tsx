interface RealBeachMapProps {
  latitude: number;
  longitude: number;
  name: string;
  compact?: boolean;
}

export function RealBeachMap({ latitude, longitude, name, compact = false }: RealBeachMapProps) {
  const zoom = compact ? 13 : 15;
  
  // OpenStreetMap iframe URL
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.02},${latitude - 0.02},${longitude + 0.02},${latitude + 0.02}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <div className={`relative ${compact ? 'h-48' : 'h-96'} w-full rounded-lg overflow-hidden border-2 border-blue-300 bg-blue-50`}>
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={mapUrl}
        title={`Carte de ${name}`}
        className="absolute inset-0"
      />
      <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg shadow-lg text-xs">
        <p className="text-slate-700">{name}</p>
        <p className="text-slate-500">{latitude.toFixed(4)}°N, {Math.abs(longitude).toFixed(4)}°W</p>
      </div>
    </div>
  );
}
