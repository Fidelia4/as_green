import React, { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import iconPanier from "/src/assets/iconpanier.png";

const navLinks = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/Apropos" },
  { label: "Nos produits", to: "/NosProduits" },
];

export default function Header({ onProfileClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // 🔒 Empêche le scroll du body quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  // 📞 Gestion du clic sur "Contact"
  const handleContactClick = (e) => {
    setMenuOpen(false);
    const currentPath = location.pathname;

    if (currentPath === "/" || currentPath === "/Apropos") {
      e.preventDefault();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 shadow-sm bg-white font-[Nunito] backdrop-blur-sm">
        <div className="flex !bg-[#2470171A] justify-between items-center px-3 sm:px-8 lg:px-[59px] py-2 sm:py-3">
          {/* 🟩 Logo */}
          <img
            src="./src/assets/images/logo.png"
            alt="Logo"
            className="h-8 sm:h-10 md:h-12 z-50"
          />

          {/* 🍔 Bouton hamburger (mobile seulement) */}
          <button
            className="sm:hidden !bg-[#bfda76] !shadow-transparent !rounded-full flex flex-col justify-center items-end w-10 h-10 z-50"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Ouvrir le menu"
          >
            <span className="block w-full mb-1 h-1 mr-1 !bg-[#F7FAEF] rounded text-[#F7FAEF]"></span>
            <span className="block w-full h-1 mb-1 mr-1 item-center justify-center !bg-[#F7FAEF] rounded text-[#F7FAEF]"></span>
            <span className="block w-full h-1 mr-1 !bg-[#F7FAEF] rounded  text-[#F7FAEF] mb-8"></span>
          </button>

          {/* 🟪 Overlay sombre quand le menu est ouvert */}
          {menuOpen && (
            <div
              className="fixed inset-0 !bg-[[#F7FAEF] bg-opacity-40 z-40 sm:hidden"
              onClick={() => setMenuOpen(false)}
            ></div>
          )}

          {/* 🧭 Navigation */}
          <nav
            className={`fixed sm:static top-0 left-0 opacity-90 h-screen w-3/4 sm:h-auto sm:w-auto  sm:bg-transparent z-50 shadow-lg sm:shadow-none rounded-r-2xl
            flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-x-10 lg:gap-x-20
            transition-transform duration-300 transform
            ${menuOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0 pt-24 sm:pt-0`}
          >
            {/* ❌ Bouton fermer (mobile) */}
            <button
              className="absolute top-2 right-6 sm:hidden !text-[#F7FAEF] !bg-[#789103] text-3xl font-bold"
              onClick={() => setMenuOpen(false)}
              aria-label="Fermer le menu"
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
                          ? "font-bold !text-[#247017]"
                          : "font-normal !text-[#789103]"
                      } text-base sm:text-lg lg:text-xl transition-all`
                    }
                    onClick={() => setMenuOpen(false)}
                    end
                  >
                    {({ isActive }) => (
                      <>
                        {label}
                        <span
                          className={`block mx-auto mt-1 h-2 w-2 rounded-full transition-all ${
                            isActive ? "bg-[#247017] opacity-100" : "opacity-0"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={handleContactClick}
                  className="font-normal !text-[#789103] text-base sm:text-lg lg:text-xl transition-all"
                >
                  Contact
                  <span className="block mx-auto mt-1 h-2 w-2 rounded-full transition-all opacity-0" />
                </a>
              </li>
            </ul>
          </nav>

          {/* 🧍‍♀️ CTA + Profil + Panier */}
          <div
            className={`${
              menuOpen ? "hidden" : "flex"
            } sm:flex items-center gap-x-3 sm:gap-x-4`}
          >
            <NavLink
              to="/"
              className="!text-[#789103] font-semibold hover:underline text-sm sm:text-lg transition"
            >
              Obtenir un échantillon
            </NavLink>

            <img
              src="./src/assets/images/profil.jpg"
              alt="Avatar"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-[#247017] object-cover cursor-pointer"
              onClick={onProfileClick}
            />

            <NavLink
              to="/panier"
              className="p-2 sm:p-3 rounded-full hover:bg-green-800 transition"
              aria-label="Voir le panier"
            >
              <img src={iconPanier} alt="Icône du panier" className="w-6 h-6" />
            </NavLink>
          </div>
        </div>
      </header>

      {/* 🧱 Espace sous la nav fixée */}
      <div className="h-[64px] sm:h-[72px]"></div>
    </>
  );
}
