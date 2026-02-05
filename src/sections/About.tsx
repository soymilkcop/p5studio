import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRefs = useRef<HTMLParagraphElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleWords = titleRef.current?.querySelectorAll('.word');
      if (titleWords) {
        gsap.fromTo(
          titleWords,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      textRefs.current.forEach((text, index) => {
        gsap.fromTo(
          text,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.3 + index * 0.15,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1.03,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleText = 'We are an all-women guitar and sound studio.';
  const words = titleText.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative py-[8vh] px-[clamp(18px,4vw,64px)] bg-[#0B0B0D]"
      style={{
        background: 'linear-gradient(180deg, rgba(242,242,240,0.03), transparent 40%)',
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-[4vw] items-center">
          <div>
            <h2
              ref={titleRef}
              className="font-['Space_Grotesk'] text-[clamp(28px,4vw,48px)] font-bold leading-[1.15] text-[#F2F2F0] mb-8"
            >
              {words.map((word, index) => (
                <span key={index} className="word inline-block mr-[0.3em]">
                  {word}
                </span>
              ))}
            </h2>
            <p
              ref={(el) => {
                if (el) textRefs.current[0] = el;
              }}
              className="text-[clamp(15px,1.4vw,19px)] text-[#F2F2F0]/80 leading-[1.7] mb-4"
            >
              We warmly welcome LGBTQ+ musicians, guitarists, and bassists.
            </p>
            <p
              ref={(el) => {
                if (el) textRefs.current[1] = el;
              }}
              className="text-[clamp(15px,1.4vw,19px)] text-[#F2F2F0]/80 leading-[1.7]"
            >
              With 10 years of performing experience and 3 years of repair
              experience, we offer some of the best value and service in London.
            </p>
          </div>

          <div className="relative">
            <div
              ref={imageRef}
              className="relative rounded-[10px] overflow-hidden border border-[#F2F2F0]/35"
            >
              <img
                src="/about-amp.jpg"
                alt="Vintage amplifier on workbench"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="mt-4 text-xs text-[#F2F2F0]/50 uppercase tracking-wider">
              London • Open for bookings
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
