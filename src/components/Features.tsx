import { motion } from 'framer-motion';
import { Zap, Waves, Bluetooth } from 'lucide-react';

const FEATURES = [
  { icon: 'Zap', title: 'Ultra-Fast Charging', desc: '15 minutes gives you 3 hours of playtime. Power when you need it.' },
  { icon: 'Waves', title: 'Adaptive ANC', desc: 'AI-driven noise cancellation that learns your environment in real-time.' },
  { icon: 'Bluetooth', title: '40hr Battery', desc: 'All-day and all-night. Go further without hunting for a charger.' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1] as any // premium ease-out curve
    }
  }
};

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Zap':
      return <Zap className="w-8 h-8 text-gold" />;
    case 'Waves':
      return <Waves className="w-8 h-8 text-gold" />;
    case 'Bluetooth':
      return <Bluetooth className="w-8 h-8 text-gold" />;
    default:
      return null;
  }
};

export default function Features() {
  return (
    <section 
      id="features" 
      className="w-full py-24 px-8 bg-[#0D0D0D] relative overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 
            className="font-display text-white uppercase tracking-tight leading-none"
            style={{ fontSize: 'clamp(40px, 8vw, 96px)' }}
          >
            ENGINEERED TO PERFECTION
          </h2>
          <span className="h-[2px] w-16 bg-gold mt-3 block rounded-full" />
        </div>

        {/* 3-Column Feature Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, borderColor: 'rgba(201, 168, 76, 0.3)', boxShadow: '0 15px 30px rgba(0,0,0,0.5), 0 0 20px rgba(201, 168, 76, 0.05)' }}
              className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 text-left transition-all duration-300 relative group flex flex-col items-start"
            >
              {/* Background gradient mask */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none rounded-2xl" />
              
              {/* Icon Container */}
              <div className="mb-6 p-3 rounded-[12px] bg-white/[0.02] border border-white/5 group-hover:bg-gold/10 group-hover:border-gold/20 transition-all duration-300">
                {getIcon(feature.icon)}
              </div>

              {/* Title */}
              <h3 className="font-sans font-semibold text-white text-lg mb-2 tracking-wide group-hover:text-gold-light transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-white/60 leading-relaxed font-light">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
