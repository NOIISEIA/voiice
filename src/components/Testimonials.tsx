"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    quote: "En 3 mois avec Voiice, nous sommes passés de la 2e page à la 1re position sur nos mots-clés stratégiques. Le trafic organique a augmenté de 43%.",
    name: "Marie L.",
    role: "Directrice Marketing, FinanceExpert.fr",
    initials: "ML",
    from: "#2B63F5",
    to: "#1A4FD8",
    featured: false,
    delay: 0,
  },
  {
    quote: "L'outil d'audit SEO nous a permis de corriger 80% de nos erreurs techniques en une semaine. On a gagné 22 positions sur notre requête principale.",
    name: "Thomas B.",
    role: "CEO, Boutique en ligne MaisonDéco",
    initials: "TB",
    from: "#00C2B2",
    to: "#0891B2",
    featured: true,
    delay: 0.12,
  },
  {
    quote: "Voiice c'est enfin une plateforme SEO pensée pour les PME. Simple, puissante, et avec un vrai support humain quand on en a besoin.",
    name: "Sophie R.",
    role: "Responsable Digital, Groupe Artisan+",
    initials: "SR",
    from: "#8B5CF6",
    to: "#7C3AED",
    featured: false,
    delay: 0.24,
  },
];

const keyStats = [
  { value: "1%", label: "des sites captent la majorité du trafic organique" },
  { value: "19%", label: "des clics vont vers le 1er résultat de recherche" },
  { value: "22%", label: "de trafic supplémentaire avec une stratégie SEO" },
  { value: "3×", label: "plus de conversions vs. la publicité payante" },
];

const Stars = () => (
  <div className="flex gap-0.5 mb-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" fill="#2B63F5" className="w-4 h-4" aria-hidden>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28" style={{ backgroundColor: "#F4F6FF" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#2B63F5" }}>
            Ils ont boosté leur visibilité
          </p>
          <h2 className="text-4xl sm:text-5xl font-black" style={{ color: "#1A1A2E" }}>
            + de 1 000 entreprises<br />font confiance à Voiice
          </h2>
        </motion.div>

        {/* Témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              className={`glass rounded-3xl p-8 ${t.featured ? "shadow-xl" : ""}`}
              style={t.featured ? { boxShadow: "0 0 0 2px #2B63F5, 0 16px 48px rgba(43,99,245,0.15)" } : {}}
              initial={{ y: 36, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: t.delay }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <Stars />
              <blockquote className="leading-relaxed mb-6 italic text-sm" style={{ color: "rgba(26,26,46,0.70)" }}>
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: "#1A1A2E" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "rgba(26,26,46,0.50)" }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pourquoi développer votre visibilité digitale — stats */}
        <motion.div
          className="text-center mb-10"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl sm:text-3xl font-black" style={{ color: "#1A1A2E" }}>
            Pourquoi développer votre<br />visibilité digitale ?
          </h3>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {keyStats.map((stat, i) => (
            <motion.div
              key={stat.value}
              className="glass rounded-2xl p-6 text-center"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              style={{ borderTop: `3px solid ${["#2B63F5", "#00C2B2", "#8B5CF6", "#F97316"][i]}` }}
            >
              <p className="text-4xl font-black mb-2" style={{ color: ["#2B63F5", "#00C2B2", "#8B5CF6", "#F97316"][i] }}>
                {stat.value}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(26,26,46,0.60)" }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
