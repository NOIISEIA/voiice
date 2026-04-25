"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    q: "Voiice convient-il aux débutants en SEO ?",
    a: "Absolument. Voiice est conçu pour être utilisé en toute autonomie, même sans expertise SEO préalable. Notre interface guidée, nos recommandations priorisées et notre bibliothèque de ressources vous accompagnent pas à pas.",
  },
  {
    q: "Comment fonctionne l'audit SEO automatique ?",
    a: "Voiice analyse plus de 150 points techniques de votre site : temps de chargement, structure des URLs, balises meta, contenu dupliqué, liens cassés, compatibilité mobile… Vous obtenez un rapport clair avec des actions prioritaires classées par impact.",
  },
  {
    q: "Puis-je suivre plusieurs sites avec un seul compte ?",
    a: "Oui. Selon votre plan, vous pouvez suivre de 1 à un nombre illimité de sites. Le plan Agence inclut une gestion multi-clients avec des espaces séparés et des rapports white-label personnalisables.",
  },
  {
    q: "Combien de temps avant de voir des résultats ?",
    a: "Les premiers résultats techniques sont visibles dès les premières semaines. Pour les positions et le trafic organiques, comptez généralement 2 à 4 mois selon la concurrence sur vos mots-clés et la fréquence de publication de contenu.",
  },
  {
    q: "Voiice remplace-t-il une agence SEO ?",
    a: "Voiice est pensé pour vous donner la puissance d'une agence SEO en toute autonomie. Pour les entreprises qui souhaitent être accompagnées, notre catalogue d'experts Voiice vous met en relation avec des spécialistes certifiés.",
  },
  {
    q: "Comment fonctionne la période d'essai ?",
    a: "Vous bénéficiez de 14 jours d'essai complet sur le plan Pro, sans carte bancaire. À l'issue de la période, vous choisissez le plan qui vous convient ou vous résiliez en un clic.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28" style={{ backgroundColor: "#F4F6FF" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center mb-16"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#2B63F5" }}>FAQ</p>
          <h2 className="text-4xl sm:text-5xl font-black" style={{ color: "#1A1A2E" }}>
            Questions fréquentes
          </h2>
        </motion.div>

        <motion.div
          className="space-y-3"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left font-bold cursor-pointer hover:bg-white/60 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-inset"
                style={{ color: "#1A1A2E" }}
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <motion.svg
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "#2B63F5" }}
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <path d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed" style={{ color: "rgba(26,26,46,0.65)" }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
