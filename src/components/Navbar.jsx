// src/components/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { FiMenu, FiX, FiSearch } from "react-icons/fi";

const Navbar = () => {
  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Forfaits", path: "/forfaits" },
    { name: "Fibres d’Orange", path: "/fibres" },
    { name: "Assistance", path: "/assistance" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { openSignIn } = useClerk();
  const { user } = useUser();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 transition-all duration-500
        ${isScrolled
          ? "bg-black/95 shadow-md text-white py-3"
          : "bg-gradient-to-r from-black via-orange-900 to-orange-600 text-white py-5"
        }`}
    >
      {/* Logo + Titre */}

      <h1 className="hidden md:block text-lg font-bold tracking-wide">
        Nos Offres Fibre
      </h1>


      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6 lg:gap-10">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className="group flex flex-col gap-0.5 font-medium text-white"
          >
            {link.name}
            <div className="bg-orange-500 h-0.5 w-0 group-hover:w-full transition-all duration-300" />
          </Link>
        ))}
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        <FiSearch className="h-6 w-6 cursor-pointer hover:text-orange-400 transition" />

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={openSignIn}
            className="px-6 py-2 rounded-full ml-4 font-medium transition-all duration-500 bg-orange-500 text-white hover:bg-orange-600"
          >
            Se connecter / S’inscrire
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        {user && <UserButton />}
        <button
          onClick={() => setIsMenuOpen((s) => !s)}
          aria-label="toggle menu"
          className="p-1"
        >
          {isMenuOpen ? <FiX className="h-7 w-7" /> : <FiMenu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 text-lg font-medium text-white bg-black/70 backdrop-blur-lg transform transition-transform duration-300 ease-in-out
          ${isMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 pointer-events-none"}`}
      >
        <button
          className="absolute top-5 right-5 p-2"
          onClick={() => setIsMenuOpen(false)}
          aria-label="close mobile menu"
        >
          <FiX className="h-7 w-7" />
        </button>

        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-orange-400 transition-all text-2xl"
          >
            {link.name}
          </Link>
        ))}

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => {
              openSignIn();
              setIsMenuOpen(false);
            }}
            className="bg-orange-500 text-white px-8 py-2.5 rounded-full transition hover:bg-orange-600"
          >
            Se connecter / S’inscrire
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
