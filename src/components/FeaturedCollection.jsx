import { useState } from 'react';
import rock1 from "../assets/rock1.avif";
import rock2 from "../assets/rock2.png";
import rock3 from "../assets/rockk3.png";

export default function FeaturedCollection() {
  const [activeCard, setActiveCard] = useState(null);

  const watches = [
    {
      name: "Classic Heritage",
      price: "$12,500",
      img: rock1,
    },
    {
      name: "Modern Elite",
      price: "$18,900",
      img: rock2,
    },
    {
      name: "Royal Prestige",
      price: "$25,000",
      img: rock3,
    },
  ];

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
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animate-scale-in {
          animation: scale-in 0.6s ease-out forwards;
        }
        @media (max-width: 768px) {
          .animate-fade-in-up {
            animation-duration: 0.6s;
          }
        }
      `}</style>

      <section id="featured-collection" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-black"> 
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <p className="text-[var(--gold)] text-xs sm:text-sm tracking-[0.3em] mb-3 sm:mb-4 font-medium animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
              PREMIUM SELECTION
            </p>
            <h2 className="text-gray-300 text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              Signature Collection
            </h2>
            <p className="text-gray-500 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto animate-fade-in-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              Meticulously crafted masterpieces designed to stand the test of time
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {watches.map((watch, i) => (
              <div 
                key={i} 
                className="animate-scale-in opacity-0"
                style={{ animationDelay: `${0.4 + i * 0.1}s`, animationFillMode: "forwards" }}
              >
                {/* Card */}
                <div
                  className={`
                    rounded-lg overflow-hidden border transition-all duration-500
                    ${activeCard === i ? 'border-[var(--gold)] shadow-[0_0_35px_rgba(212,175,55,0.15)]' : 'border-gray-800'}
                    sm:group-hover:border-[var(--gold)] sm:group-hover:shadow-[0_0_35px_rgba(212,175,55,0.15)]
                    sm:transform sm:hover:scale-105
                  `}
                  onClick={() => setActiveCard(activeCard === i ? null : i)}
                  onTouchStart={() => setActiveCard(i)}
                >
                  {/* Image */}
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img
                      src={watch.img}
                      alt={watch.name}
                      className={`
                        w-full h-full object-contain p-4 sm:p-6 lg:p-8 transition-transform duration-700
                        ${activeCard === i ? 'scale-110' : 'scale-100'}
                        sm:group-hover:scale-110
                      `}
                      loading="lazy"
                    />
                    
                    {/* Quick View Button - Always visible on mobile, hover on desktop */}
                    <div className={`
                      absolute bottom-0 left-0 right-0 h-10 sm:h-12 border-t
                      transition-all duration-300
                      ${activeCard === i ? 'border-[var(--gold)] opacity-100' : 'border-gray-800 opacity-0'}
                      sm:opacity-0 sm:group-hover:opacity-100 sm:border-[var(--gold)]
                    `}>
                      <button
                        className="w-full h-full bg-black/90 text-[var(--gold)]
                        text-xs sm:text-sm tracking-[0.25em] font-semibold
                        hover:bg-[var(--gold)] hover:text-black
                        transition-all duration-300"
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log(`Quick view: ${watch.name}`);
                        }}
                      >
                        QUICK VIEW
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12 sm:mt-16 lg:mt-20">
            <button
              className="bg-gray-900 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4
              font-semibold tracking-wide
              hover:bg-[var(--gold)] hover:text-black
              transition-all duration-300 transform hover:scale-105
              border border-gray-800 hover:border-[var(--gold)]
              animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
            >
              VIEW ALL COLLECTION
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
