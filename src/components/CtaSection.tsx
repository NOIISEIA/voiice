"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="rounded-3xl px-8 py-20 relative overflow-hidden text-center"
          style={{ background: "linear-gradient(135deg, #1A2B6D 0%, #0F1A4A 100%)" }}
          initial={{ y: 32, opacity: 0, scale: 0.97 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Blobs */}
          <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full opacity-20" style={{ backgroundColor: "#2B63F5", filter: "blur(60px)" }} />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full opacity-20" style={{ backgroundColor: "#00C2B2", filter: "blur(50px)" }} />

          <div className="relative">
            <motion.p
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "#00C2B2" }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              Besoin de booster vos efforts ?
            </motion.p>

            <motion.h2
              className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.22, duration: 0.6 }}
            >
              Avancez à votre rythme.<br />
              <span style={{ color: "#00C2B2" }}>En parfaite autonomie.</span>
            </motion.h2>

            <motion.p
              className="text-white/70 text-lg mb-10 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Rejoignez plus de 1 000 entreprises qui développent leur visibilité digitale avec Voiice.
              14 jours d&apos;essai gratuit, sans carte bancaire, sans engagement.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.38 }}
            >
              <Link
                href="#pricing"
                className="font-black px-10 py-4 rounded-2xl transition-all duration-200 cursor-pointer text-white text-base"
                style={{ backgroundColor: "#2B63F5", boxShadow: "0 8px 24px rgba(43,99,245,0.40)" }}
              >
                Démarrer gratuitement
              </Link>
              <Link
                href="#"
                className="font-bold text-base transition-colors duration-200 cursor-pointer underline underline-offset-4"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                Voir le catalogue d&apos;experts
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
