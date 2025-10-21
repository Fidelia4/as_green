import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Connexion from "./Connexion";

export default function LoginModal({ showModal, onClose }) {
  return (
    <AnimatePresence>
      {showModal && (
        <>
          {/* --- Fond semi-transparent --- */}
          <motion.div
            className="fixed inset-0  backdrop-blur-sm z-[9998]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* --- Contenu du modal --- */}
          <motion.div
            className="fixed top-1/2 left-1/2 z-[9999] transform -translate-x-1/2 -translate-y-1/2"
            initial={{ x: "100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100vw", opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 60 }}
          >
            <div className="relative">
              {/* Bouton de fermeture */}
              {/* <button
                onClick={onClose}
                className="absolute -top-3 -right-3 !bg-[#247017] text-white rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold z-10 hover:bg-green-800 transition-colors"
              >
                &times;
              </button> */}

              {/* Le composant de connexion */}
              <Connexion isModal={true} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
