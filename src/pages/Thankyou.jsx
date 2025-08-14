import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle, ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// Utility for random star data generation (same as ProductGallery style)
const useGalaxyStars = (isMobile) => useMemo(() => {
  const starCount = isMobile ? 16 : 80;
  return [...Array(starCount)].map((_, i) => {
    const size = Math.random() * 2 + 0.7;
    const opacity = Math.random() * 0.7 + 0.25;
    const delay = Math.random() * 10;
    const duration = Math.random() * 9 + 4;
    return {
      key: `star-${i}`,
      size, opacity, delay, duration,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      boxShadow: `0 0 ${size * 3.5}px ${size + 0.5}px rgba(255,255,255,${opacity})`
    };
  });
}, [isMobile]);

const ThankYouPage = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [shootingStars, setShootingStars] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth < 768);
    updateMobile(); window.addEventListener('resize', updateMobile);
    return () => window.removeEventListener('resize', updateMobile);
  }, []);

  // Galaxy stars
  const stars = useGalaxyStars(isMobile);

  // Shooting stars generator (same logic as before, but lighter for thankyou page)
  useEffect(() => {
    const generateShootingStar = () => {
      const duration = Math.random() * 2 + 2.2;
      return {
        id: Math.random().toString(36).substr(2, 9),
        left: `${Math.random() * 100 + 5}%`,
        top: `${Math.random() * 94}%`,
        duration,
      };
    };
    const interval = setInterval(() => {
      if (isMobile && Math.random() > 0.55) return; // lower freq mobile
      setShootingStars(stars =>
        [...stars.slice(-((isMobile ? 2 : 5) - 1)), generateShootingStar()]
      );
    }, isMobile ? 1400 : 500);
    return () => clearInterval(interval);
  }, [isMobile]);

  // Animate heart params
  const [heartPos, setHeartPos] = useState({x: 0, y: 0});
  useEffect(() => {
    // Animate heart path (circle/orbit)
    let start = Date.now();
    const animate = () => {
      const t = (Date.now()-start)/1100;
      setHeartPos({
        x: Math.sin(t)*70,
        y: Math.cos(t)*40,
      });
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  useEffect(() => {
    // auto redirect to products page after 8s:
    const timer = setTimeout(() => navigate('/music'), 100000); 
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center px-2" 
      style={{background: 'linear-gradient(135deg, #130f26 60%, #321145 100%)'}}>
      
      {/* BG Nebulas and Clouds */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-gray-900/50 to-blue-950" />
        {/* Nebula cloud (desktop only) */}
        {!isMobile && <>
          <div className="absolute w-[36vw] h-[36vw] bg-pink-600/10 blur-[110px] left-[-4vw] top-[23vh] animate-galaxy-pulse-slow rounded-full" />
          <div className="absolute w-[28vw] h-[23vw] bg-cyan-400/10 blur-[70px] left-[58vw] top-[15vh] animate-galaxy-pulse-slow rounded-full" />
        </>}
        {/* Stars */}
        {stars.map(({key, size, opacity, delay, duration, left, top, boxShadow}) => (
          <div key={key}
            className="absolute rounded-full bg-white animate-galaxy-star-twinkle"
            style={{
              width: `${size}px`, height: `${size}px`, opacity,
              animationDelay: `${delay}s`, animationDuration: `${duration}s`,
              left, top, boxShadow,
              border: '0.3px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(0.7px)', WebkitBackdropFilter: 'blur(0.7px)'
            }}
          />
        ))}
        {/* Shooting Stars */}
        {shootingStars.map(({id, left, top, duration})=>{
          const headSize = Math.random() * 2 + 1;
          const trailLength = Math.random() * (isMobile?55:110) + (isMobile?40:70);
          return (
            <div key={id}
              className="absolute animate-galaxy-shooting-star"
              style={{
                left, top,
                animationDuration: `${duration}s`, opacity: 0,
                zIndex: 10,
              }}>
              {/* Head */}
              <div
                className="absolute rounded-full bg-white"
                style={{
                  width: `${headSize}px`,
                  height: `${headSize}px`,
                  boxShadow: `0 0 16px 6px rgba(255,255,255,0.9)`,
                  zIndex: 2,
                }}
              />
              {/* Tail */}
              <div
                className="absolute h-[2px] bg-gradient-to-r from-white to-transparent"
                style={{
                  width: `${trailLength}px`,
                  transform: 'rotate(-48deg)',
                  transformOrigin: 'left center',
                  top: `${headSize / 2}px`,
                  left: `${headSize}px`,
                  opacity: 0.88,
                  filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.54))',
                  borderRadius: '9999px',
                  zIndex: 1,
                }}
              />
            </div>
          )
        })}
      </div>

      {/* Floating animated Heart (dil) in space */}
      <motion.div
        initial={{scale: 0.7, opacity:0.3}} animate={{scale:1, opacity:0.96}}
        transition={{duration:1, type:'spring'}}
        style={{
          zIndex: 30,
          position: 'absolute',
          left: `calc(50% + ${heartPos.x}px)`,
          top: `calc(24% + ${heartPos.y}px)`,
          filter: 'drop-shadow(0px 0px 30px #fd3cdf88)',
          transform: 'translate(-50%,-50%) rotate(-20deg)',
          pointerEvents: 'none'
        }}
      >
        <Heart size={170} className="text-pink-400/80 animate-heart-float" />
      </motion.div>

      {/* Thank you: foreground content */}
      <div className="z-30 max-w-2xl w-[98vw] mx-auto flex flex-col items-center pt-[22vh] pb-10">
        <motion.div
          initial={{scale:0.4, opacity:0}}
          animate={{scale:1, opacity:1}}
          transition={{duration:0.7, ease:"backOut"}}
          className="mb-7"
        >
          <CheckCircle size={80} className="text-green-300 drop-shadow-lg" />
        </motion.div>

        <motion.h1
          initial={{y: 50, opacity: 0}}
          animate={{y:0, opacity:1}}
          transition={{delay:0.17, duration:0.65, type:'spring'}}
          className="text-4xl md:text-5xl font-black text-center tracking-wide bg-gradient-to-r from-pink-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent drop-shadow-xl"
        >
          Thank You for Your Purchase!
        </motion.h1>

        <motion.p
          initial={{y: 25, opacity: 0}}
          animate={{y:0, opacity:1}}
          transition={{delay:0.34, duration:0.8}}
          className="mt-4 text-lg md:text-xl text-center text-blue-100 font-semibold max-w-lg drop-shadow"
        >
          Your order was successful. Enjoy your shopping journey among the stars!
        </motion.p>

        <motion.button
          onClick={() => navigate('/music')}
          initial={{opacity:0, scale:0.90}}
          animate={{opacity:1, scale:1}}
          transition={{delay:0.7, duration: 0.52}}
          className="mt-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-700 hover:to-pink-400 transition-all text-white font-bold py-3 px-10 rounded-full shadow-xl flex items-center gap-3 text-lg"
        >
          <ShoppingCart size={20}/> Continue Shopping
        </motion.button>
      </div>
      {/* Animation Styles */}
      <style>{`
        @keyframes galaxy-star-twinkle {
          0%, 100% { opacity: 0.32; transform: scale(0.95); }
          50% { opacity: 0.8; transform: scale(1.13);}
        }
        .animate-galaxy-star-twinkle {
          animation: galaxy-star-twinkle ease-in-out infinite;
        }
        @keyframes galaxy-shooting-star {
          0% { transform: translateX(0) translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: .82;}
          100% { transform: translateX(-55vw) translateY(48vh); opacity: 0; }
        }
        .animate-galaxy-shooting-star {
          animation-name: galaxy-shooting-star;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
          will-change: transform, opacity;
        }
        @keyframes galaxy-pulse-slow {
          0%, 100% { opacity: 0.06; transform: scale(1);}
          55% { opacity: 0.17; transform: scale(1.07);}
        }
        .animate-galaxy-pulse-slow { animation: galaxy-pulse-slow 13s ease-in-out infinite;}
        @keyframes heart-float {
          0% { transform: translateY(0) scale(1) rotate(-18deg);}
          50% { transform: translateY(-24px) scale(1.05) rotate(-16deg);}
          100% { transform: translateY(0) scale(1) rotate(-18deg);}
        }
        .animate-heart-float {
          animation: heart-float 2.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ThankYouPage;