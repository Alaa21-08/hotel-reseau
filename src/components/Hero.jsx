import React from "react";
import { Link } from "react-router-dom";

const HeroOrangeNoir = () => {
  return (
    <div className="flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32
        text-white h-screen
        bg-gradient-to-r from-black via-orange-900 to-orange-600
        relative overflow-hidden"
    >
      {/* Badge */}
      <p className="bg-white/10 backdrop-blur-md px-4 py-1 rounded-full mt-20 animate-pulse text-orange-300">
        L'expérience ultime des abonnements Orange
      </p>

      {/* Titre */}
      <h1 className="font-playfair text-3xl md:text-5xl lg:text-[64px] font-extrabold mt-6 animate-fadeIn">
        Gérez vos forfaits en toute simplicité
      </h1>

      {/* Description */}
      <p className="mt-4 max-w-md text-sm md:text-base text-orange-200 animate-fadeIn delay-200">
        Comparez, choisissez et changez d’offre à tout moment.
      </p>

      {/* Bouton CTA */}
      <Link
        to="/forfaits"
        className="mt-6 inline-block bg-orange-600 hover:bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg transition duration-300 animate-bounce"
      >
        Voir les forfaits
      </Link>

      {/* Cercles décoratifs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-700/20 rounded-full blur-3xl animate-pulseSlow"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl animate-pulseSlow"></div>
    </div>
  );
};

export default HeroOrangeNoir;
