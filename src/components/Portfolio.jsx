import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../data';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredGallery =
    activeCategory === 'All'
      ? siteData.gallery
      : siteData.gallery.filter((item) => item.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev + 1));
  };

  const activeItem = lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <section
      id="portfolio"
      className="relative py-20 md:py-24 px-5 sm:px-8 lg:px-10 bg-charcoal-dark/50 border-y border-butter/10"
    >
      <div className="w-full">
        {/* Header & Category Filters */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-butter mb-2">
              Lookbook Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-normal text-cream">
              Selected <span className="text-butter">Work</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {siteData.portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'bg-butter text-charcoal'
                      : 'bg-charcoal-surface border border-butter/30 text-cream hover:border-butter hover:text-butter'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Shadowless Gallery Grid */}
        <div
          className={`grid gap-6 ${
            filteredGallery.length === 1
              ? 'sm:grid-cols-1 max-w-md'
              : filteredGallery.length === 2
                ? 'sm:grid-cols-2 max-w-4xl'
                : filteredGallery.length === 4
                  ? 'sm:grid-cols-2 lg:grid-cols-4'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                key={`${item.category}-${item.src}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                onClick={() => openLightbox(index)}
                className="group bg-charcoal-surface border border-butter/15 p-2.5 cursor-pointer hover:border-butter/60 transition-colors"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-xs font-semibold tracking-wide">
                  <span className="text-butter">
                    0{index + 1} <span className="text-cream/45 mx-1">/</span> {item.category}
                  </span>
                  <span className="text-cream group-hover:text-butter transition-colors">
                    Open ↗
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-charcoal-dark/95 backdrop-blur-md p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-3xl w-full bg-charcoal border border-butter/40 p-3 sm:p-4"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden flex items-center justify-center max-h-[75vh] bg-charcoal-dark">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>

              <div className="pt-3 px-1 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-butter">
                    {activeItem.category}
                  </span>
                  <p className="text-xs sm:text-sm text-cream mt-0.5">{activeItem.alt}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={showPrev}
                    className="w-9 h-9 rounded-full border border-butter/30 text-cream hover:border-butter hover:text-butter transition-colors flex items-center justify-center"
                    aria-label="Previous image"
                  >
                    ←
                  </button>
                  <span className="text-xs text-muted px-1">
                    {lightboxIndex + 1} / {filteredGallery.length}
                  </span>
                  <button
                    onClick={showNext}
                    className="w-9 h-9 rounded-full border border-butter/30 text-cream hover:border-butter hover:text-butter transition-colors flex items-center justify-center"
                    aria-label="Next image"
                  >
                    →
                  </button>
                  <button
                    onClick={closeLightbox}
                    className="ml-2 px-4 py-2 rounded-full bg-butter text-charcoal text-[11px] font-bold uppercase tracking-wider hover:bg-butter-pale transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
