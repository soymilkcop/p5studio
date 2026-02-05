import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftTitleRef = useRef<HTMLHeadingElement>(null);
  const leftTextRef = useRef<HTMLParagraphElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const bottomTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        leftTitleRef.current,
        { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 1 }
      )
        .fromTo(
          leftTextRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          rightTextRef.current?.children || [],
          { opacity: 0, y: 50, clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.8, stagger: 0.15 },
          '-=0.5'
        )
        .fromTo(
          bottomTextRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-[#0B0B0D]"
    >
      <div
        className="absolute right-0 top-0 w-[62vw] h-full"
        style={{
          maskImage: 'linear-gradient(to left, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, black 60%, transparent 100%)',
        }}
      >
        <img
          src="/hero-guitar.jpg"
          alt="Guitar headstock"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, #0B0B0D 18%, rgba(11,11,13,0) 55%)',
          }}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-center px-[6vw]">
        <div className="flex flex-col lg:flex-row justify-between items-start pt-[18vh]">
          <div className="w-full lg:w-[34vw] mb-12 lg:mb-0">
            <h1
              ref={leftTitleRef}
              className="font-['Space_Grotesk'] text-[clamp(32px,5vw,56px)] font-bold leading-[1.1] text-[#F2F2F0] mb-6"
            >
              Guitar Maintenance
              <br />
              & Repair
            </h1>
            <p
              ref={leftTextRef}
              className="text-[clamp(14px,1.4vw,18px)] text-[#F2F2F0]/70 leading-relaxed max-w-md"
            >
              London. Professional repairs, setups, and modifications.
              <br />
              For guitarists, by guitarists.
            </p>
          </div>

          <div
            ref={rightTextRef}
            className="w-full lg:w-[44vw] text-right"
          >
            <div className="font-['Space_Grotesk'] text-[clamp(48px,10vw,140px)] font-bold leading-[0.9] tracking-[-0.04em] text-[#F2F2F0]">
              <div>P5</div>
              <div>SOUND</div>
              <div>STUDIO</div>
            </div>
          </div>
        </div>

        <div
          ref={bottomTextRef}
          className="absolute bottom-[8vh] left-[6vw] right-[6vw]"
        >
          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 text-sm text-[#F2F2F0]/60 hover:text-[#F2F2F0] transition-colors animate-float group"
          >
            <span>Book a repair</span>
            <ArrowRight
              size={16}
              className="transform group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
