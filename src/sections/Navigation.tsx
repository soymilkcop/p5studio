import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Works', href: '#works' },
    { label: 'Prices', href: '#prices' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          isScrolled ? 'bg-[#0B0B0D]/90 backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-[4vw] py-[2.2vh]">
          <a
            href="#"
            className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#F2F2F0]"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            P5
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-slide text-sm font-medium text-[#F2F2F0]/80 hover:text-[#F2F2F0] transition-colors"
                data-text={link.label}
              >
                <span>{link.label}</span>
              </button>
            ))}
            <button
              onClick={() => scrollToSection('#contact')}
              className="px-4 py-2 text-sm font-medium border border-[#F2F2F0]/35 rounded-[10px] hover:border-[#F2F2F0]/85 hover:bg-[#F2F2F0]/6 transition-all"
            >
              Contact
            </button>
          </div>

          <button
            className="md:hidden text-[#F2F2F0]"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[1001] bg-[#F2F2F0]">
          <div className="flex flex-col h-full p-6">
            <div className="flex justify-between items-center mb-12">
              <span className="font-['Space_Grotesk'] text-xl font-bold text-[#0B0B0D]">
                P5
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#0B0B0D]"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left font-['Space_Grotesk'] text-3xl font-medium text-[#0B0B0D] hover:text-[#0B0B0D]/70 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
