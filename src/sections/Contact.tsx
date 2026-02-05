import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    instrument: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 40 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        instrument: '',
        service: '',
        message: '',
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-[8vh] px-[clamp(18px,4vw,64px)] bg-[#0B0B0D]"
    >
      <div className="max-w-[980px] mx-auto">
        <div
          ref={formRef}
          className="border border-[#F2F2F0]/35 rounded-[10px] p-[6vh_6vw]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-['Space_Grotesk'] text-[clamp(28px,3.5vw,42px)] font-bold text-[#F2F2F0] mb-4">
                Book a Repair
              </h2>
              <p className="text-[#F2F2F0]/70 leading-relaxed mb-8">
                Tell us about your instrument. We will reply with available
                time slots and anything we need to confirm beforehand.
              </p>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[#F2F2F0]/50 uppercase tracking-wider mb-1">
                    WhatsApp / SMS
                  </p>
                  <p className="text-[#F2F2F0]">+44 07340 766928</p>
                </div>
                <div>
                  <p className="text-xs text-[#F2F2F0]/50 uppercase tracking-wider mb-1">
                    Instagram
                  </p>
                  <p className="text-[#F2F2F0]">@Ankiiid_</p>
                </div>
                <div>
                  <p className="text-xs text-[#F2F2F0]/50 uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <p className="text-[#F2F2F0]">soymilkcop@outlook.com</p>
                </div>
                <div>
                  <p className="text-xs text-[#F2F2F0]/50 uppercase tracking-wider mb-1">
                    WeChat
                  </p>
                  <p className="text-[#F2F2F0]">842076864</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full input-underline py-3 text-[#F2F2F0] placeholder:text-[#F2F2F0]/40"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full input-underline py-3 text-[#F2F2F0] placeholder:text-[#F2F2F0]/40"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="instrument"
                  placeholder="Instrument type"
                  value={formData.instrument}
                  onChange={handleChange}
                  className="w-full input-underline py-3 text-[#F2F2F0] placeholder:text-[#F2F2F0]/40"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="service"
                  placeholder="Service needed"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full input-underline py-3 text-[#F2F2F0] placeholder:text-[#F2F2F0]/40"
                  required
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full input-underline py-3 text-[#F2F2F0] placeholder:text-[#F2F2F0]/40 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 border border-[#F2F2F0]/35 rounded-[10px] text-[#F2F2F0] font-medium hover:bg-[#F2F2F0] hover:text-[#0B0B0D] transition-all duration-300"
              >
                {isSubmitted ? 'Message Sent!' : 'Send Booking Request'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F2F2F0]/50">
          <div className="flex gap-6">
            <a
              href="https://instagram.com/Ankiiid_"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F2F2F0] transition-colors"
            >
              Instagram
            </a>
            <a
              href="mailto:soymilkcop@outlook.com"
              className="hover:text-[#F2F2F0] transition-colors"
            >
              Email
            </a>
          </div>
          <p>© P5 Sound Studio. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
