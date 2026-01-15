// src/components/sections/RealisationsSection.jsx
import React from "react";
import { portfolioItems } from "../../data/startupData";

const RealisationsSection = () => {
  return (
    <section id="realisations" className="py-20 min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Nos{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Réalisations
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez les startups que nous avons accompagnées vers le succès
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {portfolioItems.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-8 border border-gray-700/60 shadow-md hover:shadow-orange-500/40 transition-shadow duration-300 transform hover:scale-[1.03] cursor-pointer"
              title={project.name}
            >
              <div className="text-7xl mb-6 text-center">{project.image}</div>
              <div className="text-sm text-orange-400 font-semibold mb-3 uppercase tracking-wide">
                {project.category}
              </div>
              <h3 className="text-2xl font-bold text-white mb-5 hover:text-orange-400 transition-colors">
                {project.name}
              </h3>
              <p className="text-gray-300 mb-6 min-h-[80px]">{project.description}</p>
              <div className="bg-gray-700/60 rounded-lg p-4 border border-green-400/50">
                <div className="text-green-400 font-semibold text-sm tracking-wide">
                  Résultat : {project.results}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-24 max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white text-center mb-14">
            Ils Nous Font Confiance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-tr from-red-600 to-orange-500 rounded-3xl p-8 shadow-lg text-white">
              <div className="flex items-center space-x-5 mb-6">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                  M
                </div>
                <div>
                  <div className="font-bold text-xl">Marie Dubois</div>
                  <div className="text-orange-200 text-sm tracking-wide">CEO FoodDelivery Pro</div>
                </div>
              </div>
              <p className="italic leading-relaxed text-white/90">
                "InnovateTech a transformé notre idée en un produit fonctionnel en seulement 4 semaines. Leur expertise technique et leur compréhension du marché startup ont été déterminantes."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-tr from-purple-700 to-pink-500 rounded-3xl p-8 shadow-lg text-white">
              <div className="flex items-center space-x-5 mb-6">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                  P
                </div>
                <div>
                  <div className="font-bold text-xl">Pierre Martin</div>
                  <div className="text-pink-200 text-sm tracking-wide">Founder FinTech Solutions</div>
                </div>
              </div>
              <p className="italic leading-relaxed text-white/90">
                "Le processus structuré et l'équipe dédiée ont fait toute la différence. Nous avons levé 1.5M€ grâce au MVP qu'ils ont développé pour nous."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealisationsSection;
