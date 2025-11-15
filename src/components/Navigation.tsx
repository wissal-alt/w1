import { useState, useEffect } from 'react';

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="font-serif text-2xl text-stone-800 tracking-wide hover:text-stone-600 transition-colors"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            PGD Wooden House
          </button>

          <div className="flex gap-8">
            {[
              { label: 'Home', id: 'hero' },
              { label: 'Collections', id: 'collections' },
              { label: 'Products', id: 'products' },
              { label: 'About', id: 'about' },
              { label: 'FAQ', id: 'faq' },
              { label: 'Consultation', id: 'consultation' },
              { label: 'Rare Finds', id: 'rare-finds' },
              { label: 'Contact', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-stone-700 hover:text-stone-900 transition-colors"
                style={{ fontFamily: "'Radley', serif" }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
