import React from "react";
import imgdfooter from "../../assets/imgdfooter.png";
import imggfooter from "../../assets/imggfooter.png";
import facebook from "../../assets/facebook.png";
import instagram from "../../assets/Instagramme.png";

const Footer = () => {
  return (
    <footer className="w-screen  bg-gradient-to-b from-[#789103] to-[#247017] text-white p-5 flex justify-around items-center flex-wrap">
       <img src={imgdfooter} alt="AsGreen Logo" className="h-[50px] mb-2.5 " />
      <div className="text-sm mt-10">
        <p>
          <h3>Siège social d'asgreen</h3>
          <br />
          Tel: +1 617 894 9352
          <br />
          Tel: +229 01 95 81 22 29
          <br />
          E-mail: asgreennature@gmail.com
          <br />
          Maison AMOUSSOU Évariste, godomey,
          <br />
          Ab-Calavi
        </p>
      </div>
      <div className="text-sm mb-4">
        <h3>Nos réseaux</h3>
        <div className="flex flex-col gap-3 mt-2">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 !text-white"
          >
            <img src={facebook} alt="Facebook" className="w-6 h-6 " />
            <span>Facebook</span>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 !text-white"
          >
            <img src={instagram} alt="Instagram" className="w-6 h-6 !text-white" />
            <span>Instagram</span>
          </a>
        </div>
      </div>
      <div className="text-sm mb-8 ">
        <h3>Mention légal</h3>
        <ul className="list-none p-0">
          <li>
            <a href="#conditions" className="!text-white underline ">
              Politiques de confidentialité
            </a>
          </li>
          <li>
            <a href="#conditions" className="!text-white underline">
              Conditions générales
            </a>
          </li>
          <li>
            <a href="#/Apropos" className="!text-white underline">
              About Us
            </a>
          </li>
        </ul>
      </div>
      <div className="hidden md:block">
        <img
          src={imggfooter}
          alt="AsGreen Products"
          className="h-[220px] -mb-18"
        />
      </div>
      <p className="text-center w-full mt-5 text-xs">
        © 2023 ASGREEN® All Rights Reserved. Designed by Nyit expertise.
      </p>
    </footer>
  );
};

export default Footer;
