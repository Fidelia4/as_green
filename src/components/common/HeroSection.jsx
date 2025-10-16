export default function HeroSection() {
  return (
    <section className="w-full bg-[#2470171A] mx-auto align-middle relative">
      <div className="flex max-w-7xl mx-auto px-6 py-10 flex-col-reverse md:flex-row items-center justify-between sm:px-6 md:px-12  min-h-[420px] sm:py-10 relative">
        {/* Partie gauche */}
        <div className="flex flex-col gap-5 w-full md:max-w-lg z-10">
          <p className="text-[#247017] text-base font-[Nunito]">
            Savourer la fraîcheur avec
          </p>
          <img
            src="./src/assets/images/festi.png"
            alt="Festti Logo"
            className="w-16 sm:w-24 md:w-28 lg:w-32 mb-2"
          />
          <h1 className="text-[#247017] font-bold text-2xl sm:text-2xl md:text-2xl lg:text-4xl leading-snug font-[Nunito]">
            Les jus et cocktails naturels :<br />
            <span className="font-bold text-[#247017]">
              Une explosion de bienfaits
              <br />
              pour la santé
            </span>
          </h1>
          <a
            href="#produits"
            className="bg-[#247017] text-white text-base sm:text-lg px-6 sm:px-8 py-2 sm:py-3 rounded-full w-fit hover:bg-[#2e6b2c] transition font-[Nunito]"
          >
            Découvrir nos produits
          </a>
          <div className="flex items-center gap-3 mt-2">
            <img
              src="./src/assets/images/pourcentage.svg"
              alt="100% Naturel"
              className="w-10 sm:w-14 md:w-16 lg:w-20"
            />
            <span className="text-[#247017] font-semibold tracking-wide text-base font-[Nunito]">
              GOUT ET QUALITÉ NATURELS
            </span>
          </div>
        </div>
        {/* Partie droite: Panier */}
        <div className="flex flex-1 md:w-auto justify-center items-center mb-8 md:mb-0">
          <img
            src="./src/assets/images/panier.svg"
            alt="Panier produits Festti"
            className="w-[100vw] max-w-[550px] min-w-[320px] sm:w-[93%] md:max-w-[515px] md:min-w-[380px] object-contain transition-all duration-300"
          />
        </div>
        {/* Décorations en absolute ici si besoin */}
      </div>
      <img
        src="./src/assets/images/ananahero.png"
        alt="Décoration ananas"
        className="absolute top-1/6 -right-10 h-auto w-32 sm:w-40 md:w-52 lg:w-60 xl:w-72 2xl:w-80 -translate-x-4 -translate-y-4 sm:-translate-x-6 sm:-translate-y-6 pointer-events-none select-none opacity-70 z-0"
      />

      <img
        src="./src/assets/images/ananahero1.png"
        alt="Décoration ananas"
        className="absolute top-1/2 -left-0 h-auto w-24 sm:w-32 md:w-40 lg:w-50 xl:w-60 2xl:w-70 -translate-x-4 -translate-y-4 sm:-translate-x-6 sm:-translate-y-6 pointer-events-none select-none opacity-70 z-0"
      />
    </section>
  );
}
