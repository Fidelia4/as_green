import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import imgdfooter from "../../assets/imgdfooter.png";
import imggfooter from "../../assets/imggfooter.png";

const Footer = () => {
  return (
    <footer className="w-screen bg-gradient-to-b from-[#789103] to-[#247017] text-white p-5 flex justify-around items-center flex-wrap">
      <div className="text-sm">
        <img src={imgdfooter} alt="AsGreen Logo" className="h-[50px] mb-2.5" />
        <h3>AsGreen's headquarter</h3>
        <p>
          <strong>Siège social d'asgreen</strong>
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
      <div className="text-sm">
        <h3>Nos réseaux</h3>
        <div className="flex gap-2.5 mt-2">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
          >
            <FaFacebookF size={24} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white" 
          >
            <FaInstagram size={24} />
          </a>
        </div>
      </div>
      <div className="text-sm">
        <h3>Mention légal</h3>
        <ul className="list-none p-0">
          <li>
            <a href="#conditions" className="!text-white underline">
              Politiques de confidentialité
            </a>
          </li>
          <li>
            <a href="#conditions" className="!text-white underline">
              Conditions générales
            </a>
          </li>
          <li>
            <a href="#about" className="!text-white underline">
              About Us
            </a>
          </li>
        </ul>
      </div>
      <div className="hidden md:block">
        <img
         
          src={imggfooter}
          alt="AsGreen Products"
          className="h-[150px]"
        />
      </div>
      <p className="text-center w-full mt-5 text-xs">
        © 2023 ASGREEN® All Rights Reserved. Designed by Nyit expertise.
      </p>
    </footer>
  );
};

export default Footer;
