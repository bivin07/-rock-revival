import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';
import story3 from '../assets/story3.jpeg';

const RockRevivalHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen">

      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-wider">
            <span className="text-yellow-500">ROCK</span>
            <span className="text-white"> REVIVAL</span>
          </div>


          <div className="hidden md:flex items-center space-x-8 text-sm tracking-wide">
            <a href="#" className="hover:text-yellow-500 transition-colors duration-300">COLLECTIONS</a>
            <a href="#" className="hover:text-yellow-500 transition-colors duration-300">HERITAGE</a>
            <a href="#" className="hover:text-yellow-500 transition-colors duration-300">CRAFTSMANSHIP</a>
            <a href="#" className="hover:text-yellow-500 transition-colors duration-300">BOUTIQUE</a>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Search className="w-5 h-5 cursor-pointer hover:text-yellow-500 transition-colors duration-300" />
            <User className="w-5 h-5 cursor-pointer hover:text-yellow-500 transition-colors duration-300" />
            <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-yellow-500 transition-colors duration-300" />
          </div>

       
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black/98 absolute w-full top-full left-0 py-6 px-6 space-y-4">
            <a href="#" className="block hover:text-yellow-500 transition-colors duration-300">COLLECTIONS</a>
            <a href="#" className="block hover:text-yellow-500 transition-colors duration-300">HERITAGE</a>
            <a href="#" className="block hover:text-yellow-500 transition-colors duration-300">CRAFTSMANSHIP</a>
            <a href="#" className="block hover:text-yellow-500 transition-colors duration-300">BOUTIQUE</a>
          </div>
        )}
      </nav>


      <section id="video-section" className="pt-32 pb-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <p className="text-yellow-500 text-sm tracking-widest mb-4 uppercase">Our Story</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
              A Legacy <span className="text-yellow-500">Born from Passion</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover the journey of excellence that has defined Rock Revival for over seven decades
            </p>
          </div>


          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-32">
            <div className="relative group">
              <div className="absolute inset-0 bg-yellow-500/20 rounded-lg blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
              <img
                src="https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80"
                alt="Watchmaking Heritage"
                className="w-full rounded-lg shadow-2xl relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 bg-yellow-500 text-black p-8 max-w-xs rounded-lg shadow-xl z-20">
                <p className="text-5xl font-bold mb-2">1947</p>
                <p className="text-sm tracking-wide font-medium">Where our journey began</p>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">The Beginning</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                In the heart of Geneva, a young watchmaker named Heinrich Revival had a vision: to create timepieces that would transcend mere functionality and become works of art. With nothing but his expertise and unwavering dedication, he established what would become Rock Revival.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                His first creation, a pocket watch with an intricate gold filigree case, took six months to complete. It wasn't just a watch—it was a statement of excellence that would define our brand for generations to come.
              </p>
              <div className="pt-4">
                <div className="h-1 w-20 bg-yellow-500" />
              </div>
            </div>
          </div>

          {/* Innovation Meets Tradition */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-32">
            <div className="space-y-6 order-2 md:order-1">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">Innovation Meets Tradition</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                The 1970s brought the quartz revolution, threatening traditional watchmaking. While others abandoned mechanical movements, Rock Revival doubled down on craftsmanship. We invested in research, developing our proprietary automatic movement that would become the gold standard of precision.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                This bold decision wasn't just about preserving tradition—it was about perfecting it. Today, every Rock Revival movement is a testament to that unwavering commitment to mechanical excellence.
              </p>
              <div className="pt-4">
                <div className="h-1 w-20 bg-yellow-500" />
              </div>
            </div>
            <div className="relative group order-1 md:order-2">
              <div className="absolute inset-0 bg-yellow-500/20 rounded-lg blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
              <img
                src={story3}
                alt="Innovation"
                className="w-full rounded-lg shadow-2xl relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Today & Tomorrow */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-yellow-500/20 rounded-lg blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
              <img
                src="https://images.unsplash.com/photo-1495704907664-81f74a7efd9b?w=800&q=80"
                alt="Modern Era"
                className="w-full rounded-lg shadow-2xl relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">Today & Tomorrow</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Now in our third generation of master watchmakers, Rock Revival stands at the pinnacle of horological achievement. Our atelier in Geneva produces fewer than 10,000 pieces annually—each one meticulously crafted, individually numbered, and backed by a lifetime guarantee.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We're not just making watches; we're crafting heirlooms. Every Rock Revival timepiece carries within it the spirit of Heinrich's original vision: precision, beauty, and an unwavering commitment to excellence.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-10 pt-6 border-t border-gray-800">
                <div className="text-center">
                  <p className="text-4xl font-bold text-yellow-500 mb-2">75+</p>
                  <p className="text-sm text-gray-400 uppercase tracking-wide">Years of Heritage</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-yellow-500 mb-2">50+</p>
                  <p className="text-sm text-gray-400 uppercase tracking-wide">Master Craftsmen</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-yellow-500 mb-2">120+</p>
                  <p className="text-sm text-gray-400 uppercase tracking-wide">Countries Worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

   
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
          <p>© 2024 Rock Revival. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default RockRevivalHomepage;