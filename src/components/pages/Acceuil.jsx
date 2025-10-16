import React from "react";
import HeroSection from "../common/HeroSection";
import IdentitySection from "../common/IdentitySection";
import JusCocktailSection from "../common/JusCocktailSection";
import Header from "../common/Header";

const Accueil = () => {
  return (
    <div className="bg-[#F7FAEF] min-h-screen w-full flex flex-col items-center overflow-x-hidden">
      <Header />
      {/* Intro Hero */}
      <HeroSection />
      <IdentitySection />
      <JusCocktailSection />

      {/* Vous pouvez ajouter d'autres sections ici */}
    </div>
  );
};

export default Accueil;
