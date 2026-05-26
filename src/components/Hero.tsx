import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const PRODUCTS = [
  { name: 'AuraPods X1', tagline: 'Zero-noise. Pure sound.', price: '$299', color: '#1A1A1A', accent: '#C9A84C', img: '/earbud1.png' },
  { name: 'AuraPods X2', tagline: 'Deep bass. Crisp highs.', price: '$349', color: '#111111', accent: '#A0A0A0', img: '/earbud2.png' },
  { name: 'AuraPods X3', tagline: 'Spatial audio unleashed.', price: '$399', color: '#0D0D0D', accent: '#7B61FF', img: '/earbud3.png' },
  { name: 'AuraPods X4', tagline: 'Built for the relentless.', price: '$449', color: '#161616', accent: '#FF6B35', img: '/earbud4.png' },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardWrappersRef = useRef<HTMLDivElement[]>([]);
  const bottomTextsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth >= 768 && window.innerWidth < 1024);

  const activeProduct = PRODUCTS[activeIndex];

  // Responsive device checks
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getRoleStyle = (role: 'center' | 'left' | 'right' | 'back') => {
    if (isMobile) {
      switch (role) {
        case 'center':
          return {
            transform: 'translate(-50%, 0) scale(1.35)',
            filter: 'blur(0px)',
            opacity: 1,
            zIndex: 20,
            left: '50%',
            height: '75%',
            bottom: '0%'
          };
        case 'left':
          return {
            transform: 'translate(-50%, 0) scale(0.7)',
            filter: 'blur(4px)',
            opacity: 0,
            zIndex: 10,
            left: '5%',
            height: '50%',
            bottom: '8%'
          };
        case 'right':
          return {
            transform: 'translate(-50%, 0) scale(0.7)',
            filter: 'blur(4px)',
            opacity: 0,
            zIndex: 10,
            left: '95%',
            height: '50%',
            bottom: '8%'
          };
        case 'back':
          return {
            transform: 'translate(-50%, 0) scale(0.6)',
            filter: 'blur(6px)',
            opacity: 0,
            zIndex: 5,
            left: '50%',
            height: '40%',
            bottom: '8%'
          };
      }
    }

    if (isTablet) {
      switch (role) {
        case 'center':
          return {
            transform: 'translate(-50%, 0) scale(1.42)',
            filter: 'blur(0px)',
            opacity: 1,
            zIndex: 20,
            left: '50%',
            height: '78%',
            bottom: '0%'
          };
        case 'left':
          return {
            transform: 'translate(-50%, 0) scale(0.8)',
            filter: 'blur(2px)',
            opacity: 0.6,
            zIndex: 10,
            left: '20%',
            height: '52%',
            bottom: '8%'
          };
        case 'right':
          return {
            transform: 'translate(-50%, 0) scale(0.8)',
            filter: 'blur(2px)',
            opacity: 0.6,
            zIndex: 10,
            left: '80%',
            height: '52%',
            bottom: '8%'
          };
        case 'back':
          return {
            transform: 'translate(-50%, 0) scale(0.65)',
            filter: 'blur(5px)',
            opacity: 0.4,
            zIndex: 5,
            left: '50%',
            height: '42%',
            bottom: '8%'
          };
      }
    }

    // Default Desktop
    switch (role) {
      case 'center':
        return {
          transform: 'translate(-50%, 0) scale(1.55)',
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
          left: '50%',
          height: '80%',
          bottom: '0%'
        };
      case 'left':
        return {
          transform: 'translate(-50%, 0) scale(0.85)',
          filter: 'blur(3px)',
          opacity: 0.7,
          zIndex: 10,
          left: '28%',
          height: '55%',
          bottom: '8%'
        };
      case 'right':
        return {
          transform: 'translate(-50%, 0) scale(0.85)',
          filter: 'blur(3px)',
          opacity: 0.7,
          zIndex: 10,
          left: '72%',
          height: '55%',
          bottom: '8%'
        };
      case 'back':
        return {
          transform: 'translate(-50%, 0) scale(0.7)',
          filter: 'blur(6px)',
          opacity: 0.5,
          zIndex: 5,
          left: '50%',
          height: '42%',
          bottom: '8%'
        };
    }
  };

  // Rotate Carousel
  const next = () => {
    setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);
  };

  // Assign roles based on active index
  const getCardRole = (index: number) => {
    const diff = (index - activeIndex + PRODUCTS.length) % PRODUCTS.length;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === 2) return 'back';
    return 'left'; // diff === 3
  };

  const handleCardClick = (index: number) => {
    const role = getCardRole(index);
    if (role === 'left') {
      prev();
    } else if (role === 'right') {
      next();
    }
  };

  return (
    <section 
      id="collection" 
      className="relative w-full h-screen bg-[#0A0A0A] overflow-hidden flex flex-col justify-center items-center px-4"
    >
      {/* Film Grain SVG Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06] z-[9]" xmlns="http://www.w3.org/2000/svg">
        <filter id="hero-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-noise)" />
      </svg>

      {/* Giant Ghost Text */}
      <h1 
        className="absolute select-none pointer-events-none font-display text-center text-white/5 z-0 leading-none tracking-tighter uppercase hero-ghost-text"
        style={{
          fontSize: 'clamp(100px, 26vw, 340px)',
          top: '18%',
          letterSpacing: '-0.02em',
        }}
      >
        NEXT GEN
      </h1>

      {/* 3D Carousel Container */}
      <div 
        className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] max-w-5xl mx-auto z-10 overflow-visible mt-16 flex items-center justify-center"
      >
        {PRODUCTS.map((product, i) => {
          const role = getCardRole(i);
          const styles = getRoleStyle(role);

          return (
            <div
              key={product.name}
              ref={(el) => { if (el) cardWrappersRef.current[i] = el; }}
              className="absolute inset-0 pointer-events-none flex items-center justify-center hero-card-wrapper"
            >
              <div
                onClick={() => handleCardClick(i)}
                className={`absolute pointer-events-auto rounded-[24px] border border-white/10 flex flex-col justify-between p-5 md:p-6 overflow-hidden cursor-pointer select-none w-[200px] sm:w-[260px] md:w-[310px]`}
                style={{
                  ...styles,
                  backgroundColor: product.color,
                  transition: 'left 700ms cubic-bezier(0.4, 0, 0.2, 1), bottom 700ms cubic-bezier(0.4, 0, 0.2, 1), height 700ms cubic-bezier(0.4, 0, 0.2, 1), transform 700ms cubic-bezier(0.4, 0, 0.2, 1), opacity 700ms cubic-bezier(0.4, 0, 0.2, 1), filter 700ms cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: role === 'center' 
                    ? `0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px ${product.accent}1c, inset 0 1px 1px rgba(255,255,255,0.1)` 
                    : `0 10px 20px rgba(0,0,0,0.5)`,
                }}
              >
                {/* Card Header */}
                <div className="flex justify-between items-start w-full">
                  <div className="text-left">
                    <h3 className="font-display text-xl sm:text-2xl tracking-wider text-white uppercase leading-none">
                      {product.name}
                    </h3>
                    <p className="font-sans text-[9px] sm:text-[10px] text-white/50 uppercase tracking-widest mt-1">
                      Audio Luxe
                    </p>
                  </div>
                  <span 
                    className="font-sans font-semibold text-xs bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10 text-gold-light"
                    style={{ color: role === 'center' ? '#C9A84C' : '#FFFFFFcc' }}
                  >
                    {product.price}
                  </span>
                </div>

                {/* Card Center: Realistic Earbud Photo */}
                <div className="relative flex-1 flex items-center justify-center py-4 w-full">
                  {/* Ambient accent glow behind the earbud */}
                  <div
                    className="absolute w-32 h-32 sm:w-44 sm:h-44 rounded-full blur-3xl opacity-30 transition-all duration-700"
                    style={{
                      background: `radial-gradient(circle, ${product.accent} 0%, transparent 70%)`
                    }}
                  />

                  {/* Real Earbud Photo */}
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain z-10 drop-shadow-[0_15px_25px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Subtle ambient rings orbiting the earbud */}
                  <div
                    className="absolute border border-white/5 rounded-full w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 pointer-events-none animate-spin"
                    style={{ animationDuration: '24s' }}
                  />
                  <div
                    className="absolute border border-white/5 border-dashed rounded-full w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 pointer-events-none animate-spin"
                    style={{ animationDuration: '36s', animationDirection: 'reverse' }}
                  />
                </div>

                {/* Card Footer Tagline */}
                <div className="w-full text-center pt-2 border-t border-white/5">
                  <p className="font-sans text-[10px] text-white/40 tracking-wider font-light truncate">
                    {product.tagline}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom UI Row */}
      <div className="absolute bottom-10 left-0 w-full px-8 sm:px-20 z-20 flex flex-col md:flex-row md:items-end md:justify-between pointer-events-none">
        
        {/* Bottom Left Details & Controls */}
        <div 
          ref={bottomTextsRef}
          className="max-w-[320px] pointer-events-auto flex flex-col items-start gap-4 mb-8 md:mb-0 hero-bottom-left"
        >
          <div>
            <h2 
              className="font-display text-gold uppercase leading-none"
              style={{ fontSize: 'clamp(28px, 5vw, 56px)' }}
            >
              {activeProduct.name}
            </h2>
            <p className="font-sans text-sm text-white/70 mt-1">
              {activeProduct.tagline}
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 items-center">
            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center text-white bg-transparent transition-all outline-none"
              aria-label="Previous product"
            >
              <ArrowLeft size={22} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center text-white bg-transparent transition-all outline-none"
              aria-label="Next product"
            >
              <ArrowRight size={22} />
            </motion.button>
          </div>
        </div>

        {/* Bottom Right CTA */}
        <div 
          ref={ctaRef}
          className="pointer-events-auto self-start md:self-auto hero-bottom-right"
        >
          <motion.a
            href="#buy"
            whileHover={{ opacity: 1, x: 4 }}
            className="flex items-center gap-3 font-display text-gold select-none cursor-pointer tracking-tighter"
            style={{ fontSize: 'clamp(20px, 3.5vw, 48px)', letterSpacing: '-0.02em' }}
          >
            <span>SHOP NOW</span>
            <ArrowRight className="w-8 h-8 sm:w-10 sm:h-10 text-gold" strokeWidth={2.5} />
          </motion.a>
        </div>

      </div>
    </section>
  );
}
