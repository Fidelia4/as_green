import React from "react";
import beforefooter from "../../assets/beforefooter.png";
import instagram from "../../assets/Instagramme.png";
import facebook from "../../assets/facebook.png";
import cartemap from "../../assets/cartemap.png";

export default function Contact() {
  return (
    <section
      id="contact"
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
  );
}
