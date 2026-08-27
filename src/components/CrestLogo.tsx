import React from 'react';

interface CrestLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'gold';
  showSubtitle?: boolean;
}

export const CrestLogo: React.FC<CrestLogoProps> = ({
  size = 'md',
  variant = 'dark',
  showSubtitle = true,
}) => {
  const iconDimensions = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  }[size];

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg md:text-xl',
    lg: 'text-xl md:text-2xl',
    xl: 'text-2xl md:text-3xl',
  }[size];

  const subtitleSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px] md:text-xs',
    lg: 'text-xs md:text-sm',
    xl: 'text-sm',
  }[size];

  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Royal Crest SVG */}
      <div className={`relative flex-shrink-0 ${iconDimensions} rounded-xl bg-gradient-to-br from-navy-950 via-slate-900 to-maroon-900 p-1 shadow-md ring-1 ring-amber-500/40 flex items-center justify-center`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shield Outline */}
          <path
            d="M50 8 C68 8 88 16 88 32 C88 64 50 92 50 92 C50 92 12 64 12 32 C12 16 32 8 50 8 Z"
            fill="#800020"
            stroke="#D4AF37"
            strokeWidth="3"
          />
          {/* Inner Shield Grid */}
          <path
            d="M50 14 C64 14 80 20 80 34 C80 58 50 82 50 82 C50 82 20 58 20 34 C20 20 36 14 50 14 Z"
            fill="#0B192C"
            stroke="#D4AF37"
            strokeWidth="1.5"
            strokeDasharray="2 1"
          />
          {/* Christian Cross */}
          <path
            d="M50 22 L50 64 M34 36 L66 36"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Golden Heart in Center */}
          <path
            d="M50 48 C50 48 42 41 38 45 C34 49 37 55 50 63 C63 55 66 49 62 45 C58 41 50 48 50 48 Z"
            fill="#D4AF37"
          />
          {/* Open Book of Knowledge at Base */}
          <path
            d="M32 70 Q50 66 50 72 Q50 66 68 70 L66 76 Q50 72 50 78 Q50 72 34 76 Z"
            fill="#FFFFFF"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          {/* Top Flame of Wisdom */}
          <path
            d="M50 12 C52 16 54 18 52 21 C50 20 48 20 48 18 C48 15 50 12 50 12 Z"
            fill="#F59E0B"
          />
        </svg>
      </div>

      {/* School Name & Motto */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-cinzel font-extrabold tracking-tight uppercase leading-tight ${titleSizes} ${
              isLight ? 'text-white' : 'text-slate-900'
            }`}
          >
            Sacred Heart
          </span>
          <span
            className={`font-cinzel font-bold tracking-wider uppercase leading-tight ${titleSizes} ${
              isLight ? 'text-amber-400' : 'text-rose-900'
            }`}
          >
            School
          </span>
        </div>
        {showSubtitle && (
          <div className="flex items-center gap-2">
            <span
              className={`font-sans font-semibold tracking-wider uppercase ${subtitleSizes} ${
                isLight ? 'text-amber-300/90' : 'text-amber-700'
              }`}
            >
              Affiliated to CBSE, New Delhi
            </span>
            <span className={`inline-block w-1 h-1 rounded-full ${isLight ? 'bg-amber-400' : 'bg-amber-600'}`} />
            <span
              className={`hidden sm:inline-block font-sans italic text-[10px] ${
                isLight ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Estd. 1984
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
