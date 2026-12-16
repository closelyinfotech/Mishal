import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Editorial Shoot',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    console.log('Form submitted:', formData);

    setTimeout(() => {
      alert('Thank you for reaching out! I will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'Editorial Shoot',
        message: '',
      });
      setIsSubmitting(false);
    }, 1200);
  };

  const inputClasses =
    'w-full py-2.5 bg-transparent border-b border-cream/25 text-cream placeholder-muted/50 focus:border-butter focus:outline-none transition-colors duration-200 text-sm';

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 px-5 sm:px-8 lg:px-10 bg-charcoal border-t border-butter/10"
    >
      <div className="w-full grid lg:grid-cols-12 gap-12 items-stretch">
        {/* Left: LET'S CREATE SOMETHING + Contact Stamp Badge */}
        <motion.div
          className="lg:col-span-5 flex flex-col justify-between gap-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-normal leading-[1.04] text-butter">
              Let&apos;s Create
              <br />
              Something
            </h2>
            <p className="text-sm sm:text-base text-cream/90 leading-relaxed max-w-sm">
              Have a campaign in mind, an editorial concept to explore, or want to book a shoot? Reach out directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href={`mailto:${siteData.contact.email}`}
              className="w-11 h-11 rounded-full bg-butter text-charcoal flex items-center justify-center hover:bg-butter-pale transition-colors"
              aria-label="Email Mishal"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </a>

            <div className="text-xs sm:text-sm space-y-0.5">
              <p className="text-cream font-semibold">+91 70104 74651</p>
              <p className="text-muted">{siteData.contact.email}</p>
            </div>

            <div className="w-11 h-11 rounded-full overflow-hidden border border-butter/60 bg-charcoal-surface ml-auto sm:ml-2">
              <img
                src="/images/Mishal.webp"
                alt="Mishal S"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Charcoal Surface Hairline Form Box */}
        <motion.div
          className="lg:col-span-7 bg-charcoal-surface border border-butter/15 p-7 sm:p-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-butter mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                  placeholder="Jane Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-butter mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                  placeholder="jane@studio.com"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-butter mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-butter mb-1.5">
                  Project Type *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className={`${inputClasses} cursor-pointer`}
                >
                  <option value="Editorial Shoot" className="bg-charcoal-surface text-cream">
                    Editorial Shoot
                  </option>
                  <option value="Portrait Session" className="bg-charcoal-surface text-cream">
                    Portrait Session
                  </option>
                  <option value="Lifestyle Shoot" className="bg-charcoal-surface text-cream">
                    Lifestyle Shoot
                  </option>
                  <option value="Brand Collaboration" className="bg-charcoal-surface text-cream">
                    Brand Collaboration
                  </option>
                  <option value="Other" className="bg-charcoal-surface text-cream">
                    Other
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-butter mb-1.5">
                Project Details *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className={`${inputClasses} resize-none`}
                placeholder="Type here..."
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <span className="w-9 h-9 rounded-full border border-butter/40 flex items-center justify-center text-butter text-xs">
                →
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-7 py-2.5 rounded-full bg-butter text-charcoal text-xs font-semibold tracking-wide hover:bg-butter-pale transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Submit Now'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
