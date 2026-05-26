import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  { name: 'Jordan M.', role: 'Music Producer', quote: "The spatial audio is unreal. These are the best earbuds I've ever used — period." },
  { name: 'Priya S.', role: 'UX Designer', quote: 'Wore them on a 14-hour flight. Noise cancellation was flawless. Zero ear fatigue.' },
  { name: 'Alex T.', role: 'Software Engineer', quote: "Crystal-clear calls, incredible battery. My team can't tell I'm on earbuds." },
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

export default function Reviews() {
  return (
    <section 
      id="reviews" 
      className="w-full py-24 px-8 bg-[#080808] relative overflow-hidden"
    >
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 
            className="font-display text-white uppercase tracking-tight leading-none"
            style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
          >
            WHAT THEY SAY
          </h2>
          <span className="h-[2px] w-16 bg-gold mt-3 block rounded-full" />
        </div>

        {/* 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, borderColor: 'rgba(201, 168, 76, 0.3)', boxShadow: '0 15px 30px rgba(0,0,0,0.5), 0 0 20px rgba(201, 168, 76, 0.05)' }}
              className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 text-left transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Card background overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none rounded-2xl" />

              <div className="z-10">
                {/* 5 Gold Stars */}
                <div className="flex gap-1 text-gold mb-3 text-sm">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-sans text-sm text-white/75 italic leading-relaxed mb-5 font-light">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="z-10 mt-auto pt-4 border-t border-white/5 flex flex-col">
                <span className="font-sans font-semibold text-white text-sm">
                  {testimonial.name}
                </span>
                <span className="font-sans text-white/40 text-xs mt-0.5 tracking-wider">
                  {testimonial.role}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
