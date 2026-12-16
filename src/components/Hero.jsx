import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 72;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative bg-charcoal text-cream pt-24 md:pt-28 pb-12 px-5 sm:px-8 lg:px-10 overflow-hidden"
    >
      <div className="w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left: Vertical Socials + Transparent Cutout Portrait */}
          <motion.div
            className="lg:col-span-6 flex items-end gap-4 sm:gap-6 relative"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            {/* Vertical Social Rail */}
            <div className="hidden sm:flex flex-col gap-5 pb-36 text-xs font-semibold tracking-wider text-cream">
              <a
                href={siteData.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-butter transition-colors"
              >
                IG
              </a>
              <a
                href={siteData.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-butter transition-colors"
              >
                WA
              </a>
              <a
                href={`mailto:${siteData.contact.email}`}
                className="hover:text-butter transition-colors"
              >
                EM
              </a>
            </div>

            {/* Transparent Cutout Portrait — aligned cleanly near left corner */}
            <div className="relative flex-1 max-w-lg mx-auto lg:mx-0">
              <div className="aspect-[3/4] w-full flex items-end justify-center">
                <img
                  src="/images/Mishal.webp"
                  alt="Mishal S - Fashion Model"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Clear Intro Copy + Crisp Display Typography + Stat Row */}
          <motion.div
            className="lg:col-span-6 flex flex-col justify-between gap-10 lg:pb-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            {/* Upper right-aligned intro text */}
            <div className="lg:text-right space-y-3 lg:ml-auto max-w-md">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-butter/60 text-xs font-semibold tracking-wide text-butter">
                <span className="w-1.5 h-1.5 rounded-full bg-butter animate-pulse" />
                {siteData.availableText}
              </span>
              <p className="text-sm sm:text-base font-normal leading-relaxed text-cream">
                I&apos;m a fashion &amp; lifestyle model focused on bringing confidence, poise, and authentic visual presence to every campaign.
              </p>
            </div>

            {/* Clean Display Name in Poppins */}
            <div className="space-y-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="text-xl sm:text-3xl font-semibold text-butter mt-1.5">
                  ©
                </span>
                <h1 className="font-display font-bold tracking-normal leading-[1.06] text-butter">
                  <span className="block text-5xl sm:text-6xl xl:text-[4.5rem] uppercase tracking-wide whitespace-nowrap">
                    {siteData.name}
                  </span>
                  <span className="block text-2xl sm:text-3xl xl:text-4xl font-semibold text-cream mt-2">
                    Fashion &amp; Lifestyle Model
                  </span>
                </h1>
              </div>

              {/* Clean Metric & CTA Strip */}
              <div className="pt-5 border-t border-butter/25 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-7">
                  {siteData.stats.map((stat, index) => (
                    <div key={index}>
                      <div className="font-display text-2xl sm:text-3xl font-bold text-butter leading-none">
                        <Counter end={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-cream/90 mt-1.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-6 py-3 rounded-full bg-butter text-charcoal text-xs sm:text-sm font-semibold tracking-wide hover:bg-butter-pale transition-colors"
                >
                  Book Shoot →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};



const Counter = ({ end, suffix = '' }) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const duration = 1200;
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
