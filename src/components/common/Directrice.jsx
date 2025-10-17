import acteur from "/src/assets/acteur.png";
import feuilleComplet from "/src/assets/feuillecomplet.png";

export default function Directrice() {
  return (
    <div className="w-full py-10 px-4 sm:px-10 lg:px-20 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20 relative">
      {/* Image de fond */}
      <img
        src={feuilleComplet}
        alt="Décoration feuille"
        className="absolute bottom-15 left-2/3 -translate-x-1/2 w-1/5 max-w-xl h-auto  z-0"
      />

      {/* Image de la directrice */}
      <div className="relative w-full max-w-[400px] z-10">
        <img src={acteur} alt="Directrice" className="w-full rounded-lg" />
        <div className="absolute bottom-4 mb-2 left-0 right-0 text-center text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.6)]">
          <p className="font-bold text-lg sm:text-xl lg:text-2xl">
            KOUGBLA Clémence
          </p>
          <p className="text-sm lg:text-base">
            (Directrice Exécutive d'AS.Green)
          </p>
        </div>
      </div>

      {/* Texte "Mots du DG" */}
      <div className="text-left text-[#222222] max-w-[615px] z-10">
        <h2 className="font-[Nunito] font-extrabold text-3xl lg:text-[41px] mb-4">
          Mots du DG
        </h2>
        <p className="font-[Nunito] text-sm lg:text-base">
          AS GREEN trouve ses racines dans la passion de sa fondatrice, Madame
          KOUGBLA Clémence, pour les produits naturels. <br /> <br />
          Installée dans la commune d’Allada, AS GREEN se distingue par sa
          variété de jus et cocktails à base d'ananas 100% nature pour le bien
          être des consommateurs conditionner dans diffèrent emballage et aussi
          atténuer les pertes poste récolte des producteurs.
        </p>
      </div>
    </div>
  );
}
