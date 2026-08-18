import React from 'react';

export function LogoIcon({ variant = 'dark', className = 'w-10 h-10' }) {
  const isLight = variant === 'light';

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 100" 
      className={className}
      aria-label="Crest Point Finance Emblem"
    >
      <defs>
        <linearGradient id={`crestNavyGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#0A192F'} />
          <stop offset="100%" stopColor={isLight ? '#E2E8F0' : '#050D1A'} />
        </linearGradient>
        <linearGradient id={`crestGoldGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B48210" />
        </linearGradient>
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#D4AF37" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Hexagonal Shield Background Accent */}
      <polygon 
        points="50,6 88,24 88,68 50,94 12,68 12,24" 
        fill={isLight ? "rgba(255,255,255,0.06)" : "rgba(10,25,47,0.04)"}
        stroke={`url(#crestGoldGrad-${variant})`}
        strokeWidth="1.5"
        strokeDasharray="4 2"
        opacity="0.75"
      />

      {/* Classic 'C' Arch representing Crest & Capital */}
      <path 
        d="M 64 24 C 38 20, 24 34, 24 50 C 24 66, 38 80, 64 76 C 58 68, 34 65, 34 50 C 34 35, 58 32, 64 24 Z" 
        fill={`url(#crestNavyGrad-${variant})`} 
      />

      {/* Modern Ascending Wealth Peak Bars */}
      <rect x="36" y="52" width="3" height="12" rx="1.5" fill={`url(#crestGoldGrad-${variant})`} />
      <rect x="42" y="44" width="3" height="20" rx="1.5" fill={`url(#crestGoldGrad-${variant})`} />
      <rect x="48" y="36" width="3" height="28" rx="1.5" fill={`url(#crestGoldGrad-${variant})`} />
      <rect x="54" y="28" width="3" height="36" rx="1.5" fill={`url(#crestGoldGrad-${variant})`} />

      {/* Dynamic Golden Ascent Arrow */}
      <path 
        d="M 28 72 Q 44 70, 60 48 T 78 20" 
        stroke={`url(#crestGoldGrad-${variant})`} 
        strokeWidth="3.5" 
        fill="none" 
        strokeLinecap="round" 
      />
      <polygon 
        points="70,20 80,18 76,28" 
        fill={`url(#crestGoldGrad-${variant})`} 
      />
      
      {/* Crown Diamond Point */}
      <circle cx="50" cy="15" r="2.5" fill="#D4AF37" />
    </svg>
  );
}

export default function Logo({ 
  variant = 'dark', 
  showText = true, 
  layout = 'horizontal', 
  className = '' 
}) {
  const isLight = variant === 'light';

  if (layout === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center gap-3 ${className}`}>
        <LogoIcon variant={variant} className="w-14 h-14 md:w-16 md:h-16" />
        {showText && (
          <div className="flex flex-col items-center">
            <span 
              className={`font-serif font-black text-xl md:text-2xl tracking-tight uppercase leading-none ${
                isLight ? 'text-white' : 'text-[#0A192F]'
              }`}
            >
              Crest Point
            </span>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
              <span className="text-[10px] md:text-xs text-[#D4AF37] font-semibold tracking-[0.3em] uppercase">
                Finance
              </span>
              <div className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Horizontal layout
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoIcon variant={variant} className="w-9 h-9 md:w-10 md:h-10 flex-shrink-0" />
      {showText && (
        <div className="flex flex-col justify-center">
          <span 
            className={`font-serif font-black text-base md:text-lg tracking-tight uppercase leading-tight ${
              isLight ? 'text-white' : 'text-[#0A192F]'
            }`}
          >
            Crest Point
          </span>
          <div className="flex items-center gap-1.5 -mt-0.5">
            <div className="h-[1px] w-3 bg-[#D4AF37]/60"></div>
            <span className="text-[9px] md:text-[10px] text-[#D4AF37] font-bold tracking-[0.25em] uppercase">
              Finance
            </span>
            <div className="h-[1px] w-3 bg-[#D4AF37]/60"></div>
          </div>
        </div>
      )}
    </div>
  );
}
