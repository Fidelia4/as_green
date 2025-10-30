import deuxananaspain from "../../assets/deuxananaspain.png";
import dyna from "../../assets/dyna.png";
import misme from "../../assets/misme.png";
import dynamisme from "../../assets/dynamisme.png";
import ananacoupe from "/src/assets/ananacoupe.png";

export default function Dynamisme() {
  return (
    <section className="relative w-full bg-[#7891031A] px-6 lg:px-20 py-10 flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-12">
      {/* Image décorative en haut à droite */}
      <img
        src={deuxananaspain}
        alt="Ananas décoratif"
        className="absolute bottom-0 right-0 w-24 sm:w-28 h-auto pointer-events-none"
      />

      {/* Partie gauche : Texte */}
      <div className="relative w-full lg:w-[615px] flex flex-col text-[#222222] p-4 lg:p-6 rounded-lg overflow-hidden">
        <img
          src={ananacoupe}
          alt="Ananas en fond"
          className="absolute bottom-0 left-2/3 -translate-x-1/2 w-1/4 max-w-xs sm:max-w-sm h-auto z-0"
        />
        <div className="relative z-10">
          <div className="max-w-full sm:max-w-[550px] mt-4 sm:mt-8 mx-auto sm:mx-0">
            <div className="w-full h-[8px] sm:h-[10px] bg-[#789103]"></div>
            <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-wider text-[#789103] my-2 sm:ml-0 text-center sm:text-left">
              Dynamisme du cluster
            </h2>
            <div className="w-full h-[8px] sm:h-[10px] bg-[#789103]"></div>
          </div>
          <p className="leading-6 sm:leading-[30px] font-[Nunito] text-[14px] sm:text-[15px] mt-4 sm:mt-5 text-center sm:text-left">
            Le cluster AS GREEN, basé à Allada, regroupe près de 700 producteurs
            dont 80 femmes unis autour d’une même ambition : valoriser l’ananas
            béninois et tout types de fruits et légumes tropicaux en jus,
            cocktails et autres produits dérivés pour revitaliser les cellules
            et booster le bien être au quotidien de ses consommateurs.
            <br />
            <br />
            Dynamique et innovant, AS GREEN est au cœur d'un réseau de commerce
            équitable qui valorise chaque acteur de la chaîne
            d'approvisionnement afin d'offrir des produits compétitifs, sains et
            répondant aux attentes du marché local et international.
            <br />
            <br />
            Notre engagement se résume dans notre Slogan « AS GREEN – Consommez
            Nature, Vivez Santé» 🌿🍍.
          </p>
        </div>
      </div>

      {/* Partie droite : Images */}
      <div className="w-full lg:w-auto flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <img
            src={dyna}
            alt="Dynamisme"
            className="w-full sm:w-[195px] h-auto sm:h-[220px] rounded-lg object-cover"
          />
          <img
            src={misme}
            alt="Misme"
            className="w-full sm:w-[195px] h-auto sm:h-[220px] rounded-lg object-cover"
          />
        </div>
        <img
          src={dynamisme}
          alt="Cluster Dynamisme"
          className="w-full h-auto sm:h-[220px] rounded-lg object-cover mt-2"
        />
      </div>
    </section>
  );
}
