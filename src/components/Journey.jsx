import { motion } from 'framer-motion';
import { siteData } from '../data';

const Journey = () => {
  const milestones = [
    {
      year: '2024',
      title: 'The Beginning',
      description:
        'Started my modelling journey with curiosity, natural poise, and a commitment to discipline and continuous growth.',
      highlight: false,
    },
    {
      year: '2025',
      title: 'Finding My Style',
      description:
        'Collaborated across 25+ editorial, portrait, and lifestyle shoots while refining signature angles and expression.',
      highlight: true,
    },
    {
      year: '2026',
      title: siteData.journeyQuote,
      description:
        'Available for fashion campaigns, lookbooks, and brand collaborations across India and beyond.',
      highlight: false,
    },
  ];

  return (
    <section
      id="journey"
      className="relative py-20 md:py-24 px-5 sm:px-8 lg:px-10 bg-charcoal"
    >
      <div className="w-full space-y-10">
        {/* Header + Featured Quote Banner */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-butter/15"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-butter">
              My Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-normal text-cream leading-tight">
              Built Through <span className="text-butter">Experience</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-butter text-charcoal px-6 py-3.5 rounded-full self-start lg:self-auto">
            <span className="w-2 h-2 rounded-full bg-charcoal" />
            <p className="font-display text-sm sm:text-base font-bold tracking-tight">
              &ldquo;{siteData.journeyQuote}&rdquo;
            </p>
            <span className="text-xs text-charcoal font-semibold">— {siteData.name}</span>
          </div>
        </motion.div>

        {/* Balanced 3-Column Milestone Grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {milestones.map((item, index) => (
            <motion.div
              key={item.year}
              className={`p-7 sm:p-8 border flex flex-col justify-between gap-8 transition-colors duration-300 ${
                item.highlight
                  ? 'bg-butter border-butter text-charcoal'
                  : 'bg-charcoal-surface border-butter/15 text-cream hover:border-butter/50'
              }`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`font-display text-5xl font-bold leading-none ${
                    item.highlight ? 'outline-num-dark' : 'outline-num-light'
                  }`}
                >
                  {item.year}
                </span>
                <span
                  className={`text-xs font-bold tracking-widest ${
                    item.highlight ? 'text-charcoal' : 'text-butter'
                  }`}
                >
                  0{index + 1}
                </span>
              </div>

              <div className="space-y-2">
                <h3
                  className={`font-display text-lg font-bold tracking-normal ${
                    item.highlight ? 'text-charcoal' : 'text-butter'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    item.highlight ? 'text-charcoal font-normal' : 'text-cream/90'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
