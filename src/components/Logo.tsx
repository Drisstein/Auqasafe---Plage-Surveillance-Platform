interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${sizes[size]} relative`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Shield background */}
          <path
            d="M50 5 L90 20 L90 45 Q90 75 50 95 Q10 75 10 45 L10 20 Z"
            fill="#0284c7"
            stroke="#0369a1"
            strokeWidth="2"
          />
          
          {/* Wave inside shield */}
          <path
            d="M25 45 Q35 40 45 45 T65 45 Q70 47 75 45"
            stroke="white"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M25 55 Q35 50 45 55 T65 55 Q70 57 75 55"
            stroke="white"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* Lifeguard cross */}
          <circle cx="50" cy="35" r="8" fill="white" />
          <rect x="48" y="44" width="4" height="20" rx="2" fill="white" />
          <rect x="40" y="50" width="20" height="4" rx="2" fill="white" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-black text-2xl tracking-tight text-blue-600">
          AQUASAFE
        </span>
      </div>
    </div>
  );
}
