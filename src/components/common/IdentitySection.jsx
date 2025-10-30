import deuxAnanasImg from "../../assets/images/deuxananas.png";
import souligneImg from "../../assets/souligne.png";

export default function IdentitySection() {
  return (
    <section className="relative bg-[linear-gradient(180deg,rgba(36,112,23,0.1)0%,rgba(36,112,23,0)100%)] text-[#255135] w-full mx-auto px-6 py-10 font-[Nunito]">
      {/* Ananas décoratif coin haut gauche */}
      {/* <img
        src="./src/assets/images/panier.svg"
        alt="Décoration ananas"
        className="absolute top-0 left-0 w-20 -translate-x-6 -translate-y-6 pointer-events-none select-none opacity-70"
      /> */}

      {/* Contenu texte principal */}
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-[#2470171A] rounded-xl overflow-hidden">
          {/* Ligne verte décorative en haut */}

          <div className="flex flex-col sm:flex-row items-center sm:items-start p-6 sm:p-8">
            {/* Section texte */}
            <section className="flex-1 text-center sm:text-left mt-8">
              <div className="flex flex-row items-center gap-4 mb-2">
                <h2 className="text-lg sm:text-xl font-semibold  text-[#247017] whitespace-nowrap">
                  Notre identité
                </h2>

                <div className="w-full h-[3px] bg-[#247017]"></div>
              </div>

              <p className="text-sm font-[Nunito] sm:text-base leading-relaxed  text-gray-700">
                “ Nous somme spécialisée dans la transformation des fruits et
                légumes en jus et Cocktails 100% purs et propose de différentes
                gammes pour revitaliser les cellules, booster le bien être au
                quotidien. Avec engagement qualité, la marque{" "}
                <span className="font-bold !text-[#FF383C]">festti</span> de{" "}
                <span className="font-bold text-[#247017]">AS GREEN</span>{" "}
                s’impose parmi les alicaments alliant plaisir, gout, et
                bienfaits pour la santé.
              </p>
            </section>

            {/* Section image */}
            <section className="flex-shrink-0">
              <img
                src={deuxAnanasImg}
                alt="Ananas décoratifs"
                className="w-20  md:w-36 h-auto  object-contain"
              />
            </section>
          </div>
        </div>
      </div>

      {/*<h3 className="text-xl font-bold mb-4 text-[#247017]">AS GREEN ? c’est l’excellence du naturel !</h3>*/}

      <div className="text-center my-6">
        <h3 className="text-[#247017] font-extrabold text-2xl sm:text-2xl md:text-2xl leading-none tracking-[.05em]">
          AS GREEN ? c’est l’excellence du naturel !
        </h3>
        <img
          src={souligneImg}
          alt="Soulignement décoratif"
          className="mx-auto w-[200px] sm:w-[220px] md:w-[540px] object-contain"
        />
      </div>
      <div className="max-w-2xl mx-auto text-center">
        <p className="max-w-6xl font-[Nunito] mx-auto text-sm sm:mx-0">
          Nous aspirons à devenir à l’horizon 2030 le leader dans le secteur des
          boissons naturelles, en créant un impact positif sur la santé des
          consommateurs et en établissant un modèle de commerce équitable qui
          valorise et respecte chaque acteur de notre chaîne
          d’approvisionnement.
        </p>
      </div>

      {/* Ananas décoratif coin bas droite */}
      {/* <img
        src="./src/assets/images/panier.svg"
        alt="Décoration ananas"
        className="absolute bottom-0 right-0 w-28 translate-x-12 translate-y-10 pointer-events-none select-none opacity-70"
      /> */}
    </section>
  );
}
