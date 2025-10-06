import React from "react";
import { Link } from "react-router-dom";

// Composant générique pour une carte
const Card = ({ emoji, title, description, link, isCategory }) => {
  const classes = isCategory
    ? "p-6 bg-white rounded-xl shadow hover:shadow-lg transition text-center"
    : "p-6 bg-white rounded-xl shadow-md text-center";

  return link ? (
    <Link to={link} className={classes}>
      <span className="text-2xl">{emoji}</span>
      <p className="mt-2 font-medium">{title}</p>
    </Link>
  ) : (
    <div className={classes}>
      <span className="text-2xl">{emoji}</span>
      <h3 className="mt-2 font-semibold">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

const AccueilOrange = () => {
  const avantages = [
    { emoji: "🌍", title: "Couverture nationale", description: "Un réseau disponible partout au Maroc." },
    { emoji: "⚡", title: "Internet rapide", description: "Profitez d’une connexion 4G+ et fibre." },
    { emoji: "💰", title: "Prix compétitifs", description: "Des forfaits accessibles pour tous les budgets." },
  ];

  const categories = [
    { emoji: "💻", title: "Internet", link: "/forfaits?type=internet" },
    { emoji: "📞", title: "Appels & SMS", link: "/forfaits?type=appels" },
    { emoji: "🏠", title: "Famille", link: "/forfaits?type=famille" },
    { emoji: "✈️", title: "International", link: "/forfaits?type=international" },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section className="bg-orange-500 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Forfaits Orange</h1>
        <p className="mt-4 text-lg">Découvrez les offres Orange adaptées à vos besoins.</p>
        <Link
          to="/forfaits"
          className="mt-6 inline-block bg-white text-orange-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Voir les forfaits
        </Link>
      </section>

      {/* Avantages */}
      <section className="py-16 max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-6">Pourquoi choisir Orange ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {avantages.map((item, idx) => (
            <Card key={idx} {...item} />
          ))}
        </div>
      </section>

      {/* Catégories */}
      <section className="py-16 bg-gray-100">
        <h2 className="text-2xl font-bold text-center mb-8">Choisissez selon vos besoins</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
          {categories.map((item, idx) => (
            <Card key={idx} {...item} isCategory />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AccueilOrange;
