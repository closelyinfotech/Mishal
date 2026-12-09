import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FeaturedCover = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    // 3D tilt effect on hover
    const handleMouseMove = (e) => {
      const rect = image.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      gsap.to(image, {
        rotateX,
        rotateY,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(image, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    image.addEventListener('mousemove', handleMouseMove);
    image.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      image.removeEventListener('mousemove', handleMouseMove);
      image.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-orange-primary text-sm md:text-base font-medium tracking-wider uppercase mb-4">
            Featured Cover
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-tight font-black">
            The Next <span className="text-gradient">Chapter</span>
          </h2>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Glow effect behind */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-primary to-orange-light blur-[120px] opacity-20" />

          {/* Magazine cover */}
          <div
            ref={imageRef}
            className="relative rounded-card-lg overflow-hidden border-4 border-orange-primary/50 shadow-2xl"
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
                <h3 className="text-5xl md:text-7xl font-serif italic text-cream drop-shadow-2xl opacity-0 hover:opacity-100 transition-opacity duration-500">
                  THE NEXT
                  <br />
                  CHAPTER
                </h3>
              </div>
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-primary/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-light/20 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCover;
