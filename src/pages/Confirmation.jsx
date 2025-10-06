import React, { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { Link } from "react-router-dom";

const ConfirmationPage = ({ reservation }) => {
    const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-green-100 to-green-300 relative overflow-hidden">
            <Confetti width={dimensions.width} height={dimensions.height} numberOfPieces={200} />
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
                className="bg-white rounded-3xl p-10 shadow-xl flex flex-col items-center z-10"
            >
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                >
                    <CheckCircle className="text-green-500 w-24 h-24 mb-4" />
                </motion.div>
                <h1 className="text-4xl font-bold mb-2 text-green-700">Confirmation réussie !</h1>
                <p className="text-gray-700 mb-6 text-center">
                    Votre réservation a été enregistrée avec succès.
                </p>
                {reservation && (
                    <div className="bg-green-50 p-5 rounded-xl mb-6 text-center shadow-inner">
                        <p><strong>Nom :</strong> {reservation.nom}</p>
                        <p><strong>Date :</strong> {reservation.date}</p>
                        <p><strong>Forfait :</strong> {reservation.forfait}</p>
                    </div>
                )}
                <Link
                    to="/"
                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
                >
                    Retour à l'accueil
                </Link>
            </motion.div>
        </div>
    );
};

export default ConfirmationPage;
