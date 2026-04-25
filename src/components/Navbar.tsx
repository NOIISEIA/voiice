"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";

/** Logo Voiice : "voiice" en bold, les deux points des "i" en bleu */
function VoiiceLogo() {
  return (
    <svg viewBox="0 0 110 32" fill="none" className="h-8 w-auto" aria-label="Voiice">
      {/* Text path — "voiice" in bold */}
      <text
        x="0" y="24"
        fontFamily="Poppins, sans-serif"
        fontWeight="900"
        fontSize="26"
        fill="#1A1A2E"
        letterSpacing="-0.5"
      >
        voiice
      </text>
      {/* Blue dots over the two "i" — positioned at approx x=38 and x=50 */}
      <circle cx="38.5" cy="4" r="3.2" fill="#2B63F5" />
      <circle cx="50.5" cy="4" r="3.2" fill="#2B63F5" />
    </svg>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const shadow = useTransform(
    scrollY,
    [0, 60],
    ["0 0 0 0 rgba(0,0,0,0)", "0 4px 24px 0 rgba(43,99,245,0.10)"]
  );

  return (
    <motion.header
      className="fixed top-4 left-4 right-4 z-50"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.nav
        style={{ boxShadow: shadow }}
        className="glass max-w-7xl mx-auto rounded-2xl px-6 py-3 flex items-center justify-between"
      >
        {/* Logo */}
        <Link href="#" className="cursor-pointer">
          <VoiiceLogo />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7 text-sm font-semibold" style={{ color: "rgba(26,26,46,0.75)" }}>
          {[
            { label: "Solution", href: "#features" },
            { label: "Ressources", href: "#testimonials" },
            { label: "Tarifs", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="hover:text-primary transition-colors duration-200">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="hidden sm:inline-block text-sm font-semibold transition-colors duration-200 hover:text-primary"
            style={{ color: "#1A1A2E" }}
          >
            Se connecter
          </Link>
          <Link
            href="#pricing"
            className="text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors duration-200 cursor-pointer shadow-md"
            style={{ backgroundColor: "#2B63F5", boxShadow: "0 4px 16px rgba(43,99,245,0.30)" }}
          >
            Demander une démo
          </Link>
        </div>
      </motion.nav>
    </motion.header>
  );
}
