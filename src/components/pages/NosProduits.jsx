import React from "react";
import imageProduits from "/src/assets/Group 49.png"; // ✅ vérifie le chemin exact de ton image
import souligne from "/src/assets/souligne.png";
// Importation des nouvelles images pour les cartes
import img1 from "/src/assets/imgg.png";
import tousImage from "/src/assets/img.png"; // Image pour la carte "Tous"
import img2 from "/src/assets/imggg.png";
import img3 from "/src/assets/imgggg.png";
import iconPanier from "/src/assets/iconPanier.png";

export default function NosProduits() {
  const cardImages = [img1, img2, img3];

  // Données pour la grille de 16 produits
  const produits = [
    { id: 1, nom: "Jus d’ananas+Gingembre", prix: "1200 FCFA", image: img1 },
    { id: 2, nom: "Jus d’ananas+Gingembre", prix: "1300 FCFA", image: img2 },
    { id: 3, nom: "Jus d’ananas+Gingembre", prix: "1100 FCFA", image: img3 },
    { id: 4, nom: "Jus d’ananas+Gingembre", prix: "1500 FCFA", image: img1 },
    { id: 5, nom: "Jus d’ananas+Gingembre", prix: "1250 FCFA", image: img2 },
    { id: 6, nom: "Jus d’ananas+Gingembre", prix: "1250 FCFA", image: img3 },
    { id: 7, nom: "Jus d’ananas+Gingembre", prix: "1000 FCFA", image: img1 },
    { id: 8, nom: "Jus d’ananas+Gingembre", prix: "1400 FCFA", image: img2 },
    { id: 9, nom: "Jus d’ananas+Gingembre", prix: "1200 FCFA", image: img3 },
    { id: 10, nom: "Jus d’ananas+Gingembre", prix: "1200 FCFA", image: img1 },
    { id: 11, nom: "Jus d’ananas+Gingembre", prix: "1100 FCFA", image: img2 },
    { id: 12, nom: "Jus d’ananas+Gingembre", prix: "1100 FCFA", image: img3 },
    { id: 13, nom: "Jus d’ananas+Gingembre", prix: "1350 FCFA", image: img1 },
    { id: 14, nom: "Jus d’ananas+Gingembre", prix: "1350 FCFA", image: img2 },
    { id: 15, nom: "Jus d’ananas+Gingembre", prix: "1500 FCFA", image: img3 },
    { id: 16, nom: "Jus d’ananas+Gingembre", prix: "1500 FCFA", image: img1 },
  ];

  return (
    <>
      {/* Section 1: Titre et présentation */}
      <section className="w-full flex flex-col md:flex-row justify-between items-center gap-8 px-6 sm:px-10 md:px-20 py-10 md:py-20 bg-[#2470171A]">
        {/* Bloc gauche */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left max-w-xl">
          <div className="relative mb-8">
            <h2 className="mb-6 font-extrabold text-[#247017] font-[Nunito] text-5xl sm:text-6xl md:text-7xl leading-none tracking-wider">
              Nos produits
            </h2>
            <img
              src={souligne}
              alt="soulignement"
              className="  absolute -bottom-1 left-0 w-full max-w-[450px] h-8 object-contain"
            />
          </div>

          <p className="italic mb-12 px-4 py-2 rounded text-[#247017] font-[Nunito] text-base sm:text-lg md:text-xl font-medium leading-tight tracking-wide max-w-md">
            Les jus et cocktails naturels : Une explosion de bienfaits pour
            votre santé
          </p>
        </div>

        {/* Bloc droit */}
        <div className="flex justify-center items-center mt-10 md:mt-0 w-full max-w-sm md:max-w-md lg:max-w-2xl">
          <img
            src={imageProduits}
            alt="Nos produits"
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* Section 2: Texte descriptif */}
      <section className="w-full py-6 px-4 bg-[linear-gradient(180deg,rgba(36,112,23,0.1)_0%,rgba(255,255,255,0.1)_100%)]">
        <p className="max-w-[1180px] mx-auto font-[Nunito] text-[20px] text-[#222222] text-center leading-[30px]">
          Découvrez nos saveurs uniques et explorez notre gamme de jus. Chez
          Festti de AS GREEN, nous transformons des fruits et légumes en
          boissons 100% pures, conçues pour revitaliser vos cellules et
          améliorer votre bien-être. Alliant plaisir et santé, nos aliments sont
          un choix de qualité.
        </p>
      </section>

      {/* Section 3: Cartes de catégories */}
      <section className="w-full py-12 px-4 ">
        <div className="max-w-[1352px] min-h-[170px] mx-auto p-4 border flex flex-wrap items-center justify-center gap-[30px]">
          {/* Carte 1: Bouton "Tous" */}
          <div className="relative w-[137px] h-[120px] !bg-white/40 rounded-[11px] border border-[#247017] flex items-center justify-center p-2">
            <img
              src={tousImage}
              alt="Tous les produits"
              className="w-[100px] h-[70px] mb-8 object-contain"
            />
            <button className="absolute bottom-2 w-[115px] h-[28px] flex items-center justify-center !bg-[#247017] text-white rounded-[10px] font-semibold font-[Nunito] hover:bg-green-800 transition-colors">
              Tous
            </button>
          </div>

          {/* Cartes 2, 3, 4: Images */}
          {cardImages.map((image, index) => (
            <div
              key={index}
              className="w-[137px] h-[120px] !bg-white/40 rounded-[11px] border border-[#247017] flex items-center justify-center p-2"
            >
              <img
                src={image}
                alt={`Catégorie de produit ${index + 1}`}
                className="w-[100px] h-[100px] object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Caractéristiques - Grille de produits */}
      <section className="w-screen h-full py-8 px-2  ">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
            {produits.map((produit) => (
              <div
                key={produit.id}
                className="bg-white rounded-[20px] shadow-md p-4 flex flex-col hover:shadow-lg transition-shadow"
              >
                {/* Image Area */}
                <div className="w-full h-[150px] bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src={produit.image}
                    alt={produit.nom}
                    className="h-full w-auto object-contain"
                  />
                </div>

                {/* Text Block */}
                <div className="text-left w-full px-2 mb-4 flex-grow">
                  <p className="text-[14px] font-medium text-[#1D1D1D] truncate">
                    {produit.nom}
                  </p>
                  <p className="text-[13px] text-gray-500 mb-1">
                    33 mL | sans sucre
                  </p>
                </div>

                {/* Price and Cart Icon */}
                <div className="flex justify-between items-center w-full px-2 mt-auto mb-4">
                  <p className="text-[15px] font-semibold text-[#1D1D1D]">
                    {produit.prix}
                  </p>
                  <button className="!bg-green-100 p-2 rounded-full hover:bg-green-200 transition">
                    <img
                      src={iconPanier}
                      alt="Ajouter au panier"
                      className="w-6 h-6"
                    />
                  </button>
                </div>
                {/* Bouton Payer */}
                <button className="w-full h-[39px] !bg-[#247017] text-white rounded-[10px] font-semibold font-[Nunito] hover:bg-green-800 transition-colors px-[30px] py-[10px]">
                  Payer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
