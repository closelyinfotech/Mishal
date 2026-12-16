import { motion } from 'framer-motion';
import { siteData } from '../data';

const Values = () => {
  return (
    <section className="relative py-20 px-5 sm:px-8 lg:px-10 bg-charcoal border-b border-butter/10">
      <div className="w-full">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-butter mb-2">
              Core Principles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-normal text-cream">
              What I <span className="text-butter">Stand For</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted max-w-xs leading-relaxed">
            Built on discipline, respect, and continuous self-improvement.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {siteData.values.map((value, index) => (
            <motion.div
              key={index}
              className={`p-7 border transition-colors duration-300 flex flex-col justify-between gap-8 ${
                index === 1
                  ? 'bg-butter border-butter text-charcoal'
                  : 'bg-charcoal-surface border-butter/15 text-cream hover:border-butter/50'
              }`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`font-display text-4xl font-bold leading-none ${
                    index === 1 ? 'outline-num-dark' : 'outline-num-light'
                  }`}
                >
                  0{index + 1}
                </span>
                <span className={index === 1 ? 'text-charcoal text-lg' : 'text-butter text-lg'}>
                  {value.icon}
                </span>
              </div>

              <div>
                <h3
                  className={`font-display text-lg font-bold tracking-normal mb-2 ${
                    index === 1 ? 'text-charcoal' : 'text-butter'
                  }`}
                >
                  {value.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    index === 1 ? 'text-charcoal font-normal' : 'text-cream/90'
                  }`}
                >
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
