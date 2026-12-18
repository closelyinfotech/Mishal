import { siteData } from '../data';
import { InstagramIcon, WhatsAppIcon, EmailIcon } from './SocialIcons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const instagramHandle = siteData.contact.instagram
    .replace(/^https?:\/\/(www\.)?instagram\.com\//, '@')
    .replace(/\/$/, '');

  const rawDigits = siteData.contact.whatsapp.replace(/\D/g, '');
  const whatsappDisplay =
    rawDigits.length === 12 && rawDigits.startsWith('91')
      ? `+91 ${rawDigits.slice(2, 7)} ${rawDigits.slice(7)}`
      : `+${rawDigits}`;

  return (
    <footer className="relative py-12 px-5 sm:px-8 lg:px-10 bg-butter text-charcoal border-t border-charcoal/15">
      <div className="w-full space-y-8">
        {/* Top Brand + Back to Top */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-charcoal">
              {siteData.name}
            </span>
            <p className="text-charcoal text-xs sm:text-sm font-medium mt-1">
              {siteData.tagline} • {siteData.details.location}
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-charcoal text-butter flex items-center justify-center font-bold hover:bg-charcoal-surface transition-colors shrink-0"
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>

        {/* Instagram, WhatsApp & Email Details */}
        <div className="grid sm:grid-cols-3 gap-4">
          {/* Instagram */}
          <a
            href={siteData.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 bg-butter-pale border border-charcoal/20 hover:border-charcoal transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-charcoal text-butter flex items-center justify-center shrink-0">
                <InstagramIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/80">
                  Instagram
                </p>
                <p className="text-sm font-bold text-charcoal truncate">
                  {instagramHandle}
                </p>
              </div>
            </div>
            <span className="text-charcoal/70 group-hover:text-charcoal group-hover:translate-x-0.5 transition-all ml-2">
              ↗
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href={siteData.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 bg-butter-pale border border-charcoal/20 hover:border-charcoal transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-charcoal text-butter flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/80">
                  WhatsApp
                </p>
                <p className="text-sm font-bold text-charcoal truncate">
                  {whatsappDisplay}
                </p>
              </div>
            </div>
            <span className="text-charcoal/70 group-hover:text-charcoal group-hover:translate-x-0.5 transition-all ml-2">
              ↗
            </span>
          </a>

          {/* Email */}
          <a
            href={`mailto:${siteData.contact.email}`}
            className="group flex items-center justify-between p-4 bg-butter-pale border border-charcoal/20 hover:border-charcoal transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-charcoal text-butter flex items-center justify-center shrink-0">
                <EmailIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/80">
                  Email
                </p>
                <p className="text-sm font-bold text-charcoal truncate">
                  {siteData.contact.email}
                </p>
              </div>
            </div>
            <span className="text-charcoal/70 group-hover:text-charcoal group-hover:translate-x-0.5 transition-all ml-2">
              ↗
            </span>
          </a>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-charcoal/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-charcoal/80 text-xs font-medium">
            © {new Date().getFullYear()} {siteData.name}. All rights reserved.
          </p>
          <p className="text-charcoal/80 text-xs font-medium">
            Designed &amp; Developed by{' '}
            <a
              href="https://github.com/closelyinfotech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:underline font-bold"
            >
              Closely Infotech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
