import { useState, useEffect } from 'react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        @media (max-width: 768px) {
          .animate-fade-in-up {
            animation-duration: 0.6s;
          }
        }
      `}</style>

      <footer className="bg-black text-white border-t border-gray-800">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            
            {/* Brand Section */}
            <div className={`animate-fade-in-up opacity-0 ${isVisible ? 'opacity-100' : ''}`} style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
              <h3 className="text-[var(--gold)] text-xl sm:text-2xl font-bold tracking-widest mb-4">
                ROCK REVIVAL
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Crafting luxury timepieces since 1892. Every watch tells a story of precision, elegance, and timeless sophistication.
              </p>
              {/* Social Media */}
              <div className="flex gap-3 sm:gap-4">
                {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-[var(--gold)] hover:bg-[var(--gold)] transition-all duration-300 transform hover:scale-110"
                  >
                    <span className="text-xs sm:text-sm uppercase font-medium">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div className={`animate-fade-in-up opacity-0 ${isVisible ? 'opacity-100' : ''}`} style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              <h4 className="text-white font-semibold text-lg mb-4 tracking-wide">
                SHOP
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {['New Arrivals', 'Men\'s Watches', 'Women\'s Watches', 'Limited Editions', 'Accessories', 'Gift Cards'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-[var(--gold)] transition-colors text-sm sm:text-base transform hover:translate-x-1 inline-block">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div className={`animate-fade-in-up opacity-0 ${isVisible ? 'opacity-100' : ''}`} style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              <h4 className="text-white font-semibold text-lg mb-4 tracking-wide">
                CUSTOMER SERVICE
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {['Contact Us', 'Shipping & Returns', 'Warranty', 'Repair Services', 'Size Guide', 'FAQ'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-[var(--gold)] transition-colors text-sm sm:text-base transform hover:translate-x-1 inline-block">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className={`animate-fade-in-up opacity-0 ${isVisible ? 'opacity-100' : ''}`} style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <h4 className="text-white font-semibold text-lg mb-4 tracking-wide">
                NEWSLETTER
              </h4>
              <p className="text-gray-400 text-sm mb-4">
                Subscribe to receive exclusive offers and updates.
              </p>
              <div className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-neutral-900 border border-gray-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors rounded-lg"
                />
                <button className="bg-[var(--gold)] text-black font-semibold py-3 px-6 hover:bg-[var(--gold)]/90 transition-colors rounded-lg transform hover:scale-105">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800"></div>

        {/* Bottom Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center lg:text-left">
              2024 Rock Revival. All rights reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-500 hover:text-[var(--gold)] text-sm transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="text-gray-500 text-xs sm:text-sm mr-2">WE ACCEPT:</span>
              {['VISA', 'MC', 'AMEX', 'PP'].map((card) => (
                <div
                  key={card}
                  className="bg-neutral-900 border border-gray-800 px-2 py-1 sm:px-3 sm:py-1 text-gray-400 text-xs sm:text-sm font-semibold rounded"
                >
                  {card}
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}