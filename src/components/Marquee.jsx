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

    // Create seamless loop animation
    gsap.to(content, {
      x: reverse ? contentWidth : -contentWidth,
      duration: 30,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % contentWidth),
      },
    });
  }, [reverse]);

  return (
    <div className="relative overflow-hidden py-8 border-y border-orange-primary/20">
      <div ref={marqueeRef} className="whitespace-nowrap">
        <div className="marquee-content inline-block">
          {/* Repeat text multiple times for seamless loop */}
          {[...Array(20)].map((_, i) => (
            <span
              key={i}
              className="inline-block text-4xl md:text-6xl font-tight font-black text-orange-primary/10 mx-8"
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
