import React from "react";
import HeroSection from "../common/HeroSection";
import IdentitySection from "../common/IdentitySection";
import JusCocktailSection from "../common/JusCocktailSection";
import Directrice from "../common/Directrice";
import Dynamisme from "../common/Dynamisme";
import Certification from "../common/Certification";
import Header from "../common/Header";
import Contact from "../common/Contact";

const Accueil = () => {
  return (
    <div className="bg-[#F7FAEF] h-screen w-screen flex flex-col items-center overflow-x-hidden">
      <Header />
      {/* Intro Hero */}
      <HeroSection />
      <IdentitySection />
      <JusCocktailSection />
      <Directrice />
      <Dynamisme />
      <Certification />
      <Contact />
      {/* Vous pouvez ajouter d'autres sections ici */}
    </div>
  );
};

export default Accueil;
