import { motion } from 'framer-motion';
import { siteData } from '../data';

const ModelDetails = () => {
  const detailItems = [
    { label: 'Height', value: siteData.details.height },
    { label: 'Bust', value: siteData.details.bust },
    { label: 'Waist', value: siteData.details.waist },
    { label: 'Hips', value: siteData.details.hips },
    { label: 'Hair', value: siteData.details.hair },
    { label: 'Eyes', value: siteData.details.eyes },
    { label: 'Skin Tone', value: siteData.details.skinTone },
    { label: 'Shoe Size', value: siteData.details.shoeSize },
    { label: 'Location', value: siteData.details.location },
    { label: 'Languages', value: siteData.details.languages.join(', ') },
  ];

  return (
    <section id="specs" className="relative py-20 px-5 sm:px-8 lg:px-10 bg-butter text-charcoal border-y border-charcoal/15">
      <div className="w-full grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Header */}
        <motion.div
          className="lg:col-span-4 space-y-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal/80">
            Comp Card
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-normal text-charcoal leading-tight">
            Model Specs
          </h2>
          <p className="text-sm text-charcoal/85 font-medium leading-relaxed">
            Measurements &amp; profile details for fashion, editorial, and commercial casting.
          </p>
        </motion.div>

        {/* Right Specs Box */}
        <motion.div
          className="lg:col-span-8 bg-butter-pale border border-charcoal/20 p-6 sm:p-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-5">
            {detailItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-baseline pb-3.5 border-b border-charcoal/15"
              >
                <span className="text-xs sm:text-sm font-semibold text-charcoal/75">
                  {item.label}
                </span>
                <span className="text-sm sm:text-base font-bold text-charcoal text-right ml-4">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ModelDetails;
