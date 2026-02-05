import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WorkItem {
  title: string;
  tags: string[];
  image: string;
}

const works: WorkItem[] = [
  {
    title: 'Sunburst Strat',
    tags: ['Set-up', 'Electronics'],
    image: '/work-1.jpg',
  },
  {
    title: 'Vintage Bassman',
    tags: ['Electronics', 'Modification'],
    image: '/work-2.jpg',
  },
  {
    title: 'SG Refret',
    tags: ['Refret', 'Set-up'],
    image: '/work-3.jpg',
  },
  {
    title: 'Acoustic Neck Reset',
    tags: ['Structural', 'Neck Reset'],
    image: '/work-4.jpg',
  },
];

const Works = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      const items = gridRef.current?.children;
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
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
      id="works"
      ref={sectionRef}
      className="relative py-[8vh] px-[clamp(18px,4vw,64px)] bg-[#0B0B0D]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex">
          <div
            ref={labelRef}
            className="hidden lg:block w-[8vw] flex-shrink-0 relative"
          >
            <div
              className="font-['Space_Grotesk'] text-xs uppercase tracking-[0.2em] text-[#F2F2F0]/50 whitespace-nowrap absolute origin-top-left"
              style={{
                transform: 'rotate(-90deg) translateX(-100%)',
                left: '0',
                top: '20px',
              }}
            >
              Selected Works
            </div>
          </div>

          <div className="flex-1">
            <h2 className="lg:hidden font-['Space_Grotesk'] text-xs uppercase tracking-[0.2em] text-[#F2F2F0]/50 mb-8">
              Selected Works
            </h2>

            <div
              ref={gridRef}
              className="grid grid-cols-1 md:grid-cols-2 gap-[2.2vw]"
            >
              {works.map((work, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                  onClick={() => setLightboxImage(work.image)}
                >
                  <div className="relative overflow-hidden rounded-[10px] border border-[#F2F2F0]/35 aspect-[16/10]">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-['Space_Grotesk'] text-lg font-medium text-[#F2F2F0] text-slide"
                        data-text={work.title}>
                      <span>{work.title}</span>
                    </h3>
                    <div className="flex gap-2">
                      {work.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs text-[#F2F2F0]/50"
                        >
                          {tag}
                          {i < work.tags.length - 1 && ' /'}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-[2000] bg-[#0B0B0D]/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-[#F2F2F0] hover:text-[#F2F2F0]/70 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightboxImage}
            alt="Work preview"
            className="max-w-full max-h-[90vh] object-contain rounded-[10px]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Works;
