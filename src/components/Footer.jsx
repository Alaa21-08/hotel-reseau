import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-gray-100 to-gray-50 text-gray-600 pt-10 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="flex flex-wrap justify-between gap-10 md:gap-6">
        
        {/* Logo + Description */}
        <div className="max-w-xs w-full md:w-auto">
          <img src={assets.logo} alt="logo" className="mb-4 h-8 md:h-9" />
          <p className="text-sm">
            Découvrez nos forfaits exclusifs adaptés à vos besoins et profitez d’offres personnalisées pour simplifier votre quotidien.
          </p>
          <div className="flex items-center gap-3 mt-4">
            {[assets.instagramIcon, assets.facebookIcon, assets.twitterIcon, assets.linkedinIcon].map((icon, i) => (
              <img
                key={i}
                src={icon}
                alt="icône-réseau"
                className="w-6 hover:scale-110 transition-transform duration-300 cursor-pointer"
              />
            ))}
          </div>
        </div>

        {/* Liens Entreprise */}
        <div className="w-40">
          <p className="font-playfair text-lg text-gray-800">ENTREPRISE</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {["À propos", "Carrières", "Presse", "Blog", "Partenaires"].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-orange-500 transition-colors duration-300">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Liens Support */}
        <div className="w-40">
          <p className="font-playfair text-lg text-gray-800">ASSISTANCE</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {[
              "Centre d’aide",
              "Informations de sécurité",
              "Options d’annulation",
              "Nous contacter",
              "Accessibilité",
            ].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-orange-500 transition-colors duration-300">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="max-w-xs w-full md:w-auto">
          <p className="font-playfair text-lg text-gray-800">RESTEZ INFORMÉ</p>
          <p className="mt-3 text-sm">
            Inscrivez-vous et soyez le premier informé de nos promotions exclusives sur les forfaits.
          </p>
          <div className="flex items-center mt-4">
            <input
              type="email"
              className="bg-white rounded-l border border-gray-300 h-10 px-3 outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 w-full"
              placeholder="Votre email"
            />
            <button className="bg-orange-500 hover:bg-orange-600 transition-colors text-white rounded-r h-10 px-3 flex items-center justify-center">
              <img src={assets.arrowIcon} alt="icône-flèche" className="w-3.5 invert" />
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-300 mt-8" />

      {/* Bas du footer */}
      <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5 text-sm text-gray-500">
        <p>
          © {new Date().getFullYear()} <a href="https://prebuiltui.com" className="hover:text-orange-500 transition-colors">PrebuiltUI</a>. Tous droits réservés.
        </p>
        <ul className="flex items-center gap-4">
          {["Confidentialité", "Conditions", "Plan du site"].map((item, i) => (
            <li key={i}>
              <a href="#" className="hover:text-orange-500 transition-colors">{item}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
