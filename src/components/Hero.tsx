"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";

const stats = [
  { value: "19%", label: "des clics vont au 1er résultat Google" },
  { value: "22%", label: "de trafic en plus avec une stratégie SEO" },
  { value: "3×", label: "plus de conversions qu'avec la pub payante" },
];

export default function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <section className="relative gradient-hero min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Blobs */}
      <div className="blob w-[500px] h-[500px] -top-32 -left-32" style={{ backgroundColor: "#93C5FD" }} />
      <div className="blob w-96 h-96 top-10 right-0" style={{ backgroundColor: "#A5B4FC" }} />
      <div className="blob w-72 h-72 bottom-0 left-1/3" style={{ backgroundColor: "#BAE6FD" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: copy ── */}
          <div>
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm font-semibold mb-8 shadow-sm"
              style={{ color: "#2B63F5" }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={ready ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#00C2B2" }} />
              Plateforme SEO tout-en-un · Sans engagement
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-5xl sm:text-6xl font-black leading-tight tracking-tight mb-6"
              style={{ color: "#1A1A2E" }}
              initial={{ y: 40, opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              La plateforme SEO qui{" "}
              <span
                className="relative inline-block"
                style={{ color: "#2B63F5" }}
              >
                maximise
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path d="M2 6 Q100 1 198 6" stroke="#00C2B2" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              votre visibilité digitale.
            </motion.h1>

            {/* Sub */}
            <motion.p
              className="text-lg leading-relaxed mb-10"
              style={{ color: "rgba(26,26,46,0.65)", maxWidth: 520 }}
              initial={{ y: 24, opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
            >
              Voiice vous aligne à l&apos;une des perspectives les plus efficaces du marché :
              une stratégie SEO maîtrisée, pilotée par la data — avec les{" "}
              <strong style={{ color: "#1A1A2E" }}>outils</strong> et les{" "}
              <strong style={{ color: "#1A1A2E" }}>ressources</strong> qu&apos;il vous faut.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-14"
              initial={{ y: 20, opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.34 }}
            >
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 text-base"
                style={{
                  backgroundColor: "#2B63F5",
                  boxShadow: "0 8px 24px rgba(43,99,245,0.35)",
                }}
              >
                Demander une démo gratuite
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center gap-2 glass font-semibold px-8 py-4 rounded-2xl transition-colors duration-200 text-base"
                style={{ color: "#1A1A2E" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" style={{ color: "#00C2B2" }} aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
                Voir la solution
              </Link>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              className="flex flex-wrap gap-6"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {stats.map((s) => (
                <div key={s.value} className="flex items-center gap-2">
                  <span className="text-2xl font-black" style={{ color: "#2B63F5" }}>{s.value}</span>
                  <span className="text-xs leading-tight max-w-[100px]" style={{ color: "rgba(26,26,46,0.55)" }}>{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: platform mockup ── */}
          <motion.div
            className="glass rounded-3xl shadow-2xl overflow-hidden border border-white/60"
            style={{ boxShadow: "0 24px 80px rgba(43,99,245,0.15)" }}
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={ready ? { y: 0, opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {/* Browser bar */}
            <div className="bg-white/60 px-4 py-3 flex items-center gap-2 border-b border-white/40">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <div className="ml-3 glass rounded-lg h-5 flex-1 max-w-xs flex items-center px-3">
                <span className="text-[10px] font-medium" style={{ color: "rgba(26,26,46,0.45)" }}>voiice.fr/dashboard</span>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Score SEO top */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Score SEO global", value: "87", unit: "/100", color: "#2B63F5" },
                  { label: "Mots-clés positionnés", value: "1 247", unit: "", color: "#00C2B2" },
                  { label: "Backlinks actifs", value: "3 480", unit: "", color: "#8B5CF6" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="glass-dark rounded-2xl p-3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={ready ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.45 + i * 0.1, duration: 0.4 }}
                  >
                    <p className="text-[10px] font-medium mb-1" style={{ color: "rgba(26,26,46,0.50)" }}>{stat.label}</p>
                    <p className="text-2xl font-black" style={{ color: stat.color }}>
                      {stat.value}<span className="text-sm font-semibold opacity-70">{stat.unit}</span>
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Top keywords table */}
              <motion.div
                className="glass-dark rounded-2xl p-4"
                initial={{ opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.75, duration: 0.4 }}
              >
                <p className="text-xs font-bold mb-3" style={{ color: "#1A1A2E" }}>Mots-clés top positions</p>
                {[
                  { kw: "agence seo paris", pos: 1, trend: "+3" },
                  { kw: "référencement naturel", pos: 2, trend: "+1" },
                  { kw: "audit seo gratuit", pos: 4, trend: "+5" },
                ].map((row) => (
                  <div key={row.kw} className="flex items-center gap-2 mb-2">
                    <span
                      className="w-6 h-6 rounded-lg text-white font-black text-[10px] flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: row.pos === 1 ? "#2B63F5" : row.pos === 2 ? "#00C2B2" : "#8B5CF6" }}
                    >
                      {row.pos}
                    </span>
                    <span className="text-xs flex-1" style={{ color: "#1A1A2E" }}>{row.kw}</span>
                    <span className="text-xs font-bold text-green-500">{row.trend}</span>
                  </div>
                ))}
              </motion.div>

              {/* Progress bars */}
              <motion.div
                className="glass-dark rounded-2xl p-4 space-y-2"
                initial={{ opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.4 }}
              >
                <p className="text-xs font-bold mb-2" style={{ color: "#1A1A2E" }}>Santé technique du site</p>
                {[
                  { label: "Vitesse de chargement", pct: 91, color: "#2B63F5" },
                  { label: "Optimisation mobile", pct: 88, color: "#00C2B2" },
                  { label: "Qualité du contenu", pct: 76, color: "#8B5CF6" },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between mb-0.5">
                      <span className="text-[10px]" style={{ color: "rgba(26,26,46,0.55)" }}>{bar.label}</span>
                      <span className="text-[10px] font-bold" style={{ color: bar.color }}>{bar.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: bar.color }}
                        initial={{ width: 0 }}
                        animate={ready ? { width: `${bar.pct}%` } : {}}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
