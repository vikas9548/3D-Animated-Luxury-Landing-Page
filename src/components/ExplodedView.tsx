import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Earbuds3D from './Earbuds3D';

interface ExplodedViewProps {
  color: string;
  accent: string;
}

const STAGES = [
  {
    label: "Acoustics",
    title: "Beryllium-Coated Chamber",
    desc: "The acoustic core is engineered with custom 11mm beryllium-coated dynamic drivers. This structural separation isolates treble from mid-bass, eliminating housing distortion and delivering pure, ultra-wide soundstage frequencies."
  },
  {
    label: "Tactile Control",
    title: "Gold Capacitive Interface",
    desc: "Encased in brushed 18-karat gold plating is a multi-point capacitance touch controller. Program swift swipe gestures for high-precision volume adjustments, track jumping, and smart assistants."
  },
  {
    label: "Ergonomics",
    title: "Liquid-Silicone Isolation",
    desc: "A medical-grade silicone tip designed to conform naturally to the human ear canal. Featuring micro-grooves that amplify friction by 40%, creating an airtight seal that naturally blocks 24dB of ambient noise."
  }
];

export default function ExplodedView({ color, accent }: ExplodedViewProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progression through this section
      // 0 when section top is at viewport top
      // 1 when section bottom is at viewport bottom
      const topOffset = -rect.top;
      const scrollableDistance = sectionHeight - viewportHeight;
      
      if (scrollableDistance <= 0) return;
      
      const progress = Math.max(0, Math.min(1, topOffset / scrollableDistance));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine active stage text index (0, 1, or 2)
  const activeStageIndex = Math.min(
    STAGES.length - 1,
    Math.floor(scrollProgress * STAGES.length)
  );

  return (
    <section 
      ref={sectionRef} 
      id="features"
      className="relative h-[250vh] bg-[#070707] border-t border-white/5 w-full"
    >
      {/* Sticky Frame */}
      <div className="sticky top-0 left-0 w-full h-screen flex flex-col lg:flex-row items-center overflow-hidden px-8 sm:px-16 lg:px-24">
        
        {/* Left Column: Exploded text boxes */}
        <div className="w-full lg:w-1/2 h-[45vh] lg:h-full flex flex-col justify-center relative z-10 order-2 lg:order-1 mt-6 lg:mt-0">
          
          <div className="max-w-md">
            <span className="font-sans text-xs text-gold uppercase tracking-[0.2em] font-semibold block mb-2">
              Engineering Breakdown
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-none mb-6">
              EXPLODED ANATOMY
            </h2>
            
            {/* Scroll Indicator Dot-bar */}
            <div className="flex gap-2 mb-8">
              {STAGES.map((_, idx) => (
                <div 
                  key={idx}
                  className="h-1 bg-white/10 rounded-full transition-all duration-500 overflow-hidden"
                  style={{ width: activeStageIndex === idx ? '40px' : '12px' }}
                >
                  <div 
                    className="h-full bg-gold transition-all duration-300"
                    style={{ 
                      width: activeStageIndex === idx 
                        ? `${(scrollProgress % (1 / STAGES.length)) * STAGES.length * 100}%` 
                        : '0%' 
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Changing Stage Texts */}
            <div className="min-h-[220px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStageIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <span className="font-sans text-[10px] text-gold border border-gold/20 bg-gold/5 px-2.5 py-0.5 rounded-full uppercase tracking-widest font-medium inline-block mb-3">
                    {STAGES[activeStageIndex].label}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide">
                    {STAGES[activeStageIndex].title}
                  </h3>
                  <p className="font-sans text-sm text-white/60 leading-relaxed mt-4 font-light">
                    {STAGES[activeStageIndex].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <p className="font-sans text-[10px] text-white/30 uppercase tracking-widest mt-12 hidden lg:block">
              ↓ Scroll to dismantle the assembly
            </p>
          </div>

        </div>

        {/* Right Column: Sticky 3D Canvas */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-[80vh] relative order-1 lg:order-2 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Ambient Background Grid lines */}
            <div className="absolute w-[80%] h-[80%] border border-white/5 rounded-full pointer-events-none" />
            <div className="absolute w-[60%] h-[60%] border border-white/5 border-dashed rounded-full pointer-events-none" />
            <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
            <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />

            <div className="w-full h-full relative">
              {/* 3D Earbuds render, with explodedProgress driven directly by scrollProgress */}
              <Earbuds3D 
                color={color} 
                accent={accent}
                explodedProgress={scrollProgress} 
                scrollProgress={scrollProgress * 0.4}
              />
            </div>
          </div>
          
          {/* Scroll progress indicators floating on canvas */}
          <div className="absolute bottom-6 right-6 font-mono text-[10px] text-white/30 tracking-widest">
            EXPLODED_PRG // {Math.round(scrollProgress * 100)}%
          </div>
        </div>

      </div>
    </section>
  );
}
