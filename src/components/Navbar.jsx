import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false); // Close mobile menu after navigation
  };

  return (
    <>
      <nav
        className={`
          fixed w-full z-50 transition-all duration-300
          ${scrolled ? "bg-white shadow-lg" : "bg-transparent"}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">
          
          {/* Logo */}
          <h1 className={`
            text-xl sm:text-2xl lg:text-3xl font-bold tracking-widest transition-all duration-300 
            ${scrolled ? "text-black" : "text-[var(--gold)]"}
          `}>
            ROCK REVIVAL
          </h1>

          {/* Desktop Menu */}
          <ul className={`
            hidden lg:flex gap-6 xl:gap-8 transition-colors duration-300 
            text-sm lg:text-base font-medium
            ${scrolled ? "text-black" : "text-white"}
          `}>
            {[
              { name: "Home", id: "hero" },
              { name: "Collections", id: "featured-collection" },
              { name: "About", id: "video-section" }
            ].map((item, index) => (
              <li
                key={item.name}
                className="relative group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => scrollToSection(item.id)}
              >
                <span className="hover:text-[var(--gold)] transition-all duration-300 transform hover:scale-105 inline-block">
                  {item.name}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--gold)] transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Mobile Icon */}
          <button
            className={`
              lg:hidden p-2 rounded-lg transition-all duration-300 
              ${scrolled ? "text-black hover:bg-gray-100" : "text-white hover:bg-white/10"}
            `}
            onClick={() => setOpen(!open)}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`block h-0.5 w-full transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''} ${scrolled ? 'bg-black' : 'bg-white'}`}></span>
              <span className={`block h-0.5 w-full transition-all duration-300 ${open ? 'opacity-0' : ''} ${scrolled ? 'bg-black' : 'bg-white'}`}></span>
              <span className={`block h-0.5 w-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''} ${scrolled ? 'bg-black' : 'bg-white'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`
          lg:hidden absolute top-full left-0 w-full
          transition-all duration-300 transform origin-top
          ${open ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}
        `}>
          <div className={`
            px-4 sm:px-6 py-6 space-y-2
            ${scrolled ? "bg-white/95 backdrop-blur-md" : "bg-black/95 backdrop-blur-md"}
            border-t ${scrolled ? "border-gray-200" : "border-gray-800"}
          `}>
            {[
              { name: "Home", id: "hero" },
              { name: "Collections", id: "featured-collection" },
              { name: "About", id: "video-section" }
            ].map((item, index) => (
              <div
                key={item.name}
                className="overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p
                  className={`
                    py-3 px-4 rounded-lg cursor-pointer transition-all duration-300
                    ${scrolled 
                      ? "text-gray-800 hover:text-[var(--gold)] hover:bg-[var(--gold)]/10" 
                      : "text-white hover:text-[var(--gold)] hover:bg-white/10"
                    }
                    transform translate-x-0 hover:translate-x-2
                  `}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}