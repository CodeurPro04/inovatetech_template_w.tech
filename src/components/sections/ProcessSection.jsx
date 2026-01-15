// src/components/sections/ProcessSection.jsx
import React from "react";
import { Clock, Sparkles } from "lucide-react";
import { processSteps } from "../../data/startupData";

const ProcessSection = () => {
  return (
    <section id="process" className="py-20 min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Petit badge au-dessus du titre */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-800/70 border border-gray-700/70 mb-6">
            <Sparkles size={16} className="text-orange-400" />
            <span className="text-sm text-gray-300 font-medium">
              Parcours complet en 7 semaines
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Notre{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Process
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Un parcours structuré pour transformer votre idée en un produit
            digital prêt à scaler.
          </p>
        </div>

        {/* Desktop cards */}
        <div className="hidden lg:grid grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={step.step} className="relative">
              <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 hover:border-orange-500/40 transition-all duration-300 h-full hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg shadow-red-500/30">
                    <span className="text-white font-bold text-lg">
                      {step.step}
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    Étape
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {step.description}
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Clock size={14} />
                  <span>{step.duration}</span>
                </div>
              </div>

              {/* Trait de liaison entre les cartes */}
              {index < processSteps.length - 1 && (
                <div className="absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-orange-500/50 to-transparent -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>

        {/* Desktop responsive (tablette) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:hidden">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg shadow-red-500/30">
                  <span className="text-white font-bold text-lg">
                    {step.step}
                  </span>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    Étape
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                </div>
              </div>

              <p className="text-gray-300 mb-4">{step.description}</p>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Clock size={14} />
                <span>{step.duration}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile timeline pure */}
        <div className="mt-12 lg:hidden">
          <div className="relative">
            {/* Ligne verticale */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/60 via-orange-500/20 to-transparent pointer-events-none" />
            <div className="space-y-8">
              {processSteps.map((step) => (
                <div key={step.step} className="relative flex items-start gap-4">
                  {/* Bullet */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg shadow-red-500/40">
                      <span className="text-white font-bold">{step.step}</span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-gray-800/40 border border-gray-800 rounded-2xl p-4">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-2">
                      {step.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Clock size={14} />
                      <span>{step.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
