import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../data';

const Values = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('.value-card');
    
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-orange-primary text-sm md:text-base font-medium tracking-wider uppercase mb-4">
            Core Values
          </p>
          <h2 className="text-4xl md:text-5xl font-tight font-black">
            What I <span className="text-gradient">Stand For</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.values.map((value, index) => (
            <div
              key={index}
              className="value-card group"
            >
              <div
                className={`h-full p-8 rounded-card-lg border-2 transition-all duration-500 cursor-pointer ${
                  index % 2 === 0
                    ? 'bg-cream border-orange-primary/30 hover:border-orange-primary hover:shadow-2xl hover:-translate-y-2'
                    : 'bg-gradient-to-br from-orange-primary to-orange-light border-orange-light hover:shadow-2xl hover:shadow-orange-primary/50 hover:-translate-y-2'
                }`}
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className={`text-4xl mb-4 transition-transform duration-500 group-hover:rotate-45 ${
                      index % 2 === 0 ? 'text-orange-primary' : 'text-cream'
                    }`}
                  >
                    {value.icon}
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-2xl font-tight font-bold mb-3 ${
                      index % 2 === 0 ? 'text-dark' : 'text-cream'
                    }`}
                  >
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-sm leading-relaxed ${
                      index % 2 === 0 ? 'text-dark/70' : 'text-cream/90'
                    }`}
                  >
                    {value.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
