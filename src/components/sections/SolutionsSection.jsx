// src/components/sections/SolutionsSection.jsx
import React from "react";
import { CheckCircle } from "lucide-react";
import { technologies, offers } from "../../data/startupData";

const SolutionsSection = () => {
  const MvpIcon = offers.mvp.icon;
  const ScaleIcon = offers.scale.icon;

  return (
    <section id="solutions" className="py-20 min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Nos{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Des solutions sur mesure adaptées à chaque étape de votre croissance
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* MVP Express */}
          <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-10 border border-gray-700/60 shadow-lg hover:shadow-orange-600/40 transition-shadow duration-300">
            <div className="flex justify-center mb-8">
              <div className="relative w-24 h-24">
                
                <div className="absolute top-2 left-2 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl p-2 shadow-lg">
                  <MvpIcon size={28} className="text-white" />
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white text-center mb-4">MVP Express</h2>
            <p className="text-gray-300 mb-8 text-center px-4">
              Lancez votre produit en 4 semaines avec l'essentiel pour valider votre marché et attirer les premiers utilisateurs.
            </p>
            <div className="space-y-4">
              {offers.mvp.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle size={18} className="text-green-400" />
                  <span className="text-gray-300 text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scale Pro */}
          <div className="bg-gray-800/40 backdrop-blur-md rounded-3xl p-10 border border-gray-700/60 shadow-lg hover:shadow-pink-600/40 transition-shadow duration-300">
            <div className="flex justify-center mb-8">
              <div className="relative w-24 h-24">
                
                <div className="absolute top-2 left-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-2 shadow-lg">
                  <ScaleIcon size={28} className="text-white" />
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white text-center mb-4">Scale Pro</h2>
            <p className="text-gray-300 mb-8 text-center px-4">
              Solution complète pour les startups en croissance avec optimisation des performances et scaling automatique.
            </p>
            <div className="space-y-4">
              {offers.scale.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle size={18} className="text-green-400" />
                  <span className="text-gray-300 text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technologies */}
        <div className="text-center">
          <h3 className="text-3xl font-extrabold text-white mb-10">
            Technologies Maîtrisées
          </h3>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-gray-700/60 px-6 py-3 rounded-full border border-gray-600 text-gray-300 font-semibold hover:border-orange-500 hover:text-orange-400 transition-all cursor-default select-none shadow-sm"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
