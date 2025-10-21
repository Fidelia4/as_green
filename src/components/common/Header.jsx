// import React, { useState } from "react";
// import { NavLink, useLocation, useNavigate } from "react-router-dom";
// import iconPanier from "/src/assets/iconpanier.png";
// const navLinks = [
//   { label: "Accueil", to: "/accueil" },
//   { label: "À propos", to: "/Apropos" },
//   { label: "Nos produits", to: "/NosProduits" },
// ];

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();

//   const handleContactClick = (e) => {
//     setMenuOpen(false); // Ferme le menu mobile
//     const currentPath = location.pathname;

//     // Si on est déjà sur une page avec une section contact
//     if (currentPath === "/accueil" || currentPath === "/Apropos") {
//       e.preventDefault(); // Empêche la navigation
//       const contactSection = document.getElementById("contact");
//       if (contactSection) {
//         contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
//       }
//     } else {
//       // Si on est sur une autre page, on navigue vers l'accueil puis on scroll
//       e.preventDefault();
//       navigate("/accueil");
//       // On attend un peu que la navigation se fasse avant de scroller
//       setTimeout(() => {
//         const contactSection = document.getElementById("contact");
//         if (contactSection) {
//           contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
//         }
//       }, 100); // Un petit délai peut être nécessaire
//     }
//   };

//   return (
//     <>
//       <header className="fixed top-0 left-0 w-full z-40 shadow-sm bg-white  font-[Nunito] backdrop-blur-sm">
//         <div className="flex bg-[#2470171A] justify-between items-center px-4 sm:px-8 lg:px-[59px] py-2 sm:py-3">
//           {/* Logo */}
//           <img
//             src="./src/assets/images/logo.png"
//             alt="Logo"
//             className="h-10 sm:h-12 z-50"
//           />

//           {/* Hamburger menu */}
//           <button
//             className="sm:hidden flex flex-col justify-center items-end w-8 h-8 z-50"
//             onClick={() => setMenuOpen((v) => !v)}
//             aria-label="Ouvrir menu"
//           >
//             <span className="block w-full h-1 mb-1 bg-[#789103] rounded"></span>
//             <span className="block w-3/4 h-1 mb-1 bg-[#789103] rounded"></span>
//             <span className="block w-2/4 h-1 bg-[#789103] rounded"></span>
//           </button>

//           {/* Navigation */}
//           <nav
//             className={`fixed sm:static top-0 left-0 h-full w-full sm:h-auto sm:w-auto bg-[#F7FAEF] sm:bg-transparent z-40
//             flex flex-col sm:flex-row items-center transition-transform duration-300 transform
//             ${
//               menuOpen ? "translate-x-0" : "-translate-x-full"
//             } sm:translate-x-0 pt-24 sm:pt-0`}
//           >
//             {/* Close button (mobile only) */}
//             <button
//               className="absolute top-6 right-6 sm:hidden text-[#789103] text-3xl font-bold"
//               onClick={() => setMenuOpen(false)}
//               aria-label="Fermer menu"
//             >
//               &times;
//             </button>

//             <ul className="flex flex-col sm:flex-row gap-8 sm:gap-x-10 lg:gap-x-20 items-center w-full sm:w-auto">
//               {navLinks.map(({ label, to }) => (
//                 <li key={to}>
//                   <NavLink
//                     to={to}
//                     className={({ isActive }) =>
//                       `${
//                         isActive
//                           ? "font-bold !text-[#247017]"
//                           : "font-normal !text-[#789103]"
//                       } text-lg sm:text-xl transition-all`
//                     }
//                     onClick={() => setMenuOpen(false)}
//                     end
//                   >
//                     {({ isActive }) => (
//                       <>
//                         {label}
//                         <span
//                           className={`block mx-auto mt-1 h-2 w-2 rounded-full transition-all 
//                           ${
//                             isActive ? "bg-[#247017] opacity-100" : "opacity-0"
//                           }`}
//                         />
//                       </>
//                     )}
//                   </NavLink>
//                 </li>
//               ))}
//               {/* Lien Contact avec logique de scroll */}
//               <li>
//                 <a
//                   href="#contact"
//                   onClick={handleContactClick}
//                   className="font-normal !text-[#789103] text-lg sm:text-xl transition-all"
//                 >
//                   Contact
//                   <span
//                     className={`block mx-auto mt-1 h-2 w-2 rounded-full transition-all opacity-0`}
//                   />
//                 </a>
//               </li>
//             </ul>
//           </nav>

//           {/* CTA + avatar, cachés en mobile */}
//           <div className="hidden sm:flex items-center gap-x-4">
//             <NavLink
//               to="/"
//               className="!text-[#789103] font-semibold hover:underline text-lg transition"
//             >
//               Obtenir un échantillon
//             </NavLink>
//             <img
//               src="./src/assets/images/profil.jpg"
//               alt="Avatar"
//               className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-[#247017] object-cover"
//             />
//             <NavLink
//               to="/panier"
//               className="p-3 rounded-full hover:bg-green-800 transition"
//               aria-label="Voir le panier"
//             >
//               <img src={iconPanier} alt="Icône du panier" className="w-6 h-6" />
//             </NavLink>
//           </div>
//         </div>
//       </header>

//       {/* Espace sous la nav fixée */}
//       <div className="h-[56px] sm:h-[72px]"></div>
//     </>
//   );
// }



import React, { useState } from "react"; // useState est conservé pour le menu mobile
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import iconPanier from "/src/assets/iconpanier.png";

const navLinks = [
  { label: "Accueil", to: "/accueil" },
  { label: "À propos", to: "/Apropos" },
  { label: "Nos produits", to: "/NosProduits" },
];

export default function Header({ onProfileClick }) { // ✅ onProfileClick reçu en prop
  const [menuOpen, setMenuOpen] = useState(false);
  // const [showModal, setShowModal] = useState(false); // ❌ Supprimé, géré par Layout
  const location = useLocation();
  const navigate = useNavigate();

  const handleContactClick = (e) => {
    setMenuOpen(false);
    const currentPath = location.pathname;
    if (currentPath === "/accueil" || currentPath === "/Apropos") {
      e.preventDefault();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      e.preventDefault();
      navigate("/accueil");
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
      <header className="fixed top-0 left-0 w-full z-40 shadow-sm !bg-white font-[Nunito] backdrop-blur-sm">
        <div className="flex bg-[#2470171A] justify-between items-center px-4 sm:px-8 lg:px-[59px] py-2 sm:py-3">
          {/* Logo */}
          <img
            src="./src/assets/images/logo.png"
            alt="Logo"
            className="h-10 sm:h-12 z-50"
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
            ${menuOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0 pt-24 sm:pt-0`}
          >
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
                          ? "font-bold !text-[#247017]"
                          : "font-normal !text-[#789103]"
                      } text-lg sm:text-xl transition-all`
                    }
                    onClick={() => setMenuOpen(false)}
                    end
                  >
                    {({ isActive }) => (
                      <>
                        {label}
                        <span
                          className={`block mx-auto mt-1 h-2 w-2 rounded-full transition-all 
                          ${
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
                  className="font-normal !text-[#789103] text-lg sm:text-xl transition-all"
                >
                  Contact
                  <span
                    className={`block mx-auto mt-1 h-2 w-2 rounded-full transition-all opacity-0`}
                  />
                </a>
              </li>
            </ul>
          </nav>

          {/* CTA + avatar */}
          <div className="hidden sm:flex items-center gap-x-4">
            <NavLink
              to="/"
              className="!text-[#789103] font-semibold hover:underline text-lg transition"
            >
              Obtenir un échantillon
            </NavLink>
            {/* ✅ Clic sur profil appelle la fonction du Layout */}
            <img
              src="./src/assets/images/profil.jpg"
              alt="Avatar"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-[#247017] object-cover cursor-pointer"
              // onClick={() => setShowModal(true)} // ❌ Remplacé par onProfileClick
              onClick={onProfileClick} // ✅ Appelle la fonction du Layout
            />
            <NavLink
              to="/panier"
              className="p-3 rounded-full hover:bg-green-800 transition"
              aria-label="Voir le panier"
            >
              <img src={iconPanier} alt="Icône du panier" className="w-6 h-6" />
            </NavLink>
          </div>
        </div>
      </header>

      {/* Espace sous la nav fixée */}
      <div className="h-[56px] sm:h-[72px]"></div>
    </>
  );
}
