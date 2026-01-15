import React from "react";
import { Zap, ArrowRight, Play } from "lucide-react";
import { metrics, services } from "../../data/startupData";

const AccueilSection = () => {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Hero */}
      <section
        id="accueil"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated gradient background with subtle blur */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-red-900/40 via-orange-900/30 to-yellow-900/20 animate-gradientShiftBlur"
          style={{ backgroundSize: "400% 400%" }}
        />
        <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 text-center z-10">
          <div className="inline-flex items-center space-x-4 bg-gray-900/40 backdrop-blur-md px-6 py-3 rounded-full mb-12 border border-orange-500 shadow-lg animate-pulse">
            <Zap size={20} className="text-orange-400" />
            <span className="text-sm font-semibold text-orange-400 tracking-wider select-none">
              🚀 Startup Accelerator 2025
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold mb-10 leading-[1.05] text-white drop-shadow-[0_0_15px_rgba(255,69,0,0.7)] tracking-tight">
            De l'Idée au{" "}
            <span className="block bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Succès Scaling
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-16 leading-relaxed tracking-wide select-text">
            Nous transformons vos idées innovantes en produits digitaux qui{" "}
            <span className="text-orange-400 font-semibold">scale rapidement</span> et{" "}
            <span className="text-red-400 font-semibold">captivent les marchés</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-20">
            <button
              onClick={scrollToContact}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-12 py-5 text-white font-extrabold text-xl shadow-[0_8px_20px_rgba(255,69,0,0.4)] transition-transform duration-500 hover:scale-110 hover:shadow-[0_12px_30px_rgba(255,69,0,0.7)]"
              aria-label="Démarrer Maintenant"
            >
              <span className="relative z-10 flex items-center space-x-4 select-none">
                <span>Démarrer Maintenant</span>
                <ArrowRight
                  size={24}
                  className="transform transition-transform duration-300 group-hover:translate-x-3"
                />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white opacity-10 blur-xl animate-shine" />
            </button>

            <button
              className="group flex items-center space-x-4 rounded-full border-2 border-gray-700 px-10 py-5 text-gray-300 font-semibold text-lg shadow-md hover:border-orange-500 hover:text-orange-400 transition-all duration-300 hover:shadow-lg select-none"
              aria-label="Voir la Démo"
            >
              <Play size={26} />
              <span>Voir la Démo</span>
            </button>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-14 max-w-5xl mx-auto select-none">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="text-center cursor-default group"
                tabIndex={-1}
              >
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-3 transition-transform duration-300 group-hover:scale-125 group-hover:text-orange-400 drop-shadow-[0_2px_6px_rgba(255,69,0,0.7)]">
                  {metric.number}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-widest font-semibold">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-28 bg-gradient-to-t from-gray-900/90 to-gray-800/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-extrabold mb-5 text-white tracking-tight select-text">
              Notre{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Méthode
              </span>{" "}
              Scaling
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed tracking-wide select-text">
              Une approche éprouvée pour lancer et faire grandir votre startup
              technologique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gray-800/50 backdrop-blur-lg rounded-3xl p-10 border border-gray-700/70 hover:border-orange-500/80 transition-all duration-500 hover:scale-110 shadow-2xl cursor-pointer"
                >
                  <div className="text-orange-400 mb-8 transform transition-transform duration-300 group-hover:scale-140 drop-shadow-[0_0_8px_rgba(255,140,0,0.8)]">
                    <Icon size={36} />
                  </div>
                  <h3 className="text-3xl font-extrabold text-white mb-5 tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-base md:text-lg select-text">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Animations CSS */}
        <style jsx>{`
          @keyframes gradientShift {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
          @keyframes gradientShiftBlur {
            0% {
              background-position: 0% 40%;
              filter: blur(12px);
            }
            50% {
              background-position: 100% 60%;
              filter: blur(15px);
            }
            100% {
              background-position: 0% 40%;
              filter: blur(12px);
            }
          }
          @keyframes shine {
            0% {
              transform: translateX(-110%);
            }
            100% {
              transform: translateX(110%);
            }
          }
          .animate-gradientShiftBlur {
            animation: gradientShiftBlur 20s ease infinite;
            background-size: 400% 400%;
          }
          .animate-shine {
            animation: shine 2.8s linear infinite;
          }
        `}</style>
      </section>
    </>
  );
};

export default AccueilSection;
