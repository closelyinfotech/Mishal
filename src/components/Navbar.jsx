import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 200;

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
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-[9000] transition-all duration-300 ${
        isScrolled ? 'top-4' : 'top-6'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 3.2, duration: 0.8, ease: 'easeOut' }}
    >
      <div className="glass-blur border border-orange-primary/20 rounded-full px-6 py-3 flex items-center gap-8">
        {/* Nav Items */}
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative text-sm font-medium transition-colors duration-300 hover:text-orange-primary ${
                activeSection === item.id ? 'text-orange-primary' : 'text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-primary"
                  layoutId="activeSection"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-orange-primary/30" />

        {/* Book Me Button */}
        <button
          onClick={() => scrollToSection('contact')}
          className="group relative px-6 py-2 bg-gradient-to-r from-orange-primary to-orange-light rounded-full text-sm font-semibold text-cream overflow-hidden"
        >
          <span className="relative z-10">Book Me</span>
          <motion.div
            className="absolute inset-0 bg-cream"
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
