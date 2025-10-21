import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

export default function Connexion({ isModal = false }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici, vous mettriez votre logique de connexion
    console.log("Email:", email);
    console.log("Mot de passe:", password);
  };

  // Classes conditionnelles pour le conteneur principal
  const containerClasses = isModal
    ? "bg-white shadow-md rounded-2xl p-10 w-full max-w-md border border-gray-200"
    : "w-screen h-screen flex items-center justify-center bg-gradient-to-r";

  return (
    <div className={containerClasses}>
      {/* Le contenu du formulaire reste dans un div interne si ce n'est pas un modal */}
      <div className={isModal ? "" : "bg-white shadow-sm rounded-2xl p-10 w-full max-w-md border border-gray-200"}>
        {/* Titre */}
        <h1 className="text-3xl font-semibold text-gray-900 mb-2 text-left">
          Connexion
        </h1>
        <p className="text-gray-500 mb-6 text-left">
          Entrez vos identifiants pour vous connectez
        </p>

        {/* Formulaire */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-800 text-sm font-medium mb-2 mr-8 ">
              Adresse email
            </label>
            <input
              type="email"
              placeholder="doe@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border text-gray-800 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          {/* Mot de passe */}
          <div className="mb-3 ">
            <label className="block text-gray-800 text-sm font-medium mb-2 mr-64 ">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Mtp"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border text-gray-800 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          {/* Mot de passe oublié */}
          <div className="text-right mb-6">
            <a
              href="#"
              className="!text-[#007336] text-sm font-medium hover:underline"
            >
              Mot de passe oublié
            </a>
          </div>

          {/* Bouton principal */}
          <button
            type="submit"
            className="w-full !bg-[#007336] hover:bg-green-800 text-white font-semibold py-3 rounded-md transition"
          >
            Se connecter
          </button>
        </form>

        {/* Séparateur */}
        <div className="my-6 flex items-center justify-center">
          <span className="text-gray-400 text-sm">Ou</span>
        </div>

        {/* Connexion Google */}
        <button
          type="button"
          className="w-full !bg-[#FFFFFF]  border border-gray-300 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition"
        >
          <FcGoogle size={22} />
          <span className="text-gray-700 font-medium text-sm">
            se connecter avec google
          </span>
        </button>

        {/* Lien inscription */}
        <p className="text-center text-gray-700 mt-8 text-sm">
          Je n’ai pas de compte{" "}
    
          <Link
            to="/inscription"
            className=" !text-[#F9E20B] font-semibold hover:underline"
          >
            S’inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
