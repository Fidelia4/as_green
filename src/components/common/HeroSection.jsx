import festiLogo from "../../assets/images/festi.png";
import pourcentageIcon from "../../assets/images/pourcentage.svg";
import panierImg from "../../assets/images/panier.svg";
import ananahero from "../../assets/images/ananahero.png";
import ananahero1 from "../../assets/images/ananahero1.png";
import troisVector from "../../assets/troisvector.png";
import feuilleImg from "../../assets/feuille.png";

export default function HeroSection() {
  return (
    <section className="w-full bg-[#2470171A] mx-auto align-middle relative mt-20">
      <div className="flex max-w-7xl mx-auto px-6 py-10 flex-col-reverse md:flex-row items-center justify-between sm:px-6 md:px-12  min-h-[420px] sm:py-10 relative">
        {/* Partie gauche */}

        <div className="flex flex-col gap-5 w-full md:max-w-lg z-10">
          <p className="text-[#247017] text-[32px] font-[Nunito] italic leading-none tracking-[.05em]">
            Savourer la fraîcheur avec
          </p>
          <img
            src={festiLogo}
            alt="Festti Logo"
            className="w-34 sm:w-28 md:w-42 mb-2"
          />
          <div className="flex flex-col gap-5 text[14px] sm:text-sm ">
            <h1 className="text-[#247017] font-bold text-xl sm:text-3xl lg:text-4xl leading-tight font-[Nunito] italic">
              Les jus et cocktails naturels:
              <br />
              <span className="font-bold text-[#247017] italic">
                Une explosion de bienfaits
                <br />
                pour la santé
              </span>
            </h1>
            <a
              href="#produits"
              className="bg-[#247017] !text-white text-base sm:text-lg px-6 py-3 rounded-lg w-fit hover:bg-[#2e6b2c] transition font-[Nunito] flex items-center gap-3"
            >
              <span>Découvrir nos produits</span>
              <img src={troisVector} alt="flèches" className="h-5 w-auto" />
            </a>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <img
              src={pourcentageIcon}
              alt="100% Naturel Icon"
              className="w-16 sm:w-20 "
            />
            <span className="text-[#247017] italic  tracking-wide text-sm sm:text-base font-[Nunito]">
              GOUT ET QUALITÉ NATURELS
            </span>
          </div>
        </div>
        {/* Partie droite: Panier */}
        <div className="flex flex-1 md:w-auto justify-center items-center mb-8 md:mb-0">
          <img
            src={panierImg}
            alt="Panier produits Festti"
            className="w-full max-w-[280px] sm:max-w-[350px] md:max-w-[480px] object-contain transition-all duration-300"
          />
        </div>
        {/* Décorations en absolute ici si besoin */}
      </div>
      <img
        src={ananahero}
        alt="Décoration ananas"
        className="absolute top-1/6 -right-10 h-auto w-32 sm:w-40 md:w-52 lg:w-60 -translate-x-4 -translate-y-4 sm:-translate-x-6 sm:-translate-y-6 pointer-events-none select-none opacity-70 z-0"
      />

      <img
        src={ananahero1}
        alt="Décoration ananas"
        className="absolute top-3/4 left-8 h-auto w-24 sm:w-32 md:w-40 lg:w-48 -translate-x-4 -translate-y-4 sm:-translate-x-6 sm:-translate-y-6 pointer-events-none select-none opacity-70 z-0"
      />

      <img
        src={feuilleImg}
        alt="Décoration feuille"
        className="absolute top-3/4 right-8 h-auto w-24 sm:w-32 md:w-40 lg:w-48 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6 pointer-events-none select-none opacity-70 z-0"
      />
    </section>
  );
}
