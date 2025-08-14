import React from 'react';

const GalaxySpinner = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-tr from-[#120032] via-[#090921] to-[#241453] flex items-center justify-center overflow-hidden z-50">
      {/* Enhanced Starfield background */}
      {[...Array(120)].map((_, i) => {
        // Use a seeded random so positions don't keep shifting on re-render
        const prng = (seed) => {
          var x = Math.sin(seed + 1) * 10000; return x - Math.floor(x);
        };
        const size = prng(i + 11) * 2.7 + 1.4;
        const left = prng(i + 2) * 100;
        const top = prng(i + 3) * 100;
        const opacity = prng(i + 4) * 0.7 + 0.3;
        const duration = 3.5 + prng(i + 5) * 4;
        const delay = prng(i + 6) * 7;

        const starColors = [
          'rgba(255,255,255,0.95)',         // white
          'rgba(129,212,250,0.95)',         // blue
          'rgba(255,248,183,0.90)',         // yellow
          'rgba(250,181,209,0.90)'          // pinkish
        ];
        const color = starColors[i % starColors.length];

        return (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size}px`,
              height: `${size}px`,
              background: color,
              opacity,
              filter: 'blur(0.1px)',
              animation: `starglitter ${duration}s ease-in-out ${delay}s infinite`,
              zIndex: 1,
            }}
          />
        );
      })}

      {/* Faint far nebula glows for more depth */}
      <div className="absolute w-[560px] h-[480px] left-[-10vw] top-[15vh] rounded-full bg-gradient-radial from-pink-500/20 to-transparent blur-2xl pointer-events-none"></div>
      <div className="absolute w-[320px] h-[300px] right-[0vw] top-[35vh] rounded-full bg-gradient-radial from-blue-400/15 to-transparent blur-3xl pointer-events-none"></div>
      <div className="absolute w-[240px] h-[180px] left-[50vw] bottom-[14vh] rounded-full bg-gradient-radial from-purple-400/25 to-transparent blur-xl pointer-events-none"></div>

      {/* Solar system loader (main visible part) */}
      <div className="relative w-96 h-96 z-10">
        {/* Orbital paths */}
        <div className="absolute inset-12 border border-emerald-500/10 rounded-full" />
        <div className="absolute inset-20 border border-violet-500/10 rounded-full" />
        <div className="absolute inset-28 border border-emerald-400/10 rounded-full" />

        {/* Planets */}
        <div className="absolute inset-12 animate-spin" style={{ animationDuration: '8s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full shadow-lg"
              style={{ boxShadow: '0 0 15px 6px rgba(16, 185, 129, 0.27)' }} />
          </div>
        </div>
        <div className="absolute inset-20 animate-spin" style={{ animationDuration: '5s', animationDirection: 'reverse' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-3 h-3 bg-gradient-to-br from-violet-400 to-violet-600 rounded-full shadow-lg"
              style={{ boxShadow: '0 0 12px 4px rgba(139, 92, 246, 0.23)' }} />
          </div>
        </div>
        <div className="absolute inset-28 animate-spin" style={{ animationDuration: '3s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-2.5 h-2.5 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-full shadow-lg"
              style={{ boxShadow: '0 0 10px 2px rgba(34, 211, 238, 0.20)' }} />
          </div>
        </div>
        <div className="absolute inset-16 animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-2 h-2 bg-gradient-to-br from-pink-400 to-violet-500 rounded-full shadow-lg"
              style={{ boxShadow: '0 0 8px 2px rgba(244, 114, 182, 0.17)' }} />
          </div>
        </div>

        {/* Sun/star at center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Soft glow */}
            <div className="absolute w-14 h-14 bg-gradient-radial from-yellow-400/30 to-transparent rounded-full blur-xl -top-3 -left-3" />
            {/* Main sun */}
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-500 rounded-full shadow-2xl relative"
              style={{
                boxShadow: '0 0 30px 12px rgba(251, 191, 36, 0.7), 0 0 64px rgba(251, 191, 36, 0.38)',
                animation: 'pulse 2s ease-in-out infinite'
              }}>
              {/* Sun overlays */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/50 via-transparent to-transparent rounded-full" />
              <div className="absolute inset-1 bg-gradient-to-bl from-transparent via-yellow-200/30 to-transparent rounded-full" />
            </div>
          </div>
        </div>
        {/* Comet */}
        <div className="absolute inset-8 animate-spin" style={{ animationDuration: '12s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="flex items-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full shadow-lg"
                style={{ boxShadow: '0 0 7px 3px rgba(255,255,255,0.81)' }} />
              <div className="w-8 h-0.5 bg-gradient-to-r from-white/55 to-transparent ml-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Loading text */}
      <div className="absolute bottom-20 text-center z-20">
        <div className="text-lg md:text-xl font-bold bg-gradient-to-r from-emerald-400 via-yellow-400 to-violet-400 bg-clip-text text-transparent tracking-wide drop-shadow"
          style={{ animation: 'pulse 3.2s ease-in-out infinite' }}>
          Exploring The House...
        </div>
      </div>

      {/* CosmicLoader - custom animation CSS */}
      <style jsx>{`
        @keyframes starglitter {
          0%, 100% { opacity: 0.16; filter: blur(0.2px);}
          30% { opacity: 1; filter: blur(1.1px);}
          60% { opacity: 0.65; filter: blur(0.1px);}
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1);}
          45% { transform: scale(1.055);}
          60% { transform: scale(0.98);}
        }
      `}</style>
    </div>
  );
};

export default GalaxySpinner;
