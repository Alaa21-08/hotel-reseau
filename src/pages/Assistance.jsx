import React, { useState } from "react";
import { Mail, Phone, MessageCircle, CheckCircle, XCircle } from "lucide-react";
import { motion } from "framer-motion";

// Composant Assistance (une seule page / section)
// - TailwindCSS pour le style
// - Envoie POST vers /api/assistance (à adapter côté backend)
// - Affiche validation simple et retours utilisateur

export default function AssistanceComponent() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ loading: false, ok: null, msg: "" });

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Le nom est requis.";
        if (!form.email.trim()) e.email = "L'email est requis.";
        else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email invalide.";
        if (!form.subject.trim()) e.subject = "Sujet requis.";
        if (!form.message.trim() || form.message.trim().length < 10) e.message = "Message trop court (>=10).";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setStatus({ loading: true, ok: null, msg: "" });

        try {
            const res = await fetch("/api/assistance", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(body.message || "Erreur serveur");
            }

            setStatus({ loading: false, ok: true, msg: "Message envoyé — nous vous répondrons bientôt." });
            setForm({ name: "", email: "", subject: "", message: "" });
            setErrors({});
        } catch (err) {
            setStatus({ loading: false, ok: false, msg: err.message || "Impossible d'envoyer le message." });
        }
    };

    return (
        <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-4xl mx-auto p-6 md:p-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg mt-20"
        >
            <header className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-orange-600 rounded-xl text-white">
                    <MessageCircle size={20} />
                </div>
                <div>
                    <h2 className="text-2xl font-semibold">Assistance</h2>
                    <p className="text-sm text-slate-500">Besoin d'aide ? Écrivez-nous ou choisissez une option rapide.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left: Quick contacts */}
                <aside className="space-y-4 md:col-span-1">
                    <div className="p-4 rounded-xl border border-gray-100">
                        <h3 className="font-medium">Contact rapide</h3>
                        <p className="text-sm text-slate-500">Choisissez une option pour nous joindre immédiatement.</p>

                        <div className="mt-4 flex flex-col gap-3">
                            <a href="tel:+212600000000" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
                                <span className="p-2 bg-slate-100 rounded-full">
                                    <Phone size={16} />
                                </span>
                                <div>
                                    <div className="text-sm font-medium">Appel</div>
                                    <div className="text-xs text-slate-500">+212 6X XX XX XX</div>
                                </div>
                            </a>

                            <a href="mailto:support@orange.ma" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
                                <span className="p-2 bg-slate-100 rounded-full">
                                    <Mail size={16} />
                                </span>
                                <div>
                                    <div className="text-sm font-medium">Email</div>
                                    <div className="text-xs text-slate-500">support@orange.ma</div>
                                </div>
                            </a>

                            <button
                                type="button"
                                onClick={() => window.location.href = '/fans-zone'}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50"
                            >
                                <span className="p-2 bg-slate-100 rounded-full">
                                    <CheckCircle size={16} />
                                </span>
                                <div>
                                    <div className="text-sm font-medium">Fans Zone</div>
                                    <div className="text-xs text-slate-500">Événements & partenariats sportifs</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="p-4 rounded-xl border border-gray-100">
                        <h4 className="text-sm font-medium">FAQ rapide</h4>
                        <ul className="mt-3 text-sm text-slate-600 space-y-2">
                            <li>— Comment résilier ?</li>
                            <li>— Problème de connexion fibre ?</li>
                            <li>— Offre spéciale pour étudiants ?</li>
                        </ul>
                        <a href="/faq" className="mt-3 inline-block text-sm underline">Voir la FAQ</a>
                    </div>
                </aside>

                {/* Right: Form */}
                <div className="md:col-span-2">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="flex flex-col">
                                <span className="text-sm font-medium">Nom</span>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className={`mt-1 p-3 rounded-md border ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                                    placeholder="Votre nom"
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1">{errors.name}</span>}
                            </label>

                            <label className="flex flex-col">
                                <span className="text-sm font-medium">Email</span>
                                <input
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={`mt-1 p-3 rounded-md border ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                                    placeholder="email@exemple.com"
                                />
                                {errors.email && <span className="text-xs text-red-500 mt-1">{errors.email}</span>}
                            </label>
                        </div>

                        <label className="flex flex-col">
                            <span className="text-sm font-medium">Sujet</span>
                            <input
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                className={`mt-1 p-3 rounded-md border ${errors.subject ? 'border-red-400' : 'border-gray-200'}`}
                                placeholder="Ex: Problème de connexion"
                            />
                            {errors.subject && <span className="text-xs text-red-500 mt-1">{errors.subject}</span>}
                        </label>

                        <label className="flex flex-col">
                            <span className="text-sm font-medium">Message</span>
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                rows={6}
                                className={`mt-1 p-3 rounded-md border resize-y ${errors.message ? 'border-red-400' : 'border-gray-200'}`}
                                placeholder="Expliquez votre problème en détail..."
                            />
                            {errors.message && <span className="text-xs text-red-500 mt-1">{errors.message}</span>}
                        </label>

                        <div className="flex items-center gap-3">
                            <button
                                type="submit"
                                disabled={status.loading}
                                className="px-5 py-3 rounded-xl bg-orange-600 text-white font-medium hover:bg-orange-700 disabled:opacity-60"
                            >
                                {status.loading ? 'Envoi...' : 'Envoyer la demande'}
                            </button>

                            <button
                                type="button"
                                onClick={() => { setForm({ name: "", email: "", subject: "", message: "" }); setErrors({}); setStatus({ loading: false, ok: null, msg: "" }); }}
                                className="px-4 py-3 rounded-xl border"
                            >
                                Réinitialiser
                            </button>

                            {status.ok === true && (
                                <div className="ml-auto flex items-center gap-2 text-sm text-green-600">
                                    <CheckCircle size={18} />
                                    {status.msg}
                                </div>
                            )}

                            {status.ok === false && (
                                <div className="ml-auto flex items-center gap-2 text-sm text-red-600">
                                    <XCircle size={18} />
                                    {status.msg}
                                </div>
                            )}
                        </div>

                        <p className="text-xs text-slate-500">En envoyant ce formulaire, vous acceptez que nous utilisions les informations fournies pour vous répondre.</p>
                    </form>
                </div>
            </div>

            <footer className="mt-6 text-sm text-slate-500">Besoin d'une réponse immédiate ? Appelez le service client ou utilisez la Fans Zone pour les événements et partenariats sportifs.</footer>
        </motion.section>
    );
}
