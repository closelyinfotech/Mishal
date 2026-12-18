import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data';
import { InstagramIcon, WhatsAppIcon, EmailIcon } from './SocialIcons';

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
      className="relative bg-butter text-charcoal pt-24 lg:pt-[84px] pb-10 lg:pb-0 lg:min-h-screen flex items-end px-5 sm:px-8 lg:px-10 overflow-hidden"
    >
      <div className="w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Vertical Socials + Viewport-Fitted Transparent Cutout Portrait */}
          <motion.div
            className="lg:col-span-6 flex items-end gap-4 sm:gap-6 relative"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            {/* Vertical Social Rail */}
            <div className="hidden sm:flex flex-col gap-4 pb-20 lg:pb-28 text-charcoal">
              <a
                href={siteData.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-full border border-charcoal/25 flex items-center justify-center hover:bg-charcoal hover:text-butter transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteData.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full border border-charcoal/25 flex items-center justify-center hover:bg-charcoal hover:text-butter transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${siteData.contact.email}`}
                aria-label="Email"
                title="Email"
                className="w-9 h-9 rounded-full border border-charcoal/25 flex items-center justify-center hover:bg-charcoal hover:text-butter transition-all duration-300"
              >
                <EmailIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Transparent Cutout Portrait — sits flush at bottom below navbar */}
            <div className="relative flex-1 max-w-xl mx-auto lg:mx-0">
              <div className="aspect-[3/4] lg:aspect-auto lg:h-[calc(100vh-88px)] lg:max-h-[820px] w-full flex items-end justify-center lg:justify-start">
                <img
                  src="/images/Mishal.webp"
                  alt="Mishal S - Fashion Model"
                  className="block max-h-full w-auto max-w-full object-contain object-bottom"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Clear Intro Copy + Crisp Display Typography + Stat Row */}
          <motion.div
            className="lg:col-span-6 flex flex-col justify-center gap-8 lg:gap-14 lg:h-[calc(100vh-88px)] lg:max-h-[820px] lg:pb-12"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            {/* Upper right-aligned intro text */}
            <div className="lg:text-right space-y-3 lg:ml-auto max-w-md">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-charcoal/50 text-xs font-semibold tracking-wide text-charcoal">
                <span className="w-1.5 h-1.5 rounded-full bg-charcoal animate-pulse" />
                {siteData.availableText}
              </span>
              <p className="text-sm sm:text-base font-medium leading-relaxed text-charcoal">
                I&apos;m a fashion &amp; lifestyle model focused on bringing confidence, poise, and authentic visual presence to every campaign.
              </p>
            </div>

            {/* Clean Display Name in Poppins */}
            <div className="space-y-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <h1 className="font-display font-bold tracking-normal leading-[1.06] text-charcoal">
                  <span className="block text-5xl sm:text-6xl xl:text-[4.5rem] uppercase tracking-wide whitespace-nowrap">
                    {siteData.name}
                  </span>
                  <span className="block text-2xl sm:text-3xl xl:text-4xl font-semibold text-charcoal/85 mt-2">
                    Fashion &amp; Lifestyle Model
                  </span>
                </h1>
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
