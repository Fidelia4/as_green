import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Accueil", to: "/accueil" },
  { label: "À propos", to: "/about" },
  { label: "Nos produits", to: "/produits" },
  { label: "Contactez-nous", to: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 shadow-sm bg-white  font-[Nunito] backdrop-blur-sm">
        <div className="flex bg-[#2470171A] justify-between items-center px-4 sm:px-8 lg:px-[59px] py-4 sm:py-5">
          {/* Logo */}
          <img
            src="./src/assets/images/logo.png"
            alt="Logo"
            className="h-12 sm:h-14 lg:h-16 z-50"
          />

          {/* Hamburger menu */}
          <button
            className="sm:hidden flex flex-col justify-center items-end w-8 h-8 z-50"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Ouvrir menu"
          >
            <span className="block w-full h-1 mb-1 bg-[#789103] rounded"></span>
            <span className="block w-3/4 h-1 mb-1 bg-[#789103] rounded"></span>
            <span className="block w-2/4 h-1 bg-[#789103] rounded"></span>
          </button>

          {/* Navigation */}
          <nav
            className={`fixed sm:static top-0 left-0 h-full w-full sm:h-auto sm:w-auto bg-[#F7FAEF] sm:bg-transparent z-40
            flex flex-col sm:flex-row items-center transition-transform duration-300 transform
            ${
              menuOpen ? "translate-x-0" : "-translate-x-full"
            } sm:translate-x-0 pt-24 sm:pt-0`}
          >
            {/* Close button (mobile only) */}
            <button
              className="absolute top-6 right-6 sm:hidden text-[#789103] text-3xl font-bold"
              onClick={() => setMenuOpen(false)}
              aria-label="Fermer menu"
            >
              &times;
            </button>

            <ul className="flex flex-col sm:flex-row gap-8 sm:gap-x-10 lg:gap-x-20 items-center w-full sm:w-auto">
              {navLinks.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "font-bold text-[#789103]"
                          : "font-normal text-[#789103]"
                      } text-lg sm:text-xl transition-all`
                    }
                    onClick={() => setMenuOpen(false)}
                    end
                  >
                    {({ isActive }) => (
                      <>
                        {label}
                        <span
                          className={`block mx-auto mt-1 h-1 w-2 rounded-full transition-all 
                          ${
                            isActive ? "bg-[#789103] opacity-100" : "opacity-0"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA + avatar, cachés en mobile */}
          <div className="hidden sm:flex items-center gap-x-4">
            <NavLink
              to="/"
              className="text-[#789103] font-semibold hover:underline text-lg transition"
            >
              Obtenir un échantillon
            </NavLink>
            <img
              src="./src/assets/images/profil.jpg"
              alt="Avatar"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-[#247017] object-cover"
            />
          </div>
        </div>
      </header>

      {/* Espace sous la nav fixée */}
      <div className="h-20 sm:h-[72px]"></div>
    </>
  );
}
