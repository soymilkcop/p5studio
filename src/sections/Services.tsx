import { useState, useEffect, useRef } from 'react';
import { Plus, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  title: string;
  description: string;
  includes: string[];
}

const services: ServiceItem[] = [
  {
    title: 'Set-up',
    description:
      'Complete adjustment, neck relief, intonation, pickup height.',
    includes: [
      'Fretboard cleaning',
      'Fret polishing',
      'Hardware tightening',
      'New strings (or bring your own)',
    ],
  },
  {
    title: 'Refret',
    description: 'Precision fret replacement to restore playability.',
    includes: [
      'Old fret removal',
      'Fretboard leveling',
      'New fret installation',
      'Edge dressing',
    ],
  },
  {
    title: 'Electronics',
    description: 'Troubleshooting, soldering, and upgrades.',
    includes: [
      'Jack repair',
      'Potentiometer replacement',
      'Pickup installation',
      'Shielding',
    ],
  },
  {
    title: 'Neck Reset',
    description: 'Acoustic guitar structural repair.',
    includes: [
      'Neck removal',
      'Angle correction',
      'Re-gluing',
      'Curing',
    ],
  },
  {
    title: 'Body Repair',
    description: 'Finish touch-ups, crack repair, reinforcement.',
    includes: [
      'Finish touch-ups',
      'Brace regluing',
      'Crack injection',
      'Polishing',
    ],
  },
  {
    title: 'Custom Mods',
    description: 'Personalized modifications and upgrades.',
    includes: [
      'Pickup swaps',
      'Circuit modifications',
      'Hardware upgrades',
      'Aesthetic customization',
    ],
  },
];

const Services = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      const items = accordionRef.current?.children;
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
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

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-[8vh] px-[clamp(18px,4vw,64px)] bg-[#0B0B0D]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[34vw_1fr] gap-[4vw]">
          <div>
            <h2
              ref={titleRef}
              className="font-['Space_Grotesk'] text-[clamp(36px,5vw,64px)] font-bold text-[#F2F2F0] sticky top-[15vh]"
            >
              Services
            </h2>
          </div>

          <div ref={accordionRef} className="space-y-0">
            {services.map((service, index) => (
              <div
                key={index}
                className="border-t border-[#F2F2F0]/35 last:border-b"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-5 flex items-center justify-between text-left group hover:bg-[#F2F2F0]/6 transition-colors px-2 -mx-2 rounded-[10px]"
                >
                  <span className="font-['Space_Grotesk'] text-[clamp(18px,2vw,24px)] font-medium text-[#F2F2F0]">
                    {service.title}
                  </span>
                  <span
                    className={`transform transition-transform duration-300 ${
                      openIndex === index ? 'rotate-45' : 'rotate-0'
                    }`}
                  >
                    {openIndex === index ? (
                      <X size={24} className="text-[#F2F2F0]" />
                    ) : (
                      <Plus size={24} className="text-[#F2F2F0]" />
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    openIndex === index ? 'max-h-[400px] pb-6' : 'max-h-0'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-2">
                    <p className="text-[#F2F2F0]/70 leading-relaxed">
                      {service.description}
                    </p>
                    <div>
                      <p className="text-xs text-[#F2F2F0]/50 uppercase tracking-wider mb-3">
                        Includes
                      </p>
                      <ul className="space-y-2">
                        {service.includes.map((item, i) => (
                          <li
                            key={i}
                            className="text-sm text-[#F2F2F0]/80 flex items-start gap-2"
                          >
                            <span className="text-[#F2F2F0]/40 mt-1">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
