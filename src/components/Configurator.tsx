import { motion } from 'framer-motion';
import Earbuds3D from './Earbuds3D';

interface Product {
  name: string;
  tagline: string;
  price: string;
  color: string;
  accent: string;
  editionName: string;
  description: string;
}

const CONFIGS: Product[] = [
  { 
    name: 'AuraPods X1', 
    tagline: 'Zero-noise. Pure sound.', 
    price: '$299', 
    color: '#1A1A1A', 
    accent: '#C9A84C',
    editionName: '18K Gold Luxury',
    description: 'Finished with custom-brushed titanium bodies, deep black accents, and signature 18-karat gold-plated outer controls.'
  },
  { 
    name: 'AuraPods X2', 
    tagline: 'Deep bass. Crisp highs.', 
    price: '$349', 
    color: '#111111', 
    accent: '#A0A0A0',
    editionName: 'Stealth Titanium',
    description: 'Sleek matte-charcoal casing with orbital sandblasted steel caps, offering a muted, ultra-modern luxury feel.'
  },
  { 
    name: 'AuraPods X3', 
    tagline: 'Spatial audio unleashed.', 
    price: '$399', 
    color: '#0A0A0B', 
    accent: '#7B61FF',
    editionName: 'Cyber Purple Edition',
    description: 'Deep obsidian shells with a cosmic ultraviolet accent ring that reacts dynamically to sound and ambient charge.'
  },
  { 
    name: 'AuraPods X4', 
    tagline: 'Built for the relentless.', 
    price: '$449', 
    color: '#181818', 
    accent: '#FF6B35',
    editionName: 'Sunset Copper',
    description: 'Polished carbon-fiber build coupled with rich anodized copper control interfaces, engineered for athletic luxury.'
  },
];

interface ConfiguratorProps {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export default function Configurator({ activeIndex, setActiveIndex }: ConfiguratorProps) {
  const currentProduct = CONFIGS[activeIndex];

  const specs = [
    { label: "Active Noise Cancellation", value: "50dB Hybrid" },
    { label: "Total Playback Time", value: "40 Hours" },
    { label: "Biometric Diagnostics", value: "Real-time HR" },
    { label: "Acoustic Drivers", value: "11mm Gold-Plated" }
  ];

  return (
    <section 
      id="collection" 
      className="w-full py-24 bg-[#080808] border-t border-white/5 relative overflow-hidden"
    >
      {/* Background soft ambient glows */}
      <div 
        className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 pointer-events-none transition-all duration-1000"
        style={{ background: `radial-gradient(circle, ${currentProduct.accent} 0%, transparent 70%)` }}
      />
      <div 
        className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-10 pointer-events-none transition-all duration-1000"
        style={{ background: `radial-gradient(circle, ${currentProduct.accent} 0%, transparent 70%)` }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-sans text-xs tracking-[0.2em] uppercase font-semibold mb-3"
          >
            Customization
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl sm:text-6xl text-white uppercase tracking-tight"
          >
            Tailored Excellence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-sans text-sm sm:text-base text-white/60 mt-4 max-w-xl mx-auto font-light"
          >
            Customize your acoustic experience. Select from our four curated, aerospace-grade material builds.
          </motion.p>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Selector */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-8">
            <div className="glassmorphic p-8 rounded-[24px]">
              <span className="font-sans text-xs text-gold uppercase tracking-widest font-semibold block mb-2">
                Selected Build
              </span>
              <h3 className="font-display text-3xl text-white tracking-wide uppercase leading-none">
                {currentProduct.editionName}
              </h3>
              <p className="font-sans text-xs text-white/40 mt-1 uppercase tracking-widest">
                Edition {currentProduct.name}
              </p>
              
              <p className="font-sans text-sm text-white/70 mt-6 font-light leading-relaxed">
                {currentProduct.description}
              </p>

              {/* Price Tag */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                <span className="font-display text-4xl text-gold-light">{currentProduct.price}</span>
                <span className="font-sans text-xs text-white/40 uppercase tracking-widest">Free Express Shipping</span>
              </div>
            </div>

            {/* Selection Grid */}
            <div className="flex flex-col gap-4">
              <h4 className="font-sans text-xs text-white/50 uppercase tracking-widest font-semibold">
                Available Masterpieces
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {CONFIGS.map((config, i) => (
                  <button
                    key={config.name}
                    onClick={() => setActiveIndex(i)}
                    className={`p-4 rounded-[16px] text-left transition-all duration-300 border flex flex-col gap-3 ${
                      activeIndex === i 
                        ? 'bg-white/[0.04] border-gold glow-gold' 
                        : 'bg-transparent border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="font-display text-lg text-white uppercase">{config.name}</span>
                      <div 
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: config.accent }}
                      />
                    </div>
                    <span className="font-sans text-[10px] text-white/40 uppercase tracking-widest">
                      {config.accent === '#C9A84C' ? 'Gold' : config.accent === '#A0A0A0' ? 'Titanium' : config.accent === '#7B61FF' ? 'Cyber' : 'Sunset'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Preview Frame */}
          <div className="lg:col-span-7 order-1 lg:order-2 h-[400px] sm:h-[500px] relative glassmorphic rounded-[32px] overflow-hidden group">
            {/* Glossy lighting sweep overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-white/[0.04] pointer-events-none" />
            
            <div className="absolute top-6 left-6 z-10 flex gap-2">
              <span className="font-sans text-[10px] text-white/40 border border-white/10 rounded-full px-3 py-1 uppercase tracking-widest backdrop-blur-md">
                3D Interactive Canvas
              </span>
              <span className="font-sans text-[10px] text-gold/80 border border-gold/20 bg-gold/5 rounded-full px-3 py-1 uppercase tracking-widest backdrop-blur-md animate-pulse">
                Click & Parallax
              </span>
            </div>

            {/* Embedded 3D Canvas */}
            <div className="w-full h-full">
              <Earbuds3D 
                color={currentProduct.color} 
                accent={currentProduct.accent}
                explodedProgress={0}
                scrollProgress={0}
              />
            </div>
            
            {/* Tech specs inside the frame */}
            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 sm:grid-cols-4 gap-4 z-10 pointer-events-none">
              {specs.map((spec) => (
                <div key={spec.label} className="bg-black/60 backdrop-blur-md border border-white/5 rounded-[12px] p-3 text-left">
                  <span className="font-sans text-[9px] text-white/40 uppercase tracking-wider block">
                    {spec.label}
                  </span>
                  <span className="font-sans text-xs text-white font-medium block mt-1">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
