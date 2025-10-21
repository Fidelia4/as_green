import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import Footer from "../common/Footer";
import LoginModal from "../login/LoginModal";

const Layout = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleOpenLoginModal = () => setShowLoginModal(true);
  const handleCloseLoginModal = () => setShowLoginModal(false);

  return (
    // Utilisation de flex-col pour que le footer se place en bas
    <div className="flex flex-col min-h-screen bg-[#F7FAEF] overflow-x-hidden">
      <Header onProfileClick={handleOpenLoginModal} />
      {/* flex-grow permet au contenu principal de prendre toute la place disponible */}
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Le modal est ici, au-dessus de tout le reste */}
      <LoginModal showModal={showLoginModal} onClose={handleCloseLoginModal} />
    </div>
  );
};

export default Layout;
