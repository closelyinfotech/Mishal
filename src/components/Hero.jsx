import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { siteData } from '../data';

const Hero = () => {
  const imageRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    // Orange glow pulsing animation
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.1,
        opacity: 0.4,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    // Floating animation for stat cards
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach((card, index) => {
      gsap.to(card, {
        y: -20,
        duration: 2 + index * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2,
      });
    });
  }, []);

  const titleWords = siteData.heroTitle.split(' ');

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 pt-32 pb-20 overflow-hidden">
      {/* Giant faded background text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
        <h1 className="text-[12vw] md:text-[18vw] font-tight font-black tracking-tighter text-white">
          {siteData.name.toUpperCase()}
        </h1>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        {/* Left: Text Content */}
        <div className="space-y-8">
          {/* Tagline */}
          <motion.p
            className="text-orange-primary text-sm md:text-base font-medium tracking-wider uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.6 }}
          >
            {siteData.tagline}
          </motion.p>

          {/* Hero Title with staggered animation */}
          <div className="overflow-hidden">
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-tight font-black leading-[0.9] tracking-tight">
              {titleWords.map((word, index) => (
                <motion.span
                  key={index}
                  className={`inline-block mr-4 md:mr-6 ${
                    word === siteData.heroHighlight ? 'text-gradient' : 'text-white'
                  }`}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 3.6 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap gap-6 pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.2, duration: 0.6 }}
          >
            {siteData.stats.map((stat, index) => (
              <div key={index} className="floating-card">
                <div className="bg-cream rounded-card px-6 py-4 shadow-lg">
                  <div className="text-3xl md:text-4xl font-tight font-black text-orange-primary">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-dark/70 font-medium mt-1">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Available Card */}
          <motion.div
            className="floating-card inline-block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 4.5, duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-orange-primary to-orange-light rounded-card px-6 py-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cream rounded-full animate-pulse" />
                <span className="text-cream font-semibold">{siteData.availableText}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Image with orange glow */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.8, duration: 1, ease: 'easeOut' }}
        >
          {/* Orange glow backdrop */}
          <div
            ref={glowRef}
            className="absolute inset-0 bg-gradient-to-br from-orange-primary to-orange-light blur-[100px] opacity-30 rounded-full"
          />

          {/* Image */}
          <div className="relative z-10 rounded-card-lg overflow-hidden border-2 border-orange-primary/30 shadow-2xl">
            <img
              ref={imageRef}
              src="/images/Mishal.jpeg"
              alt="Mishal - Fashion Model"
              className="w-full h-auto object-cover hover-grow"
              loading="lazy"
              style={{
                filter: 'brightness(1.05) contrast(1.1)',
                mixBlendMode: 'normal',
              }}
            />
            {/* Orange gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-orange-primary/20 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Counter component with animation
const Counter = ({ end, suffix = '' }) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
};

export default Hero;
