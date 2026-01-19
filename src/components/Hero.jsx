import { useState, useEffect } from "react";
import hero from "../assets/hero.mp4";

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(245, 158, 11, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(245, 158, 11, 0.6);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-slide-in-left {
          animation: slide-in-left 1s ease-out forwards;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        @media (max-width: 768px) {
          .animate-fade-in-up {
            animation-duration: 0.6s;
          }
        }
      `}</style>
      
      <section id="hero" className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        <div className="absolute top-0 left-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000"
            onLoadedData={() => setVideoLoaded(true)}
            style={{ opacity: videoLoaded ? 1 : 0 }}
          >
            <source src={hero} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30"></div>
        </div>

        {!videoLoaded && (
          <div className="absolute inset-0 bg-black flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-[var(--gold)] border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}


        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
            <div className="max-w-4xl mx-auto lg:mx-0">
       
              
              <h1 className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-tight animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
                Timeless
                <br />
                <span className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold)]/80 bg-clip-text text-transparent">
                  Elegance
                </span>
              </h1>
              
              <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 leading-relaxed font-light animate-fade-in-up opacity-0" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
                Discover the pinnacle of horological artistry. Each timepiece is a 
                masterpiece of precision engineering and refined aesthetics.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}>
                <button className="relative bg-white text-black px-6 sm:px-8 py-3 sm:py-4 font-semibold tracking-wide overflow-hidden group transform transition-all duration-300 hover:scale-105 animate-pulse-glow">
                  <span className="relative z-10 text-sm sm:text-base">EXPLORE COLLECTION</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--gold)]/20 to-transparent"></div>
                </button>
                <button className="relative border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold tracking-wide overflow-hidden group transform transition-all duration-300 hover:scale-105">
                  <span className="relative z-10 group-hover:text-black transition-colors duration-300 text-sm sm:text-base">LEARN MORE</span>
                  <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center text-white animate-bounce">
            <span className="text-xs tracking-widest mb-2 hidden sm:block">SCROLL</span>
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}