import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../data';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredSection, setHoveredSection] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const clickLockTimeoutRef = useRef(null);
  const isClickScrollingRef = useRef(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Work' },
    { id: 'specs', label: 'Specs' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrollingRef.current) {
        return;
      }

      const scrollPosition = window.scrollY + 180;
      let currentId = navItems[0].id;
      let maxTop = -Infinity;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPosition && top > maxTop) {
            maxTop = top;
            currentId = item.id;
          }
        }
      }

      setActiveSection(currentId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (clickLockTimeoutRef.current) {
        clearTimeout(clickLockTimeoutRef.current);
      }
    };
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    setActiveSection(id);
    isClickScrollingRef.current = true;
    if (clickLockTimeoutRef.current) {
      clearTimeout(clickLockTimeoutRef.current);
    }
    clickLockTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 850);

    const element = document.getElementById(id);
    if (element) {
      const offset = 72;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-[9000] glass-blur border-b border-butter/15"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.95, duration: 0.5, ease: 'easeOut' }}
    >
      <div className="w-full px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-6">
        {/* Left: Brand Logo Mark + Nav Links */}
        <div className="flex items-center gap-8 lg:gap-10">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group"
          >

            <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-cream">
              {siteData.name}
            </span>
          </button>

          <nav
            className="hidden md:flex items-center gap-6"
            onMouseLeave={() => setHoveredSection(null)}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const isHovered = hoveredSection === item.id;
              const showIndicator = hoveredSection ? isHovered : isActive;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  onMouseEnter={() => setHoveredSection(item.id)}
                  className={`relative py-1 text-xs sm:text-sm tracking-wide transition-colors duration-300 ease-out ${isActive
                    ? 'text-butter font-semibold'
                    : isHovered
                      ? 'text-butter font-medium'
                      : 'text-cream font-medium hover:text-butter'
                    }`}
                >
                  {item.label}
                  {showIndicator && (
                    <motion.span
                      layoutId="navbar-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-butter"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Circular Arrow + Pill CTA */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="px-5 py-2.5 rounded-full bg-butter text-charcoal text-xs font-semibold tracking-wide hover:bg-butter-pale transition-colors"
          >
            View My Work
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden ml-1 px-3 py-2 rounded-full border border-butter/30 text-[10px] font-bold uppercase tracking-widest text-butter"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-charcoal-dark border-t border-butter/15 px-6 py-4 flex flex-col gap-2"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-left py-2 text-xs font-bold uppercase tracking-[0.16em] ${activeSection === item.id ? 'text-butter' : 'text-cream/80'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
