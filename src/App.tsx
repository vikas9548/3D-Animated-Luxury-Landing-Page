import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Configurator from './components/Configurator';
import ExplodedView from './components/ExplodedView';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Checkout from './components/Checkout';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(true);

  // Simulate loading assets
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // Custom cursor movement with lerp smoothing (0.12)
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    
    if (window.innerWidth >= 1024) {
      const cursor = { x: -100, y: -100 };
      const target = { x: -100, y: -100 };
      
      const handleMouseMove = (e: MouseEvent) => {
        target.x = e.clientX;
        target.y = e.clientY;
      };
      
      window.addEventListener('mousemove', handleMouseMove);
      
      let animId: number;
      const updateCursor = () => {
        cursor.x += (target.x - cursor.x) * 0.12;
        cursor.y += (target.y - cursor.y) * 0.12;
        
        const cursorEl = document.getElementById('custom-cursor');
        if (cursorEl) {
          cursorEl.style.transform = `translate3d(${cursor.x - 12}px, ${cursor.y - 12}px, 0)`;
        }
        animId = requestAnimationFrame(updateCursor);
      };
      
      updateCursor();
      
      return () => {
        window.removeEventListener('resize', checkDevice);
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animId);
      };
    }

    return () => {
      window.removeEventListener('resize', checkDevice);
    };
  }, [loading]);

  // Unified GSAP Entrance Animation Timeline
  useEffect(() => {
    if (!loading) {
      const tl = gsap.timeline();
      
      // Animate Navbar (from y: -30)
      tl.fromTo(
        "nav",
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
      
      // Animate Hero giant ghost text (from y: 60)
      tl.fromTo(
        ".hero-ghost-text",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 0.04, duration: 1.2, ease: "power3.out" },
        "-=0.6"
      );
      
      // Animate Hero cards (from y: 60)
      tl.fromTo(
        ".hero-card-wrapper",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 1.2, ease: "power3.out" },
        "-=0.8"
      );
      
      // Animate Hero bottom left details and bottom right CTA
      tl.fromTo(
        [".hero-bottom-left", ".hero-bottom-right"],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      );
    }
  }, [loading]);

  // Keep references to product colors for configurator preview
  const PRODUCTS = [
    { color: '#1A1A1A', accent: '#C9A84C' }, // AuraPods X1
    { color: '#111111', accent: '#A0A0A0' }, // AuraPods X2
    { color: '#0A0A0B', accent: '#7B61FF' }, // AuraPods X3
    { color: '#181818', accent: '#FF6B35' }, // AuraPods X4
  ];

  const currentProduct = PRODUCTS[activeIndex];

  return (
    <>
      {/* Custom Lerp Cursor (Desktop Only) */}
      {!isMobile && !loading && (
        <div 
          id="custom-cursor" 
          className="fixed top-0 left-0 w-6 h-6 rounded-full border-[1.5px] border-gold/70 pointer-events-none z-[99999] transition-opacity duration-300"
          style={{ transform: 'translate3d(-100px, -100px, 0)' }}
        />
      )}

      {/* Global Grain SVG Overlay */}
      <div className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.06] z-[9999]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="global-noise-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#global-noise-filter)" />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            className="fixed inset-0 w-full h-full bg-[#070707] z-[99999] flex flex-col justify-center items-center"
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Elegant Spinning Chrono Loader */}
            <div className="relative w-24 h-24 mb-8">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-gold/30"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-double border-gold/50"
              />
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#121212] to-[#1C1C1C] border border-white/5 flex items-center justify-center shadow-2xl">
                <span className="font-display text-gold text-lg tracking-widest font-semibold">A</span>
              </div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-display text-4xl text-white tracking-[0.2em] uppercase"
            >
              LUXE TECH
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="font-sans text-[10px] text-white tracking-[0.3em] uppercase mt-2 font-medium"
            >
              Initializing Acoustic Vault
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col w-full min-h-screen bg-[#0A0A0A] overflow-visible"
          >
            <Navbar />
            
            <main className="w-full flex flex-col overflow-visible">
              <Hero />
              
              <Configurator 
                activeIndex={activeIndex} 
                setActiveIndex={setActiveIndex} 
              />
              
              <ExplodedView 
                color={currentProduct.color} 
                accent={currentProduct.accent} 
              />
              
              <Features />
              
              <Gallery />
              
              <Reviews />
              
              <Checkout />
            </main>

            {/* Clean Footer Section */}
            <footer className="w-full bg-black border-t border-white/[0.06] py-8 px-8 relative">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left relative z-10">
                
                {/* Left side copyright */}
                <div className="text-center sm:text-left">
                  <h2 className="font-display text-xl text-gold tracking-wider leading-none">LUXE TECH</h2>
                  <p className="font-sans text-[10px] text-white/30 mt-1 font-light uppercase tracking-widest">
                    © 2025 All rights reserved.
                  </p>
                </div>

                {/* Right side social links */}
                <div className="flex gap-6 items-center">
                  <a href="#" className="text-white/40 hover:text-gold transition-colors duration-200" aria-label="Twitter">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-white/40 hover:text-gold transition-colors duration-200" aria-label="Instagram">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
                    </svg>
                  </a>
                  <a href="#" className="text-white/40 hover:text-gold transition-colors duration-200" aria-label="YouTube">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                    </svg>
                  </a>
                </div>

              </div>
            </footer>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
