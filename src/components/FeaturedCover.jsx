import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FeaturedCover = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    // Keep featured cover static without mouse-tracking tilt
  }, []);

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-10 lg:px-14 bg-charcoal overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-butter text-xs font-bold tracking-[0.22em] uppercase mb-3">
            Featured Cover
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold uppercase tracking-tight text-cream">
            The Next <span className="text-butter">Chapter</span>
          </h2>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Magazine cover */}
          <div
            ref={imageRef}
            className="relative overflow-hidden border border-butter/20 bg-charcoal-surface p-3"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src="/images/hero.svg"
              alt="Mishal - The Next Chapter magazine cover"
              className="w-full h-auto object-cover"
              loading="lazy"
            />

            {/* Overlay text (optional - if you want to add "THE NEXT CHAPTER" text on top) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-center space-y-4 px-8">
                <h3 className="text-5xl md:text-7xl font-display font-extrabold uppercase text-butter opacity-0 hover:opacity-100 transition-opacity duration-500">
                  THE NEXT
                  <br />
                  CHAPTER
                </h3>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCover;
