import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";

export default function Inscription() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulaire soumis :", formData);
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r">
      <div className="bg-white shadow-md rounded-2xl p-10 w-full max-w-2xl border border-gray-200">
        {/* Titre */}
        <h1 className="text-3xl font-semibold text-gray-900 mb-2 text-left">
          Inscription
        </h1>
        <p className="text-gray-500 mb-6 text-left">
          Créez votre compte en quelques secondes et accédez à <br /> tous nos
          services.
        </p>

        {/* Formulaire */}
        <form onSubmit={handleSubmit}>
          {/* Ligne 1 : Nom & Prénom */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 text-left">
                Nom
              </label>
              <input
                type="text"
                name="nom"
                placeholder="Votre nom"
                value={formData.nom}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
            </div>
            <div className="text-left">
              <label className="block text-gray-800 text-sm font-medium mb-2">
                Prénom
              </label>
              <input
                type="text"
                name="prenom"
                placeholder="Votre prénom"
                value={formData.prenom}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
            </div>
          </div>

          {/* Ligne 2 : Email & Téléphone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 text-left">
                Adresse email
              </label>
              <input
                type="email"
                name="email"
                placeholder="votre.email@exemple.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 text-left">
                Numéro de téléphone
              </label>
              <input
                type="tel"
                name="telephone"
                placeholder="Tel"
                value={formData.telephone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>
          </div>

          {/* Ligne 3 : Mot de passe & Confirmation */}
          <div className="mb-4">
            <label className="block text-gray-800 text-sm font-medium mb-2 text-left">
              Définissez votre mot de passe
            </label>
            <input
              type="password"
              name="password"
              placeholder="********"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-800 text-sm font-medium mb-2 text-left">
              Confirmez votre mot de passe
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="********"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          {/* Conditions */}
          <div className="flex items-center mb-6 text-sm text-gray-600">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              className="mr-2 h-4 w-4"
              required
            />
            <label>
              J’accepte les{" "}
              <a
                href="#"
                className="!text-gray-600 font-medium hover:underline"
              >
                Conditions d’utilisation
              </a>{" "}
              et{" "}
              <a
                href="#"
                className=" !text-[#007336] font-medium hover:underline"
              >
                la politique de confidentialité
              </a>
              .
            </label>
          </div>

          {/* Bouton principal */}
          <button
            type="submit"
            className="w-full !bg-[#007336] hover:bg-green-800 font-semibold py-3 rounded-md transition"
          >
            S’inscrire
          </button>
        </form>

        {/* Séparateur */}
        <div className="my-6 flex items-center justify-center">
          <span className="text-gray-400 text-sm">Ou</span>
        </div>

        {/* Bouton Google */}
        <button
          type="button"
          className="w-full border !bg-[#FFFFFF] !border-gray-300 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition shadow-sm"
        >
          <FcGoogle size={22} />
          <span className="text-gray-700  font-medium text-sm">
            S’inscrire avec google
          </span>
        </button>

        {/* Lien vers connexion */}
        <p className="text-center text-gray-700 mt-8 text-sm">
          Vous avez déjà un compte ?{" "}
          <Link
            to="/"
            className="!text-[#F9E20B] font-semibold hover:underline"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
