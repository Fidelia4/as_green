import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Connexion from "./components/login/Connexion";
import Inscription from "./components/login/Inscription";
import Accueil from "./components/pages/Acceuil";
import Panier from "./components/pages/Panier";
import Layout from "./components/pages/Layout";
import Footer from "./components/common/Footer";
import Details from "./components/pages/Details";
import NosProduits from "./components/pages/NosProduits";
import Apropos from "./components/pages/Apropos";

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes avec Header et Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/details" element={<Details />} />
          <Route path="/nosproduits" element={<NosProduits />} />
          <Route path="/apropos" element={<Apropos />} />
        </Route>
        {/* Routes sans Header et Footer */}
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
      </Routes>
    </Router>
  );
}

export default App;
