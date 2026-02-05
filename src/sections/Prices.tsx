import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PriceCard {
  title: string;
  price: string;
  description: string;
}

const prices: PriceCard[] = [
  {
    title: 'Set-up',
    price: '£48',
    description:
      'Acoustic, electric guitars and basses without locking tremolo unit. Excluding strings.',
  },
  {
    title: 'Set-up (Floyd)',
    price: '£55',
    description:
      'Electric guitars with locking tremolo systems. Excluding strings.',
  },
  {
    title: 'Fret Dress',
    price: '+£20',
    description:
      'Add-on to set-up when frets are worn and need stoning and recrowning.',
  },
  {
    title: 'Refret',
    price: '£150',
    description: 'Plain unbound fingerboard.',
  },
  {
    title: 'Refret (Lacquered)',
    price: '£250',
    description: 'Lacquered maple fingerboard, includes re-lacquering.',
  },
  {
    title: 'Electronics',
    price: '£35–85',
    description: 'Priced by complexity. Please inquire first.',
  },
];

const Prices = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="prices"
      ref={sectionRef}
      className="relative py-[8vh] px-[clamp(18px,4vw,64px)] bg-[#0B0B0D]"
      style={{
        background:
          'linear-gradient(90deg, transparent 0%, rgba(242,242,240,0.03) 50%, transparent 100%)',
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <h2
          ref={titleRef}
          className="font-['Space_Grotesk'] text-xs uppercase tracking-[0.2em] text-[#F2F2F0]/50 text-center mb-12"
        >
          Prices
        </h2>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2.2vw]"
        >
          {prices.map((item, index) => (
            <div
              key={index}
              className="group p-[3.2vh_2.2vw] border border-[#F2F2F0]/35 rounded-[10px] hover:border-[#F2F2F0]/85 hover:bg-[#F2F2F0]/6 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-['Space_Grotesk'] text-sm uppercase tracking-wider text-[#F2F2F0]/70">
                  {item.title}
                </h3>
                <span className="font-['Space_Grotesk'] text-[clamp(24px,2.5vw,36px)] font-bold text-[#F2F2F0]">
                  {item.price}
                </span>
              </div>
              <p className="text-sm text-[#F2F2F0]/60 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prices;
