import React from "react";
import { Rocket, Menu, X } from "lucide-react";
import { startupInfo } from "../../data/startupInfo";

const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "solutions", label: "Solutions" },
  { id: "process", label: "Process" },
  { id: "realisations", label: "Réalisations" },
  //{ id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const Header = ({ activeSection, onNavClick, isMenuOpen, onToggleMenu }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Rocket size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                {startupInfo.name}
              </h1>
              <p className="text-sm text-gray-400 hidden sm:block">
                {startupInfo.tagline}
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={`transition-colors duration-300 font-medium ${
                  activeSection === item.id
                    ? "text-orange-400"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavClick("contact")}
              className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Démarrer un Projet
            </button>
          </nav>

          <button
            className="md:hidden text-gray-300"
            onClick={onToggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-700">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavClick(item.id)}
                  className={`text-left text-lg font-medium py-2 transition-colors ${
                    activeSection === item.id
                      ? "text-orange-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => onNavClick("contact")}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg font-semibold mt-4"
              >
                Démarrer un Projet
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
