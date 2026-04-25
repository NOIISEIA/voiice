"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";

const CheckIcon = ({ white = false }: { white?: boolean }) => (
  <svg viewBox="0 0 20 20" fill={white ? "white" : "#2B63F5"} className="w-5 h-5 flex-shrink-0">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" clipRule="evenodd" />
  </svg>
);
const CrossIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 flex-shrink-0 text-slate-300">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 0 1 1.414 0L10 8.586l4.293-4.293a1 1 0 1 1 1.414 1.414L11.414 10l4.293 4.293a1 1 0 0 1-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 0 1-1.414-1.414L8.586 10 4.293 5.707a1 1 0 0 1 0-1.414z" clipRule="evenodd" />
  </svg>
);

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const prices = {
    starter:    { monthly: 99,  annual: 79 },
    pro:        { monthly: 299, annual: 239 },
    enterprise: { monthly: 599, annual: 479 },
  };

  return (
    <section id="pricing" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-6"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#2B63F5" }}>
            Tarifs transparents
          </p>
          <h2 className="text-4xl sm:text-5xl font-black" style={{ color: "#1A1A2E" }}>
            Sans engagement.<br />Sans mauvaise surprise.
          </h2>
        </motion.div>

        {/* Toggle mensuel / annuel */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <span className="text-sm font-semibold" style={{ color: "rgba(26,26,46,0.70)" }}>Mensuel</span>
          <button
            role="switch"
            aria-checked={isAnnual}
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-12 h-6 rounded-full cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{ backgroundColor: "#2B63F5" }}
          >
            <motion.span
              animate={{ x: isAnnual ? 24 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"
            />
          </button>
          <span className="text-sm font-semibold" style={{ color: "rgba(26,26,46,0.70)" }}>
            Annuel <span className="font-black" style={{ color: "#00C2B2" }}>–20%</span>
          </span>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-8 items-stretch">

          {/* Starter */}
          <motion.div
            className="flex-1 rounded-3xl p-8 border-2 flex flex-col"
            style={{ borderColor: "#E8EEFF", backgroundColor: "#F8FAFF" }}
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0 }}
          >
            <p className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "rgba(26,26,46,0.50)" }}>Starter</p>
            <div className="flex items-end gap-1 mb-1">
              <AnimatePresence mode="wait">
                <motion.span key={isAnnual ? "a" : "m"} className="text-5xl font-black" style={{ color: "#1A1A2E" }}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18 }}>
                  {isAnnual ? prices.starter.annual : prices.starter.monthly}€
                </motion.span>
              </AnimatePresence>
              <span className="mb-2 text-sm" style={{ color: "rgba(26,26,46,0.45)" }}>/mois</span>
            </div>
            <p className="text-xs mb-8" style={{ color: "rgba(26,26,46,0.55)" }}>Idéal pour les indépendants et petites équipes.</p>
            <ul className="space-y-3 mb-8 flex-1">
              {["1 site web suivi", "500 mots-clés", "Audit SEO mensuel", "Rapports automatiques"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "rgba(26,26,46,0.75)" }}><CheckIcon />{f}</li>
              ))}
              {["Analyse concurrentielle", "Support prioritaire"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "rgba(26,26,46,0.35)" }}><CrossIcon />{f}</li>
              ))}
            </ul>
            <Link href="#" className="block text-center border-2 font-bold py-3 rounded-2xl transition-colors duration-200 cursor-pointer"
              style={{ borderColor: "#2B63F5", color: "#2B63F5" }}>
              Commencer
            </Link>
          </motion.div>

          {/* Pro — highlighted */}
          <motion.div
            className="flex-1 rounded-3xl p-8 flex flex-col relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #2B63F5 0%, #1A4FD8 100%)", boxShadow: "0 24px 64px rgba(43,99,245,0.35)" }}
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-white text-xs font-black px-5 py-1.5 rounded-full shadow-lg"
              style={{ backgroundColor: "#00C2B2" }}>
              Le plus populaire
            </span>
            {/* Decorative blob */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20" style={{ backgroundColor: "#00C2B2", filter: "blur(40px)" }} />

            <p className="text-sm font-bold uppercase tracking-wide mb-1 text-white/70">Pro</p>
            <div className="flex items-end gap-1 mb-1">
              <AnimatePresence mode="wait">
                <motion.span key={isAnnual ? "a" : "m"} className="text-5xl font-black text-white"
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18 }}>
                  {isAnnual ? prices.pro.annual : prices.pro.monthly}€
                </motion.span>
              </AnimatePresence>
              <span className="mb-2 text-sm text-white/60">/mois · sans engagement</span>
            </div>
            <p className="text-xs mb-8 text-white/70">La solution complète pour développer votre visibilité.</p>
            <ul className="space-y-3 mb-8 flex-1">
              {["5 sites web suivis", "5 000 mots-clés", "Audits SEO en temps réel", "Analyse de backlinks", "Optimisation de contenu", "Reporting client automatisé", "Support prioritaire 7j/7"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/90"><CheckIcon white />{f}</li>
              ))}
            </ul>
            <Link href="#" className="block text-center font-black py-3 rounded-2xl transition-colors duration-200 cursor-pointer shadow-md"
              style={{ backgroundColor: "#00C2B2", color: "white" }}>
              Démarrer gratuitement
            </Link>
          </motion.div>

          {/* Agence */}
          <motion.div
            className="flex-1 rounded-3xl p-8 border-2 flex flex-col"
            style={{ borderColor: "#E8EEFF", backgroundColor: "#F8FAFF" }}
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          >
            <p className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "rgba(26,26,46,0.50)" }}>Agence</p>
            <div className="flex items-end gap-1 mb-1">
              <AnimatePresence mode="wait">
                <motion.span key={isAnnual ? "a" : "m"} className="text-5xl font-black" style={{ color: "#1A1A2E" }}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18 }}>
                  {isAnnual ? prices.enterprise.annual : prices.enterprise.monthly}€
                </motion.span>
              </AnimatePresence>
              <span className="mb-2 text-sm" style={{ color: "rgba(26,26,46,0.45)" }}>/mois</span>
            </div>
            <p className="text-xs mb-8" style={{ color: "rgba(26,26,46,0.55)" }}>Pour les agences et équipes digitales avancées.</p>
            <ul className="space-y-3 mb-8 flex-1">
              {["Sites illimités", "Mots-clés illimités", "White-label reporting", "API complète", "Gestion multi-clients", "Account manager dédié"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "rgba(26,26,46,0.75)" }}><CheckIcon />{f}</li>
              ))}
            </ul>
            <Link href="#" className="block text-center border-2 font-bold py-3 rounded-2xl transition-colors duration-200 cursor-pointer"
              style={{ borderColor: "#2B63F5", color: "#2B63F5" }}>
              Contacter les ventes
            </Link>
          </motion.div>
        </div>

        {/* Garantie */}
        <motion.p
          className="text-center text-sm mt-10"
          style={{ color: "rgba(26,26,46,0.50)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          14 jours d&apos;essai gratuit · Aucune carte bancaire requise · Résiliable à tout moment
        </motion.p>
      </div>
    </section>
  );
}
