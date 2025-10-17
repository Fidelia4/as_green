import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// --- Images principales ---
import apropos from "/src/assets/apropos.png";
import membres from "/src/assets/membres.png";
import mission from "/src/assets/mission.png";
import vision from "/src/assets/vision.png";
import valeur from "/src/assets/valeur.png";
import iconemission from "/src/assets/iconemission.png";
import acteur from "/src/assets/acteur.png";
import galerie1 from "/src/assets/galerie1.png";
import galerie2 from "/src/assets/galerie2.png";
import galerie3 from "/src/assets/galerie3.png";
import galerie4 from "/src/assets/galerie4.png";
import usine from "/src/assets/usine.png";
import iconcertification from "/src/assets/iconcertification.png";
import remercier from "/src/assets/remercier.png";

// --- Images pour la section Dynamisme ---
import dyna from "/src/assets/dyna.png";
import misme from "/src/assets/misme.png";
import dynamisme from "/src/assets/dynamisme.png";
import cartemap from "/src/assets/cartemap.png";
import ananacoupe from "/src/assets/ananacoupe.png";
import beforefooter from "/src/assets/beforefooter.png";
import instagram from "/src/assets/Instagramme.png";
import facebook from "/src/assets/facebook.png";

export default function Apropos() {
  const galleryRef = useRef(null);

  const handleScroll = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = direction === "left" ? -446 : 446; // 430px (width) + 16px (gap)
      galleryRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const certificationsData = [
    {
      icon: iconcertification,
      title: "Certification AMM",
      description:
        "La \"certification AMM \" fait référence à une Autorisation de Mise sur le Marché (AMM), qui est une certification délivrée pour permettre la commercialisation d'un produit, comme un médicament ou d'autres produits, après une évaluation favorable de son rapport bénéfice/risque et de sa qualité.",
    },
    {
      icon: iconcertification,
      title: "Certification ABSSA",
      description:
        "La ”certification ABSSA” est un certificat délivré par l'Agence Béninoise de Sécurité Sanitaire des Aliments (ABSSA) qui atteste de la conformité d'un produit agroalimentaire aux normes de sécurité sanitaire en vigueur au Bénin. Elle garantit que le produit est sain, de qualité, et répond aux standards de sécurité.",
    },
    {
      icon: iconcertification,
      title: "Certification BIO pour les producteurs du cluster As.green ",
      description:
        'La certification "BIO" pour un producteur signifie que son exploitation et ses produits respectent des normes strictes d\'agriculture biologique établies par les règlements européens et/ou nationaux, excluant les produits chimiques de synthèse et les OGM.',
    },

    {
      icon: iconcertification,
      title: "Certification HACCP",
      description:
        "La ”certification HACCP” (Hazard Analysis and Critical Control Points) est un système de management de la sécurité des aliments qui identifie, évalue et maîtrise les dangers physiques, chimiques et biologiques liés à la production alimentaire, garantissant ainsi la sécurité des consommateurs.",
    },
    {
      icon: iconcertification,
      title: "GLOBALG.A.P ",
      description:
        "La certification GLOBALG.A.P. atteste que les pratiques agricoles d'une ferme sont sûres et durables, en se concentrant sur la sécurité alimentaire et le respect de l'environnement, des coûts et de la traçabilité du produit, du champ à l'assiette.",
    },
    {
      icon: remercier,
      title: "Remerciements",
      description:
        "Grâce à nos agréments UEMOA et CEDEAO, nos services sont reconnus à l’échelle régionale, ce qui nous autorise à opérer légalement dans tous les pays membres de l’UEMOA et à bénéficier du schéma de libéralisation des échanges de la CEDEAO.",
    },
  ];

  return (
    <div className="w-screen h-screen bg-white flex flex-col items-center overflow-x-hidden">
      {/* =========================== SECTION 1 : A PROPOS ============================ */}
      <div className="flex justify-center  px-4 sm:px-10 md:px-20 bg-[#FFFFFF]">
        <div className="relative w-screen  overflow-hidden">
          <img
            src={apropos}
            alt="A propos"
            className="w-screen  h-full  object-cover"
          />
          <div className="absolute  inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-8">
            <div className="bg-white/50 rounded-lg p-6 sm:p-8 md:p-10">
              <h1 className="font-[Nunito] font-bold italic text-4xl sm:text-5xl md:text-[60px] text-[#ffffff] mb-6">
                Bienvenue chez AS.GREEN
              </h1>
              <p className="font-[Nunito] text-base sm:text-lg md:text-[20px] text-[#ffffff] max-w-4xl leading-tight md:leading-normal">
                AS GREEN SARL est une entreprise agroalimentaire Béninoise
                implantée dans la commune <br /> d’ALLADA et qui valorise
                l’ananas pain de sucre et légumes en jus, cocktails, pâte
                concentrée frais et <br /> séché moulé sous la marque FESTTI
                avec une certification HACCP et la certification BIO en cours.
                <br />
                Elle est en étroite collaboration avec des producteurs certifiés
                GLOBAL GAP et BIO pour une bonne <br /> traçabilité. FESTTI
                c’est : « Goutez Nature, Vivez Santé »
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================ SECTION 2 : HISTOIRE ============================ */}
      <div className="w-full bg-gradient-to-b from-[#24701733]  to-transparent pb-20 px-20 flex flex-col gap-20">
        <div className="flex flex-col items-center lg:items-start gap-12">
          <div className="flex flex-col lg:flex-row items-start gap-10">
            {/* L'image est maintenant à gauche et le texte est superposé dessus */}
            <div className="relative w-full max-w-[600px]">
              <img
                src={membres}
                alt="Membres"
                className=" rounded-lg object-cover w-full mt-4"
              />

              {/* Bloc texte poussé beaucoup à droite */}
              <div className="absolute inset-0  flex items-center justify-end  mt-42">
                <div className="text-white p-4 md:w-3/4   rounded-lg relative right-[-350px] mb-12">
                  <h2 className="font-[Nunito] font-bold text-3xl md:text-3xl text-[#222222] mb-4 mt-2">
                    Une histoire courte
                  </h2>
                  <p className="font-[Nunito] text-[15px] leading-[22px] tracking-[.02em] text-[#222222]   max-w-[1208px] ">
                    L’usine AS GREEN se consacre à la production de jus d’ananas
                    conditionné en canette et en bouteille. Elle prévoit
                    l’installation d’une ligne complète de production d’une
                    capacité de deux tonnes d’ananas par heure. Cette ligne
                    comprend: <br /> • Ligne de traitement des fruits (lavage,
                    découpe, extraction, pasteurisation). <br /> • Ligne de
                    conditionnement (remplissage, sertissage, étiquetage) <br />
                    • Equipements auxiliaires (stérilisation, nettoyage CIP, air
                    comprimé, contrôle qualité). <br /> <br /> L’objectif
                    stratégique de l’usine est de produire un jus de qualité
                    supérieure, conforme aux standards internationaux, pour
                    approvisionner aussi bien le marché local que l’exportation
                    vers la sous-région.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="font-[Nunito] text-[15px] leading-[22px] tracking-[.02em] text-[#222222] p-2 rounded-lg max-w-[1208px]">
            Fondée en 2010 entant qu’établissement, s’est convertie en Sarl en
            2016, Ayant son siège à Abomey Calavi AS GREEN a délocalisée son
            site de production sur ALLADA sur un domaine de plus d’un hectare,
            dans la zone productrice d’ananas, avec une unité de production
            industrielle respectant les normes internationales, elle se
            distingue par ses jus et cocktails à base d’ananas (Ananas
            gingembre, Menthe, petit-cola, papaye, mangue, pastèque…). Elle est
            sur le marché locale à 30% et régional à 70% dans les pays tel que
            le Burkina Faso, le Mali, le Sénégal et la Côte d’ivoire, avec une
            autorisation de mise sur le marché ABSSA, Une certification HACCP,
            des agréments UEMOA/CEDEAO, La société est actuellement dans le
            processus d’obtention de NAFDAC pour le gros marché nigérian. Avec
            le model cluster AS GREEN est un réseau collaborant avec 250
            producteurs d’ananas, qui nous fournissent chaque année 700 tonnes
            de fruits frais, générant ainsi 1000 emplois indirects dans la
            filière. Ce cluster collaboratif garantit une traçabilité parfaite
            du champ au consommateur, optimise les coûts et assure une qualité
            constante.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-5 ">
          <div className="w-[578px] bg-[#7891031A] rounded-lg p-5 text-[#222222] ">
            <p className="font-[Nunito] text-[15px] ">
              FESTTI: un jus d'ananas authentique élaboré de manière saine à
              partir de la variété Pain de sucre et conditionné en formats
              canettes (320 ml), bouteilles (30 cl) et poches (de 1 à 25 L) pour
              les professionnels de l'hôtellerie et de la restauration. Il se
              distingue par sa formulation 100% naturels et révèle un profil
              sensoriel unique alliant douceur intense, arômes tropicaux
              délicats et fraîcheur remarquable.
            </p>
          </div>

          <div className="w-[713px] bg-[#7891031A] rounded-lg p-6 text-[#222222]">
            <p className="font-[Nunito] text-[15px]">
              AS GREEN valorise l’ananas béninois à travers d’autres créations
              uniques et savoureuses : <br /> • La pâte concentrée d’ananas
              frais, spécialement conçue comme base idéale pour smoothies,
              milkshakes et desserts fruités. De part sa texture offre une
              explosion de fraîcheur et de naturalité à travers chaque
              composition. <br /> • L’ananas séché moulé simple et aux essences
              de légumes, un concentré de saveurs tropicales, pratique et
              nutritif. Parfait pour les sportifs, les pâtisseries et crèmeries
              . Ce produit naturel et aromatisé offre une collation saine et
              exotique.
            </p>
          </div>
        </div>
      </div>

      {/* =========================== SECTION 3 : MISSION / VISION / VALEURS ============================ */}
      <div className="w-full mb-2 py-6 px-10 flex flex-col !lg:flex-row justify-between items-center gap-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <img
            src={mission}
            alt="Mission"
            className="rounded-lg w-[380px] h-[380px]"
          />

          <img
            src={vision}
            alt="Vision"
            className="rounded-lg w-[380px] h-[380px]"
          />
          <img
            src={valeur}
            alt="Valeur"
            className="rounded-lg w-[380px] h-[380px]"
          />
        </div>
      </div>

      {/* ============================ SECTION 4 : MOT DU DG ============================ */}
      <div className="w-full py-10 px-20 flex flex-col lg:flex-row items-center justify-center gap-10">
        <div className="relative w-[400px]">
          <img src={acteur} alt="Acteur" className="w-full rounded-lg" />
          <div className="absolute bottom-4 mb-2 left-0 right-0 text-center text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
            <p className="font-bold text-[24px]">KOUGBLA Clémence</p>
            <p className="text-[15px]">(Directrice Exécutif d'AS.Green)</p>
          </div>
        </div>

        <div className="text-left text-[#222222] w-[615px]">
          <h2 className="font-[Nunito] font-extrabold text-[41px] mb-4">
            Mots du DG
          </h2>
          <p className="font-[Nunito] text-[15px]">
            AS GREEN trouve ses racines dans la passion de sa fondatrice, Madame
            KOUGBLA Clémence, pour les produits naturels. <br /> <br />
            Installée dans la commune d’Allada, AS GREEN se distingue par sa
            variété de jus et cocktails à base d'ananas 100% nature pour le bien
            être des consommateurs conditionner dans diffèrent emballage et
            aussi atténuer les pertes poste récolte des producteurs.
          </p>
        </div>
      </div>

      {/* ========================== SECTION 5 : GALERIE ============================ */}
      <div className="w-full bg-[#7891031A] py-10 px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-left">
            <h2 className="text-[40px] font-semibold text-[#222222] leading-none tracking-wider mb-3 font-[Nunito]">
              Nos galeries
            </h2>
            <div className="w-[249px] h-[10px] !bg-[#789103]"></div>
          </div>

          <div className="relative flex items-center">
            <div ref={galleryRef} className="flex gap-6 overflow-x-hidden">
              {[
                galerie1,
                usine,
                galerie2,
                galerie1,
                galerie4,
                galerie3,

                galerie2,
              ].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Galerie ${i + 1}`}
                  className="w-[330px] h-[398px] rounded-lg object-cover flex-shrink-0"
                />
              ))}
            </div>
            <div className="absolute w-full flex justify-between px-4 pointer-events-none">
              <button
                onClick={() => handleScroll("left")}
                className="pointer-events-auto w-[48px] h-[48px] !bg-[#247017] !rounded-full flex items-center justify-center shadow-[0px_4px_4px_0px_#00000040] hover:bg-green-800 transition-colors"
              >
                <ChevronLeft className="w-8 h-8 text-white" strokeWidth={12} />
              </button>
              <button
                onClick={() => handleScroll("right")}
                className="pointer-events-auto w-[48px] h-[48px] !bg-[#247017] !rounded-full flex items-center justify-center shadow-[0px_4px_4px_0px_#00000040] hover:bg-green-800 transition-colors"
              >
                <ChevronRight className="w-8 h-8 text-white" strokeWidth={12} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================ SECTION 6 : CERTIFICATIONS ============================ */}
      <div className="w-full py-14 px-20">
        <h2 className="text-[41px] font-extrabold !text-[#789103] mb-10">
          Nos certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificationsData.map((cert, index) => (
            <div
              key={index}
              className="bg-[#78910333] rounded-lg p-6 flex flex-col justify-between h-[250px]"
            >
              <div className="flex items-center gap-4 ">
                <img src={cert.icon} alt="certification" className="w-[52px]" />
                <h3 className="font-[Nunito] text-[18px] font-extrabold text-[#789103] truncate">
                  {cert.title}
                </h3>
              </div>
              <p className="text-[15px] font-[Nunito] text-[#222222] leading-tight mb-12">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ============================ SECTION 7 : DYNAMISME DU CLUSTER (Texte et Images) ============================ */}
      <section className="w-full bg-[#7891031A] px-10 lg:px-20 py-10 flex flex-col lg:flex-row justify-center items-center gap-12">
        {/* Partie gauche : Texte */}
        <div className="relative w-full lg:w-[615px] flex flex-col text-[#222222] -mt-10 p-6 rounded-lg overflow-hidden">
          <img
            src={ananacoupe}
            alt="Ananas en fond"
            className="absolute bottom-15 left-2/3 -translate-x-1/2 w-1/5 max-w-xl h-auto  z-0"
          />
          <div className="relative z-10">
            <div className="max-w-fit mt-8">
              <div className="w-[550px] h-[10px] bg-[#789103]"></div>
              <h2 className="text-[38px] font-extrabold tracking-wider text-[#789103] my-2 ml-12">
                Dynamisme du cluster
              </h2>
              <div className="w-[550px] h-[10px] bg-[#789103]"></div>
            </div>
            <p className="leading-[30px] font-[Nunito] text-[15px] mt-5">
              Le cluster AS GREEN, basé à Allada, regroupe près de 700
              producteurs dont 80 femmes unis autour d’une même ambition :
              valoriser l’ananas béninois et tout types de fruits et légumes
              tropicaux en jus, cocktails et autres produits dérivés pour
              revitaliser les cellules et booster le bien être au quotidien de
              ses consommateurs.
              <br />
              <br />
              Dynamique et innovant, AS GREEN est au cœur d'un réseau de
              commerce équitable qui valorise chaque acteur de la chaîne
              d'approvisionnement afin d'offrir des produits compétitifs, sains
              et répondant aux attentes du marché local et international.
              <br />
              <br />
              Notre engagement se résume dans notre Slogan « AS GREEN –
              Consommez Nature, Vivez Santé» 🌿🍍.
            </p>
          </div>
        </div>

        {/* Partie droite : Images */}
        <div className="w-full lg:w-auto flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <img
              src={dyna}
              alt="Dynamisme"
              className="w-full sm:w-[192.5px] h-auto sm:h-[219.5px] rounded-lg border-b-[10px]  object-cover"
            />
            <img
              src={misme}
              alt="Misme"
              className="w-full sm:w-[192.5px] h-auto sm:h-[219.5px] rounded-lg border-b-[10px]  object-cover"
            />
          </div>
          <img
            src={dynamisme}
            alt="Cluster Dynamisme"
            className="w-full h-auto sm:h-[219.5px] rounded-lg border-b-[10px]  object-cover"
          />
        </div>
      </section>

      {/* ============================ SECTION 8 : CONTACT ET CARTE ============================ */}
      <section
        style={{
          backgroundImage: `url(${beforefooter})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="w-full px-10 lg:px-20 py-10 flex flex-col lg:flex-row justify-center gap-12 lg:gap-[82px]"
      >
        {/* Partie gauche */}
        <div className="w-full lg:w-[615px] flex flex-col gap-8 text-white">
          {/* Formulaire contact */}
          <div className="w-full bg-transparent flex flex-col gap-4 mt-10">
            <h3 className="font-[Nunito] !text-[40px] font-bold !text-[#434343] ">
              Nous contacter
            </h3>
            <p className="text-[16px] text-[#000000]  ">
              Une question, un besoin ? Notre équipe est à votre écoute.
            </p>

            <form className="flex flex-col gap-4 w-full max-w-[661px]">
              <input
                type="text"
                placeholder="Votre mail de réception"
                className="w-full h-[50px] px-5 rounded-lg border border-gray-400 bg-transparent text-[#434343] placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Numéro de téléphone"
                className="w-full h-[50px] px-5 rounded-lg border border-gray-400 bg-transparent text-[#434343]  placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Objet"
                className="w-full h-[50px] px-5 rounded-lg border border-gray-400 bg-transparent text-[#434343] placeholder-gray-400"
              />
              <textarea
                placeholder="Message"
                rows="4"
                className="w-full px-5 py-3 rounded-lg border border-gray-400 bg-transparent text-[#434343] placeholder-gray-400"
              ></textarea>
              <button
                type="submit"
                className="w-full h-[50px] !bg-[#247017] text-white rounded-lg font-semibold"
              >
                Envoyer
              </button>
            </form>

            <div className="flex gap-10 mt-5 ml-55 ">
              <img src={facebook} alt="Facebook" className="w-8 h-8" />
              <img src={instagram} alt="Instagram" className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Partie droite */}
        <div className="w-full lg:w-[661px] flex flex-col gap-6">
          <div className="w-full h-[568px] rounded-md overflow-hidden">
            <img
              src={cartemap}
              alt="Carte localisation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
