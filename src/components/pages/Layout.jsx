import React from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="bg-gradient-to-b from-[#2470171A] to-[#45D62C00] min-h-screen">
      {/* Ici, vous pourrez ajouter votre Navbar */}
      <Outlet /> {/* C'est ici que le contenu de vos pages s'affichera */}
      {/* Et ici, votre Footer */}
    </div>
  );
};

export default Layout;
