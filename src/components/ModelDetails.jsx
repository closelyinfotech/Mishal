import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../data';

const ModelDetails = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      section.querySelector('.details-card'),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      }
    );
  }, []);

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
    <section ref={sectionRef} className="relative py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-orange-primary text-sm md:text-base font-medium tracking-wider uppercase mb-4">
            Model Details
          </p>
          <h2 className="text-4xl md:text-5xl font-tight font-black">
            Professional <span className="text-gradient">Specifications</span>
          </h2>
        </motion.div>

        <div className="details-card">
          <div className="bg-cream rounded-card-lg p-8 md:p-12 border-2 border-orange-primary/30 shadow-2xl">
            <div className="grid sm:grid-cols-2 gap-8">
              {detailItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex justify-between items-baseline pb-4 border-b border-dark/10"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <span className="text-dark/60 font-medium text-sm uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-dark font-semibold text-base text-right ml-4">
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Decorative corner */}
            <div className="absolute top-4 right-4 w-20 h-20 border-t-4 border-r-4 border-orange-primary rounded-tr-card opacity-30" />
            <div className="absolute bottom-4 left-4 w-20 h-20 border-b-4 border-l-4 border-orange-primary rounded-bl-card opacity-30" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelDetails;
