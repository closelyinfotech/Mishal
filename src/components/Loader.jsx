import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../data';

const Loader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const letters = siteData.name.split('');

  useEffect(() => {
    // Hide loader after animation completes
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = 'auto';
    }, 3000);

    document.body.style.overflow = 'hidden';

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Orange fill animation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-orange-primary to-orange-light"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Letters revealing one by one */}
          <div className="relative z-10 flex gap-3 md:gap-6">
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                className="text-5xl md:text-8xl font-tight font-black text-cream"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.8 + index * 0.1,
                  ease: 'easeOut',
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
