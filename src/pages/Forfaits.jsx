import React, { useEffect, useState } from "react";
import { Wifi, Phone, MessageCircle, Star } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar"; // 🔹 Import du Navbar
import { useNavigate } from "react-router-dom";

// 🔹 Carte Forfait
const ForfaitCard = ({ titre, description, prix, categorie, onChoose }) => {
  const getIcon = (text) => {
    const t = text.toLowerCase();
    if (t.includes("go") || t.includes("internet"))
      return <Wifi className="w-5 h-5 text-orange-600" />;
    if (t.includes("appel") || t.includes("h"))
      return <Phone className="w-5 h-5 text-orange-600" />;
    if (t.includes("sms") || t.includes("whatsapp"))
      return <MessageCircle className="w-5 h-5 text-orange-600" />;
    return <Star className="w-5 h-5 text-orange-600" />;
  };

  const features = description.split("+").map((f) => f.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative bg-white border rounded-2xl shadow-md p-6 flex flex-col justify-between hover:scale-105 hover:shadow-xl transition-transform duration-300 min-h-[350px]"
    >
      {categorie && (
        <span
          className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full text-white ${
            categorie === "Populaire"
              ? "bg-red-500"
              : categorie === "Nouveau"
              ? "bg-green-500"
              : categorie === "Meilleur choix"
              ? "bg-blue-500"
              : categorie === "Économique"
              ? "bg-yellow-500"
              : categorie === "Premium"
              ? "bg-purple-500"
              : "bg-gray-500"
          }`}
        >
          {categorie}
        </span>
      )}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
          {titre}
        </h3>
        <ul className="text-gray-700 mb-6 space-y-2">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2">
              {getIcon(f)} {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto text-center">
        <p className="text-2xl font-bold text-orange-600 mb-4">{prix} DH/mois</p>
        <button
          onClick={onChoose}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          Choisir ce forfait
        </button>
      </div>
    </motion.div>
  );
};

// 🔹 Composant principal avec filtres
const Forfaits = () => {
  const [forfaits, setForfaits] = useState([]);
  const [filter, setFilter] = useState(null);
  const navigate = useNavigate(); // ✅ placé ici

  useEffect(() => {
    const data = [
      {
        id: 1,
        titre: "Forfait YO 3h + 3Go",
        prix: 49,
        description:
          "3H d'appels + 3Go d'internet + Appels illimités vers Orange",
        categorie: "Populaire",
      },
      {
        id: 2,
        titre: "Forfait YO 2Go + 1H",
        prix: 49,
        description:
          "2Go d'internet + 1H d'appels + Appels illimités vers Orange + Illimité Réseaux Sociaux",
        categorie: "Nouveau",
      },
      {
        id: 3,
        titre: "Forfait YO 5h + 1Go",
        prix: 49,
        description:
          "5H d'appels vers le national + 1Go d'internet + Appels illimités vers Orange + WhatsApp illimité",
        categorie: "Standard",
      },
      {
        id: 4,
        titre: "Forfait YO 11Go + 1H",
        prix: 49,
        description: "11Go d'internet + 1H d'appels + WhatsApp illimité",
        categorie: "Meilleur choix",
      },
      {
        id: 5,
        titre: "Forfait YOXO 20 Go",
        prix: 49,
        description: "20 Go Internet + 1H d’appels + SMS illimité",
        categorie: "Économique",
      },
      {
        id: 6,
        titre: "Forfait YOXO 45 Go",
        prix: 100,
        description: "45 Go Internet + 2H d’appels + SMS illimités",
        categorie: "Populaire",
      },
      {
        id: 7,
        titre: "Forfait YOXO 60 Go",
        prix: 200,
        description: "60 Go Internet + 16H d’appels + SMS illimités",
        categorie: "Premium",
      },
    ];
    setForfaits(data);
  }, []);

  // Filtrage
  const forfaitsFiltres = forfaits.filter((f) => {
    if (filter === "prix") return f.prix < 100;
    if (filter === "internet")
      return (
        f.description.toLowerCase().includes("go") ||
        f.description.toLowerCase().includes("internet")
      );
    if (filter === "appels")
      return (
        f.description.toLowerCase().includes("appel") ||
        f.description.toLowerCase().includes("h")
      );
    return true;
  });

  // ✅ redirection au lieu de alert
  const handleChooseForfait = (forfait) => {
    navigate("/confirmation", { state: { forfait } });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 🔹 Navbar fixé */}
      <Navbar />

      {/* 🔹 Décalage du contenu */}
      <div className="pt-24">
        {/* Hero */}
        <div className="bg-gradient-to-r from-orange-600 to-black text-white py-16 text-center relative overflow-hidden">
          <h1 className="text-4xl md:text-5xl font-bold">
            Gérez vos forfaits en toute simplicité
          </h1>
          <p className="mt-4 text-lg opacity-90">
            Choisissez le forfait qui correspond le mieux à vos besoins
          </p>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-50"
          />
        </div>

        {/* Barre de filtres */}
        <div className="text-center mt-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Catégories de forfaits
          </h2>
          <p className="text-gray-500 mb-4">
            {forfaitsFiltres.length} forfait(s) trouvé(s)
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["prix", "internet", "appels"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full border ${
                  filter === f
                    ? "bg-orange-600 text-white"
                    : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
                } transition`}
              >
                {f === "prix"
                  ? "Moins de 100 DH"
                  : f === "internet"
                  ? "Internet +"
                  : "Appels +"}
              </button>
            ))}
            <button
              onClick={() => setFilter(null)}
              className="px-4 py-2 rounded-full border border-gray-400 text-gray-600 hover:bg-gray-200 transition"
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Cartes */}
        <div className="py-12 px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forfaitsFiltres.length === 0 ? (
              <p className="text-center text-gray-500">Aucun forfait trouvé.</p>
            ) : (
              forfaitsFiltres.map((pack) => (
                <ForfaitCard
                  key={pack.id}
                  {...pack}
                  onChoose={() => handleChooseForfait(pack)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forfaits;
