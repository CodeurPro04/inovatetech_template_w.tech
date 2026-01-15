// src/components/sections/ContactSection.jsx
import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { startupInfo } from "../../data/startupData";

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Demande envoyée 🎉");
  };

  return (
    <section
      id="contact"
      className="relative py-24 min-h-screen bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-950 overflow-hidden"
    >
      {/* Background soft blobs */}
      <div className="absolute -top-16 -left-16 w-96 h-96 bg-red-600 rounded-full opacity-20 filter blur-3xl animate-blob"></div>
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-orange-500 rounded-full opacity-20 filter blur-3xl animate-blob animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Contact info */}
          <div>
            <h1 className="text-5xl font-extrabold mb-8 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Parlons de <span className="text-transparent">Votre Projet</span>
            </h1>
            <p className="text-lg text-gray-300 mb-12 max-w-xl leading-relaxed">
              Prêt à transformer votre idée en succès ? Discutons de votre vision et de comment nous pouvons vous aider à la concrétiser.
            </p>

            <div className="space-y-8">
              {[{
                icon: <Phone size={28} className="text-white" />,
                title: "Téléphone",
                value: startupInfo.phone,
                bg: "from-red-500 to-orange-500",
              }, {
                icon: <Mail size={28} className="text-white" />,
                title: "Email",
                value: startupInfo.email,
                bg: "from-red-500 to-orange-500",
              }, {
                icon: <MapPin size={28} className="text-white" />,
                title: "Adresse",
                value: startupInfo.address,
                bg: "from-red-500 to-orange-500",
              }].map(({ icon, title, value, bg }, i) => (
                <div key={i} className="flex items-center space-x-6">
                  <div className={`w-14 h-14 bg-gradient-to-br ${bg} rounded-xl flex items-center justify-center shadow-lg`}>
                    {icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-lg">{value}</div>
                    <div className="text-gray-400 uppercase tracking-widest text-sm">{title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-900 bg-opacity-40 backdrop-blur-lg rounded-3xl p-10 border border-gray-700 border-opacity-50 shadow-lg">
            <h3 className="text-3xl font-extrabold text-white mb-8 text-center">
              Planifions un Appel
            </h3>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Prénom *"
                  required
                  className="w-full px-5 py-4 rounded-xl bg-gray-800 bg-opacity-70 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                />
                <input
                  type="text"
                  placeholder="Nom *"
                  required
                  className="w-full px-5 py-4 rounded-xl bg-gray-800 bg-opacity-70 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                />
              </div>
              <input
                type="email"
                placeholder="Email *"
                required
                className="w-full px-5 py-4 rounded-xl bg-gray-800 bg-opacity-70 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />
              <textarea
                rows={6}
                placeholder="Décrivez votre idée, vos objectifs et vos besoins... *"
                required
                className="w-full px-5 py-4 rounded-xl bg-gray-800 bg-opacity-70 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none transition"
              />
              <button
                type="submit"
                className="w-full py-5 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg shadow-lg hover:shadow-[0_0_20px_rgb(255,94,58)] transition"
              >
                Envoyer la Demande
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -40px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 8s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
