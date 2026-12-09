import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../data';

const Journey = () => {
  const quoteRef = useRef(null);

  useEffect(() => {
    const quote = quoteRef.current;
    if (!quote) return;

    const words = quote.querySelectorAll('.word');

    gsap.fromTo(
      words,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: quote,
          start: 'top 70%',
        },
      }
    );
  }, []);

  const words = siteData.journeyQuote.split(' ');

  return (
    <section
      id="journey"
      className="relative py-32 md:py-40 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="text-[20vw] font-tight font-black text-orange-primary">
          DREAMS
        </div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-orange-primary text-sm md:text-base font-medium tracking-wider uppercase">
            My Journey
          </p>
        </motion.div>

        {/* Large pull-quote */}
        <div ref={quoteRef} className="text-center">
          <blockquote className="text-5xl md:text-7xl lg:text-8xl font-tight font-black leading-tight">
            {words.map((word, index) => (
              <span
                key={index}
                className={`word inline-block mr-4 md:mr-6 ${
                  word.includes('Bigger') || word.includes('Dreams')
                    ? 'text-gradient'
                    : 'text-cream'
                }`}
              >
                {word}
              </span>
            ))}
          </blockquote>
        </div>

        {/* Attribution */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-4">
            <div className="h-px w-16 bg-orange-primary" />
            <p className="text-muted font-medium text-lg">{siteData.name}</p>
            <div className="h-px w-16 bg-orange-primary" />
          </div>
        </motion.div>

        {/* Decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-orange-primary to-orange-light blur-[150px] opacity-10 pointer-events-none" />
      </div>
    </section>
  );
};

export default Journey;
