import { motion } from 'framer-motion';
import { siteData } from '../data';

const About = () => {
  const paragraphs = siteData.about.text.split('\n\n');

  const scrollToSpecs = () => {
    const el = document.getElementById('specs');
    if (el) {
      window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 px-5 sm:px-8 lg:px-10 bg-butter text-charcoal"
    >
      <div className="w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About Me + New WebP Portrait filling the empty space */}
          <motion.div
            className="lg:col-span-4 space-y-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-normal text-charcoal leading-tight">
              About Me
            </h2>

            <div className="bg-charcoal p-2 max-w-sm">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="/images/Mishal-candid.webp"
                  alt="Mishal S - Candid Portrait"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right 8 Columns: Staggered 01 Who I Am, 02 My Vision, Portrait + 03 My Approach */}
          <div className="lg:col-span-8 space-y-12 md:space-y-14">
            {/* Row 1: 01 Who I Am on the right */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="md:col-start-2 space-y-2"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                <span className="inline-block text-xs font-bold tracking-widest text-charcoal">
                  01
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-normal text-charcoal">
                  Who I Am
                </h3>
                <p className="text-sm sm:text-base font-normal text-charcoal leading-relaxed">
                  {paragraphs[0]}
                </p>
              </motion.div>
            </div>

            {/* Row 2: 02 My Vision on the left */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                <span className="inline-block text-xs font-bold tracking-widest text-charcoal">
                  02
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-normal text-charcoal">
                  My Vision
                </h3>
                <p className="text-sm sm:text-base font-normal text-charcoal leading-relaxed">
                  {paragraphs[1]}
                </p>
              </motion.div>
            </div>

            {/* Row 3: Portrait left + 03 My Approach & CTA right */}
            <div className="grid md:grid-cols-2 gap-8 items-end">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.14 }}
              >
                <div className="bg-charcoal p-2 max-w-sm">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src="/images/About.jpeg"
                      alt="Mishal S - About Me"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.18 }}
              >
                <div className="space-y-2">
                  <span className="inline-block text-xs font-bold tracking-widest text-charcoal">
                    03
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-normal text-charcoal">
                    My Approach
                  </h3>
                  <p className="text-sm sm:text-base font-normal text-charcoal leading-relaxed">
                    {paragraphs[2]}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    onClick={scrollToSpecs}
                    className="w-9 h-9 rounded-full border border-charcoal/50 flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-butter transition-colors text-xs"
                    aria-label="Go to specifications"
                  >
                    →
                  </button>
                  <button
                    onClick={scrollToSpecs}
                    className="px-6 py-2.5 rounded-full bg-charcoal text-butter text-xs font-semibold tracking-wide hover:bg-charcoal-surface transition-colors"
                  >
                    Get To Know Me
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
