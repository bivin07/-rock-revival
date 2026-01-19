import logo from "../assets/logo.png";

export default function Loader({ isExiting }) {
  return (
    <>
      <style>{`
        @keyframes premiumFadeIn {
          0% {
            opacity: 0;
            transform: scale(0.92) translateY(20px);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02) translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        @keyframes premiumFadeOut {
          0% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          100% {
            opacity: 0;
            transform: scale(0.95) translateY(-20px);
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            filter: drop-shadow(0 0 25px rgba(212, 175, 55, 0.4)) brightness(1);
          }
          50% {
            filter: drop-shadow(0 0 45px rgba(212, 175, 55, 0.8)) brightness(1.2);
          }
        }
        
        @keyframes rotate-border {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        .loader {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at center, #000 0%, #0a0a0a 50%, #000 100%);
        }
        
        .loader-logo {
          width: clamp(80px, 15vw, 180px);
          height: auto;
          animation: premiumFadeIn 1.4s cubic-bezier(0.4, 0, 0.2, 1) forwards, pulse-glow 2s ease-in-out infinite 1.4s;
        }
        
        .loader-exit {
          animation: premiumFadeOut 0.6s cubic-bezier(0.4, 0, 1, 1) forwards;
        }
        
        .loader-border {
          position: absolute;
          width: clamp(120px, 20vw, 220px);
          height: clamp(120px, 20vw, 220px);
          border: 2px solid transparent;
          border-top: 2px solid var(--gold);
          border-right: 2px solid var(--gold);
          border-radius: 50%;
          animation: rotate-border 1.5s linear infinite;
        }
        
        .loader-bg-glow {
          position: absolute;
          width: clamp(140px, 25vw, 260px);
          height: clamp(140px, 25vw, 260px);
          background: radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        @media (max-width: 768px) {
          .loader-logo {
            animation-duration: 1.2s, 1.8s;
          }
          .loader-border {
            animation-duration: 1.2s;
          }
        }
      `}</style>
      
      <div className={`loader ${isExiting ? "loader-exit" : ""}`}>
       
        <div className="loader-bg-glow"></div>

        <div className="loader-border"></div>
        
   
        <img
          src={logo}
          alt="Rock Revival Logo"
          className="loader-logo relative z-10"
        />
        
      
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center sm:hidden">
          <p className="text-[var(--gold)] text-xs tracking-widest animate-pulse">LOADING...</p>
        </div>
      </div>
    </>
  );
}
