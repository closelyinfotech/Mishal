import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../data';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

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
      const sections = navItems.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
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
            <svg
              className="w-5 h-5 text-butter transition-transform duration-300 group-hover:rotate-90"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
            <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-cream">
              {siteData.name}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative text-xs sm:text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-butter font-semibold' : 'text-cream hover:text-butter'
                  }`}
                >
                  {item.label}
                  {isActive && <span className="block h-[2px] bg-butter mt-0.5" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Circular Arrow + Pill CTA */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-butter/40 text-butter hover:bg-butter hover:text-charcoal transition-colors text-xs"
            aria-label="Jump to portfolio"
          >
            →
          </button>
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
                className={`text-left py-2 text-xs font-bold uppercase tracking-[0.16em] ${
                  activeSection === item.id ? 'text-butter' : 'text-cream/80'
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
