import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FibrePage = () => {
  const [offresFibre, setOffresFibre] = useState([]);
  const navigate = useNavigate(); // ✅ hook navigation

  // Charger les données depuis le backend Spring Boot
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/fibres")
      .then((response) => setOffresFibre(response.data))
      .catch((error) =>
        console.error("Erreur lors de la récupération des fibres :", error)
      );
  }, []);

  // ✅ Fonction appelée quand on clique sur "Commander"
  const handleCommander = (offre) => {
    const commande = {
      nom: "Client Test", // ⚡ tu pourras remplacer par un vrai formulaire
      adresse: "Casablanca",
      offre: offre.debit,
      prix: offre.prix,
    };

    navigate("/fibre-confirmation", { state: { commande } });
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10 text-orange-600">
        Nos Offres Fibre
      </h2>

      {/* Grille responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {offresFibre.map((offre) => (
          <div
            key={offre.id}
            className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center border border-gray-200 hover:shadow-xl transition"
          >
            {/* Débit */}
            <h3 className="text-5xl font-extrabold text-orange-500 mb-2">
              {offre.debit}
            </h3>

            {/* Détails */}
            <p className="text-sm text-gray-600 text-center mb-2">
              {offre.appel}
            </p>
            <p className="text-lg font-semibold text-orange-600 mb-2">
              {offre.fixe}
            </p>

            <div className="text-sm text-gray-500 space-y-1 mb-4">
              <p>Routeur : {offre.routeur}</p>
              <p>Installation : {offre.installation}</p>
            </div>

            {/* Prix */}
            <p className="text-2xl font-bold mb-4">
              {offre.prix} Dh
              <span className="text-lg font-normal">/mois</span>
            </p>

            {/* ✅ Bouton avec navigation */}
            <button
              onClick={() => handleCommander(offre)}
              className="bg-orange-500 text-white px-6 py-2 rounded-xl hover:bg-orange-600 transition"
            >
              Commander
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FibrePage;

