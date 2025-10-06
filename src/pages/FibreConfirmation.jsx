import React, { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { Link, useLocation } from "react-router-dom";

const FibreConfirmationPage = () => {
  const { state } = useLocation();
  const commande = state?.commande; // ✅ données envoyées depuis "Commander"

  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-green-200 relative overflow-hidden">
      {/* 🎉 Confettis */}
      <Confetti width={dimensions.width} height={dimensions.height} numberOfPieces={200} />

      {/* ✅ Carte centrale */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
        className="bg-white rounded-3xl p-10 shadow-xl flex flex-col items-center z-10 max-w-md"
      >
        {/* ✅ Icône check animé */}
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
          <CheckCircle className="text-green-500 w-24 h-24 mb-4" />
        </motion.div>

        {/* ✅ Titre */}
        <h1 className="text-3xl font-bold mb-2 text-green-700">Confirmation réussie !</h1>
        <p className="text-gray-700 mb-6 text-center">
          Votre commande a été enregistrée avec succès.
        </p>

        {/* ✅ Détails commande */}
        {commande && (
          <div className="bg-green-50 p-5 rounded-xl mb-6 text-center shadow-inner w-full">
            <p><strong>Nom :</strong> {commande.nom}</p>
            <p><strong>Adresse :</strong> {commande.adresse}</p>
            <p><strong>Fibre choisie :</strong> {commande.offre}</p>
            <p><strong>Prix :</strong> {commande.prix} Dh/mois</p>
          </div>
        )}

        {/* ✅ Bouton retour */}
        <Link
          to="/fibres"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-semibold transition transform hover:scale-105"
        >
          Retour aux offres Fibre
        </Link>
      </motion.div>
    </div>
  );
};

export default FibreConfirmationPage;
