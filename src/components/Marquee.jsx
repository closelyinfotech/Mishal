import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Marquee = ({ reverse = false }) => {
  const marqueeRef = useRef(null);
  const text = 'MODEL • FASHION • EDITORIAL • CONFIDENCE • ';

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const content = marquee.querySelector('.marquee-content');
    const contentWidth = content.offsetWidth;

    gsap.to(content, {
      x: reverse ? contentWidth : -contentWidth,
      duration: 32,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % contentWidth),
      },
    });
  }, [reverse]);

  return (
    <div className="relative overflow-hidden py-4 bg-charcoal-dark border-y border-butter/15">
      <div ref={marqueeRef} className="whitespace-nowrap">
        <div className="marquee-content inline-block">
          {[...Array(14)].map((_, i) => (
            <span
              key={i}
              className={`inline-block font-display text-lg md:text-2xl font-extrabold uppercase tracking-[0.2em] mx-6 ${
                i % 2 === 0 ? 'text-butter/75' : 'text-cream/60'
              }`}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
