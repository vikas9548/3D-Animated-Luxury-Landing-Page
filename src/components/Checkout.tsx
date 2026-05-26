import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Check } from 'lucide-react';

export default function Checkout() {
  const [orderState, setOrderState] = useState<'idle' | 'loading' | 'success'>('idle');

  const triggerOrder = () => {
    setOrderState('loading');
    setTimeout(() => {
      setOrderState('success');
    }, 2000);
  };

  return (
    <section 
      id="buy" 
      className="w-full py-32 px-8 flex flex-col justify-center items-center text-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, rgba(201, 168, 76, 0.12) 0%, #080808 70%)'
      }}
    >
      <div className="max-w-4xl mx-auto z-10 min-h-[380px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          
          {orderState === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              {/* Eyebrow */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-sans text-xs font-semibold uppercase tracking-widest text-gold mb-4"
              >
                LIMITED DROP
              </motion.p>

              {/* Headline */}
              <h2 
                className="font-display text-white uppercase mb-6 leading-none select-none"
                style={{ 
                  fontSize: 'clamp(52px, 10vw, 120px)',
                  lineHeight: '1'
                }}
              >
                YOUR SOUND. YOUR RULES.
              </h2>

              {/* Subtext */}
              <p className="font-sans text-base text-white/60 mb-10 max-w-lg font-light leading-relaxed">
                Only 500 units in this wave. Once they're gone, they're gone.
              </p>

              {/* CTA Button */}
              <motion.button
                whileHover={{ 
                  scale: 1.04,
                  boxShadow: '0 0 40px rgba(201, 168, 76, 0.4)'
                }}
                whileTap={{ scale: 0.97 }}
                onClick={triggerOrder}
                className="font-display text-2xl bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] text-black px-14 py-5 rounded-full tracking-wider font-bold transition-all outline-none"
              >
                ORDER NOW — $299
              </motion.button>

              {/* Trust Footer */}
              <p className="font-sans text-xs text-white/40 mt-5 font-light tracking-wide">
                Free shipping · 30-day returns · 2-year warranty
              </p>
            </motion.div>
          )}

          {orderState === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center justify-center py-12 gap-4"
            >
              <Loader2 className="w-12 h-12 text-gold animate-spin" />
              <h3 className="font-display text-2xl text-white uppercase tracking-wider mt-2">Connecting Secure Vault</h3>
              <p className="font-sans text-xs text-white/40 max-w-[280px] leading-relaxed font-light">
                Securing allocation and routing through instant checkout node...
              </p>
            </motion.div>
          )}

          {orderState === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-8 gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold mb-2 shadow-[0_0_20px_rgba(201,168,76,0.2)]">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-display text-3xl text-white uppercase tracking-wider leading-none">ORDER RESERVED</h3>
              <p className="font-sans text-sm text-white/70 max-w-sm leading-relaxed font-light mt-1">
                Your allocation is locked. You will receive an email invoice shortly to finalize shipment. Welcome to the vault.
              </p>
              <button 
                onClick={() => setOrderState('idle')}
                className="mt-6 text-[10px] text-gold hover:underline uppercase tracking-widest font-mono"
              >
                ← Return to configuration
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  );
}
