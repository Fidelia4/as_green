import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import Footer from "../common/Footer";

const Layout = () => {
  return (
    // Utilisation de flex-col pour que le footer se place en bas
    <div className="flex flex-col min-h-screen bg-[#F7FAEF] overflow-x-hidden">
      <Header />
      {/* flex-grow permet au contenu principal de prendre toute la place disponible */}
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
