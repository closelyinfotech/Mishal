import { motion } from 'framer-motion';
import { siteData } from '../data';

const About = () => {
  const paragraphs = siteData.about.text.split('\n\n');
  const firstSentences = paragraphs[0].split('. ');
  const leadQuote = `${firstSentences[0]}.`;
  const remainingFirst = firstSentences.slice(1).join('. ');

  const bodyParagraphs = [
    remainingFirst,
    paragraphs[1],
    paragraphs[2],
  ].filter(Boolean);

  const scrollToSpecs = () => {
    const el = document.getElementById('specs');
    if (el) {
      window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 px-5 sm:px-8 lg:px-10 bg-charcoal text-cream"
    >
      <div className="w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Framed Portrait (WebP) */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="bg-cream p-3 max-w-md mx-auto lg:mx-0">
              <div className="aspect-[3/4] overflow-hidden bg-charcoal-surface">
                <img
                  src="/images/About.webp"
                  alt="Mishal S - About Me"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Text Format matching reference design (keeps Mishal's content) */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-butter">
              <span>✦</span>
              <span>{siteData.tagline}</span>
            </div>

            {/* Italic Serif Heading + Short Rule */}
            <div className="space-y-4">
              <h2 className="font-editorial italic text-4xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-wide text-cream leading-none">
                About {siteData.name}
              </h2>
              <div className="w-12 h-[2px] bg-butter" />
            </div>

            {/* Lead Quoted Statement */}
            <p className="text-lg sm:text-xl font-medium leading-snug text-cream max-w-2xl">
              &ldquo;{leadQuote}&rdquo;
            </p>

            {/* Body Paragraphs */}
            <div className="space-y-4 max-w-2xl">
              {bodyParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base font-normal leading-relaxed text-muted"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Rectangular Action Button */}
            <div className="pt-2">
              <button
                onClick={scrollToSpecs}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-butter text-charcoal text-xs font-bold uppercase tracking-[0.2em] hover:bg-butter-pale transition-colors"
              >
                <span>Get To Know Me</span>
                <span>↗</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
