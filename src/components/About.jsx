import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteData } from '../data';

const About = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Fade up animation for text blocks
    gsap.fromTo(
      section.querySelectorAll('.fade-up'),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      }
    );

    // Parallax effect on image
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }, []);

  // Highlight specific words in the about text
  const highlightText = (text, highlights) => {
    let highlightedText = text;
    highlights.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      highlightedText = highlightedText.replace(
        regex,
        `<span class="text-orange-primary font-semibold">${word}</span>`
      );
    });
    return highlightedText;
  };

  const paragraphs = siteData.about.text.split('\n\n');
  const highlightedParagraphs = paragraphs.map((p) =>
    highlightText(p, siteData.about.highlights)
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-card-lg overflow-hidden border-2 border-orange-primary/30 shadow-2xl">
              <div className="overflow-hidden">
                <img
                  ref={imageRef}
                  src="/images/About.jpeg"
                  alt="Mishal - About Me"
                  className="w-full h-auto object-cover hover-grow"
                  loading="lazy"
                />
              </div>
              {/* Orange gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-orange-primary/10 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-primary to-orange-light blur-3xl opacity-30 rounded-full" />
          </motion.div>

          {/* Right: Text Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="fade-up">
              <p className="text-orange-primary text-sm md:text-base font-medium tracking-wider uppercase mb-4">
                About Me
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-tight font-black leading-tight">
                Beauty Meets{' '}
                <span className="text-gradient">Confidence</span>
              </h2>
            </div>

            {highlightedParagraphs.map((paragraph, index) => (
              <div
                key={index}
                className="fade-up text-muted text-base md:text-lg leading-relaxed"
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}

            {/* Quote */}
            <div className="fade-up">
              <div className="relative mt-12 pl-6 border-l-4 border-orange-primary">
                <p className="text-xl md:text-2xl font-serif italic text-cream">
                  "I am ready to learn, grow, and make my own mark in the modelling industry."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
