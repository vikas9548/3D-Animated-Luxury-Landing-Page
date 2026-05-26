import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  {
    type: "text",
    tag: "LIFESTYLE",
    title: "Aura in the Wild",
    desc: "Crafted for those who walk the boundary of absolute focus and elegant design. From high-pace boardroom deliberations to quiet midnight flights, AuraPods integrate seamlessly into the luxury lifestyle.",
  },
  {
    type: "image",
    src: "/gallery1.png",
    caption: "Acoustic Craftsmanship",
    detail: "Beryllium structures and brushed gold plating meet dark marble symmetry."
  },
  {
    type: "image",
    src: "/gallery2.png",
    caption: "Stealth Mobility",
    detail: "The pocket-sized, micro-textured charging case resting on premium mahogany."
  },
  {
    type: "image",
    src: "/gallery3.png",
    caption: "Sleek Ergonomics",
    detail: "Designed to rest naturally, serving as a subtle gold-finished accent piece."
  }
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const trigger = triggerRef.current;
    if (!container || !trigger) return;

    // Calculate horizontal scroll distance
    const getScrollAmount = () => {
      return -(container.scrollWidth - window.innerWidth);
    };

    const pin = gsap.to(container, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: trigger,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${container.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
        // antialiasing fix
        anticipatePin: 1,
      }
    });

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <div 
      ref={triggerRef} 
      className="relative bg-[#070707] w-full overflow-hidden"
    >
      {/* Sticky Scroll Container */}
      <div 
        ref={containerRef} 
        className="flex h-screen items-center px-12 md:px-24 gap-12 md:gap-16 w-max relative"
      >
        {SLIDES.map((slide, idx) => (
          <div 
            key={idx} 
            className="flex-shrink-0 select-none"
          >
            {slide.type === "text" ? (
              <div className="w-[300px] sm:w-[450px] text-left pr-6">
                <span className="font-sans text-xs text-gold uppercase tracking-[0.2em] font-semibold block mb-3">
                  {slide.tag}
                </span>
                <h2 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-tight leading-none mb-6">
                  {slide.title}
                </h2>
                <p className="font-sans text-sm sm:text-base text-white/60 leading-relaxed font-light">
                  {slide.desc}
                </p>
                <div className="mt-8 flex items-center gap-3 text-xs text-white/30 tracking-widest font-mono">
                  <span>SCROLL DOWN TO REVEAL</span>
                  <div className="w-12 h-[1px] bg-white/20 animate-pulse" />
                </div>
              </div>
            ) : (
              <div className="relative w-[320px] sm:w-[500px] md:w-[680px] h-[55vh] md:h-[65vh] rounded-[24px] overflow-hidden group border border-white/5">
                {/* Image */}
                <img 
                  src={slide.src} 
                  alt={slide.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Shadow Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
                
                {/* Details Footer */}
                <div className="absolute bottom-8 left-8 right-8 z-10 text-left">
                  <span className="font-sans text-[10px] text-gold border border-gold/20 bg-gold/5 px-2.5 py-0.5 rounded-full uppercase tracking-widest font-semibold inline-block mb-3">
                    AURA FEATURED
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-white uppercase tracking-wide">
                    {slide.caption}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-white/60 mt-2 font-light leading-relaxed max-w-md">
                    {slide.detail}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
