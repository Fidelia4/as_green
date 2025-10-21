import React from "react";
import bouteil from "../../assets/bouteil.png";
// Importation des icônes d'ingrédients
import mentheIcon from "../../assets/menthe.png"; // Note: papayee.png semble être de la menthe/fruit de la passion
import papayeIcon from "../../assets/papaye.png";
import ananasIcon from "../../assets/ananas.png"; // Note: papage.png semble être de l'ananas/pastèque
import papageIcon from "../../assets/papage.png"; // Note: papage.png semble être de l'ananas/pastèque
// Importation des images pour les produits similaires
import jusbouteil from "../../assets/jusbouteil.png";
import juscanette from "../../assets/juscanette.png";
import jusjus from "../../assets/jusjus.png";
import jussachet from "../../assets/jussachet.png";
import iconPanier from "../../assets/iconpanier.png";

export default function Details() {
  // Définition de l'objet pour le produit principal
  const item = {
    id: 1,
    name: "Pur jus ananas + gingembre",
    volume: "33 mL",
    sugarInfo: "sans sucre",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.",
    price: "400 XOF",
    image: bouteil,
    ingredients: [
      { name: "Menthe", icon: mentheIcon },
      { name: "Papaye", icon: papayeIcon },
      { name: "Ananas", icon: ananasIcon },
      { name: "Papage", icon: papageIcon },
    ],
  };

  const produitsSimilaires = [
    {
      id: 1,
      nom: "Jus en bouteille",
      prix: "400 XOF",
      image: jusbouteil,
    },
    {
      id: 2,
      nom: "Jus en canette",
      prix: "400 XOF",
      image: juscanette,
    },
    {
      id: 3,
      nom: "Jus ananas menthe",
      prix: "400 XOF",
      image: jusjus,
    },
    {
      id: 4,
      nom: "Jus en sachet",
      prix: "400 XOF",
      image: jussachet,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#2470171A] to-[#45D62C00] p-4 sm:p-8 font-sans">
      {/* Section principale */}
      <div className="max-w-6xl mx-auto backdrop-blur-sm rounded-2xl p-8 flex flex-col lg:flex-row gap-4">
        {/* Image produit */}
        <div className="flex justify-center items-center w-full lg:w-1/3">
          <img
            src={item.image}
            alt={item.name}
            className="w-85 h-auto object-contain"
          />
        </div>
     

        {/* Détails produit */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-[#247017] mb-1">
            {item.name}
          </h2>
          <p className="text-base text-[#222222] mb-3">
            {item.volume} | {item.sugarInfo}
          </p>

          <h3 className="mt-3 font-bold text-lg text-[#1D1D1D] mb-1">
            Description
          </h3>
          <p className="text-gray-700 text-sm mb-3">{item.description}</p>

          {/* Prix et icônes */}
          <p className="text-lg font-bold text-[#222222] mb-3">
            Prix : {item.price}
          </p>
          <div className="flex gap-2 mb-3">
            {item.ingredients.map((ingredient) => (
              <img
                key={ingredient.name}
                src={ingredient.icon}
                alt={ingredient.name}
                className="w-18 h-18" // w-18 et h-18 ne sont pas des classes standard, vous pourriez vouloir w-16 ou w-20
              />
            ))}
          </div>

          {/* Boutons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="!bg-[#247017] !text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-800 transition w-full sm:w-56">
              Payer
            </button>
            <button className="border !border-[#247017] !bg-green-50 !text-[#247017] font-semibold py-3 px-8 rounded-lg hover:bg-green-100 transition w-full sm:w-56 flex items-center justify-center gap-2">
              <img
                src={iconPanier}
                alt="Ajouter au panier"
                className="w-5 h-5"
              />
              <span>Ajouter au panier</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bienfaits et Ingrédients */}
      <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-[#1D1D1D] mb-2">Bienfaits</h3>
          <p className="text-gray-700 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#1D1D1D] mb-2">Ingrédients</h3>
          <p className="text-gray-700 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis.
          </p>
        </div>
      </div>

      {/* Autres produits */}
      <div className="max-w-6xl mx-auto mt-12">
        <h3 className="font-semibold text-[#1D1D1D] mb-6">
          Autres produits qui pourraient vous intéresser
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {produitsSimilaires.map((produit) => (
            <div
              key={produit.id}
              className="bg-white rounded-[20px] shadow-md p-4 flex flex-col hover:shadow-lg transition-shadow"
            >
              {/* Image produit */}
         
              <div className="w-full h-[150px] !bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
                
                     <img
                src={produit.image}
                alt={produit.nom}
                className="h-full w-auto object-contain"
              />
                </div>
              

              {/* Titre et description */}
              <div className="text-left w-full px-2">
                <p className="text-[14px] font-medium text-[#1D1D1D]">
                  {produit.nom}
                </p>
                <p className="text-[13px] text-gray-500 mb-1">
                  33 mL | sans sucre
                </p>
              </div>

              {/* Prix et icône */}
              <div className="flex justify-between items-center w-full px-1 mb-8">
                <p className="text-[15px] font-semibold text-[#1D1D1D] ">
                  {produit.prix}
                </p>
              <button className="!bg-green-100 rounded-full hover:bg-green-200 transition">
                  <img
                  src={iconPanier}
                  alt="Ajouter au panier"
                  className="w-5 h-5"
                  />
              </button>
              </div>

              {/* Bouton Payer */}
              <button className="w-full !bg-[#247017] text-white font-medium py-1 rounded-md hover:bg-[#1f5e15] transition">
                Payer
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
