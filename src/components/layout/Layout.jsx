import React, { useState, useEffect } from "react";
import { Rocket, Phone, Mail, MapPin, Menu, X } from "lucide-react";
import { startupInfo, navItems } from "../../data/startupData";

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [scrollPos, setScrollPos] = useState(0);

  // Pour changer la classe du header en fonction du scroll (ajout d'ombre)
  useEffect(() => {
    const onScroll = () => setScrollPos(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex flex-col">
      {/* HEADER */}
      <header
        className={`
          sticky top-0 z-50 backdrop-blur-md bg-gray-900/70 border-b border-gray-700/60
          transition-shadow duration-300
          ${scrollPos > 30 ? "shadow-xl" : "shadow-none"}
        `}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-4 cursor-pointer select-none">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg transform transition-transform hover:scale-110">
                <Rocket size={26} className="text-white" />
              </div>
              <div>
                <h1
                  className="text-2xl font-extrabold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent select-text"
                  onClick={() => scrollToSection("accueil")}
                >
                  {startupInfo.name}
                </h1>
                <p className="text-xs sm:text-sm text-gray-400 tracking-wide mt-1">
                  {startupInfo.tagline}
                </p>
              </div>
            </div>

            {/* Nav desktop */}
            <nav className="hidden md:flex items-center space-x-10 font-semibold tracking-wide">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`
                    relative py-2 text-lg
                    ${
                      activeSection === item.id
                        ? "text-orange-400 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[3px] after:bg-gradient-to-r after:from-red-500 after:to-orange-500 after:rounded-full"
                        : "text-gray-300 hover:text-white"
                    }
                    transition-colors duration-300
                  `}
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => scrollToSection("contact")}
                className="relative group bg-gradient-to-r from-red-500 to-orange-500 px-8 py-3 rounded-full text-white font-bold shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition-transform duration-300"
              >
                <span className="relative z-10">Démarrer un Projet</span>
                {/* Shine effect */}
                <span className="absolute top-0 left-0 w-12 h-full bg-white opacity-10 blur-lg -translate-x-full animate-shine"></span>
              </button>
            </nav>

            {/* Menu mobile toggle */}
            <button
              className="md:hidden text-gray-300 hover:text-white transition-colors duration-200"
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile menu */}
          <div
            className={`md:hidden fixed top-20 left-0 right-0 bg-gray-900/90 backdrop-blur-md border-t border-gray-700/70 shadow-lg transform-gpu transition-transform duration-400 ${
              isMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
            style={{ zIndex: 9999 }}
          >
            <nav className="flex flex-col p-6 space-y-6 font-semibold text-lg">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left ${
                    activeSection === item.id
                      ? "text-orange-400"
                      : "text-gray-300 hover:text-white"
                  } transition-colors duration-300`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-full font-bold mt-4 shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300"
              >
                Démarrer un Projet
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow">{children}</main>

      {/* FOOTER */}
      <footer className="bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-950 border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Company info */}
            <div className="md:col-span-2 flex flex-col justify-between">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Rocket size={24} className="text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent select-text">
                    {startupInfo.name}
                  </h2>
                  <p className="text-gray-400 mt-1 tracking-wide">{startupInfo.tagline}</p>
                </div>
              </div>
              <p className="text-gray-400 max-w-md leading-relaxed mb-8">
                Nous aidons les entrepreneurs visionnaires à construire l'avenir digital, une startup à la fois.
              </p>
              <div className="flex space-x-6 text-2xl">
                <a
                  href="#"
                  aria-label="Twitter"
                  className="text-gray-400 hover:text-red-500 hover:scale-110 transition-transform"
                >
                  🐦
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="text-gray-400 hover:text-orange-500 hover:scale-110 transition-transform"
                >
                  💼
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-gray-400 hover:text-pink-500 hover:scale-110 transition-transform"
                >
                  📸
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 tracking-wide">Navigation</h3>
              <ul className="space-y-3 text-gray-400">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="capitalize hover:text-orange-400 transition-colors font-medium"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 tracking-wide">Contact</h3>
              <div className="space-y-5 text-gray-400 text-lg">
                <div className="flex items-center space-x-3 hover:text-red-500 transition-colors cursor-pointer">
                  <Phone size={20} />
                  <span>{startupInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-3 hover:text-orange-500 transition-colors cursor-pointer">
                  <Mail size={20} />
                  <span>{startupInfo.email}</span>
                </div>
                <div className="flex items-center space-x-3 hover:text-yellow-400 transition-colors cursor-pointer">
                  <MapPin size={20} />
                  <span>{startupInfo.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-gray-800 pt-8 text-center text-gray-500 select-none text-sm">
            <p>© 2025 {startupInfo.name}. Propulsant l'innovation digitale.</p>
          </div>
        </div>

        {/* Styles for shine and menu animation */}
        <style jsx>{`
          @keyframes shine {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }
          .animate-shine {
            animation: shine 2.5s linear infinite;
          }
        `}</style>
      </footer>
    </div>
  );
};

export default Layout;
