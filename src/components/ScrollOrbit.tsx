"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
  type MotionValue,
} from "motion/react";

/* ─── Math ─── */
const toRad = (deg: number) => (deg * Math.PI) / 180;
function orbitXY(angleDeg: number, r: number) {
  const rad = toRad(angleDeg);
  return { x: r * Math.sin(rad), y: -r * Math.cos(rad) };
}

const NUM = 5;
const ANGLE_STEP = 360 / NUM;
const ORBIT_R = 200;

/* ─── Icons ─── */
const IconAudit = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9l2 2 4-4" />
  </svg>
);
const IconKeyword = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>
  </svg>
);
const IconBacklink = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
    <path d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101m-.758-4.899a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1" />
  </svg>
);
const IconContent = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconReport = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
    <path d="M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z" />
  </svg>
);

/* ─── Data SEO ─── */
const FEATURES = [
  {
    title: "Audit SEO complet",
    subtitle: "Diagnostique ton site en profondeur",
    description: "Analyse automatique de plus de 150 points techniques : vitesse, mobile, balises, structure, crawlabilité. Obtenez un rapport clair et priorisé pour passer à l'action immédiatement.",
    color: "#2B63F5",
    glow: "rgba(43,99,245,0.22)",
    icon: <IconAudit />,
  },
  {
    title: "Recherche de mots-clés",
    subtitle: "Trouve les opportunités cachées",
    description: "Identifiez les requêtes à fort potentiel dans votre secteur. Volume, difficulté, intention de recherche — toutes les données pour construire une stratégie de contenu gagnante.",
    color: "#00C2B2",
    glow: "rgba(0,194,178,0.22)",
    icon: <IconKeyword />,
  },
  {
    title: "Analyse des backlinks",
    subtitle: "Renforce ton autorité de domaine",
    description: "Surveillez votre profil de liens entrants, détectez les liens toxiques, identifiez les opportunités de link building et suivez l'évolution de votre Domain Authority.",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.22)",
    icon: <IconBacklink />,
  },
  {
    title: "Optimisation de contenu",
    subtitle: "Écris pour Google et tes lecteurs",
    description: "Éditeur SEO intégré qui analyse votre contenu en temps réel. Score sémantique, suggestions de cocons, densité de mots-clés — rédigez des pages qui se positionnent.",
    color: "#F97316",
    glow: "rgba(249,115,22,0.22)",
    icon: <IconContent />,
  },
  {
    title: "Reporting & Suivi",
    subtitle: "Pilote ta visibilité avec la data",
    description: "Tableaux de bord personnalisés, suivi de positions en temps réel, rapports automatiques pour vos clients. Toutes vos métriques SEO au même endroit, chaque semaine.",
    color: "#0891B2",
    glow: "rgba(8,145,178,0.22)",
    icon: <IconReport />,
  },
];

/* ─── FeatureNode ─── */
function FeatureNode({
  feature,
  index,
  rotation,
  isActive,
}: {
  feature: (typeof FEATURES)[0];
  index: number;
  rotation: MotionValue<number>;
  isActive: boolean;
}) {
  const baseAngle = index * ANGLE_STEP;
  const x = useTransform(rotation, (r) => orbitXY(baseAngle + r, ORBIT_R).x);
  const y = useTransform(rotation, (r) => orbitXY(baseAngle + r, ORBIT_R).y);

  return (
    <motion.div className="absolute left-1/2 top-1/2" style={{ x, y, translateX: "-50%", translateY: "-50%" }}>
      <motion.div
        animate={{ scale: isActive ? 1.5 : 0.9, opacity: isActive ? 1 : 0.4 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{
            boxShadow: isActive ? `0 0 0 8px ${feature.glow}, 0 0 28px ${feature.glow}` : "0 0 0 0 transparent",
            backgroundColor: isActive ? feature.color : "#CBD5E1",
          }}
          transition={{ duration: 0.5 }}
          className="w-11 h-11 rounded-full flex items-center justify-center text-white"
        >
          {feature.icon}
        </motion.div>
        <AnimatePresence>
          {isActive && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-[10px] font-bold whitespace-nowrap"
              style={{ color: feature.color }}
            >
              {feature.title}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ─── App Mini Mockup ─── */
function AppMockup({ activeIndex }: { activeIndex: number }) {
  const f = FEATURES[activeIndex];
  return (
    <div className="absolute inset-14 sm:inset-16 rounded-2xl overflow-hidden shadow-2xl glass border border-white/60 flex flex-col">
      <div className="bg-white/60 px-3 py-2 flex items-center gap-1.5 border-b border-white/40 flex-shrink-0">
        <span className="w-2 h-2 rounded-full bg-red-400" />
        <span className="w-2 h-2 rounded-full bg-yellow-400" />
        <span className="w-2 h-2 rounded-full bg-green-400" />
        <span className="ml-2 text-[9px] font-semibold" style={{ color: "rgba(26,26,46,0.40)" }}>voiice · dashboard</span>
      </div>
      <div className="flex-1 p-3 flex flex-col gap-2 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="rounded-xl p-2.5 flex items-center gap-2 text-white flex-shrink-0"
            style={{ backgroundColor: f.color }}
          >
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">{f.icon}</div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold truncate">{f.title}</p>
              <p className="text-[9px] opacity-75 truncate">{f.subtitle}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="space-y-1.5 flex-1">
          {[
            { label: "Score SEO", val: "87/100", color: "#2B63F5" },
            { label: "Mots-clés top 3", val: "142", color: "#00C2B2" },
            { label: "Domaines référents", val: "289", color: "#8B5CF6" },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-[10px]" style={{ color: "rgba(26,26,46,0.55)" }}>{row.label}</span>
              <span className="text-[10px] font-black" style={{ color: row.color }}>{row.val}</span>
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {[{ label: "Visibilité", pct: 82 }, { label: "Technique", pct: 91 }].map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between mb-0.5">
                <span className="text-[9px]" style={{ color: "rgba(26,26,46,0.45)" }}>{bar.label}</span>
                <span className="text-[9px] font-bold" style={{ color: f.color }}>{bar.pct}%</span>
              </div>
              <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: f.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${bar.pct}%` }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                  key={`${activeIndex}-${bar.label}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Progress pills ─── */
function ProgressDots({ active }: { active: number }) {
  return (
    <div className="flex items-center gap-2">
      {FEATURES.map((f, i) => (
        <motion.div
          key={i}
          animate={{ width: i === active ? 28 : 8, backgroundColor: i === active ? f.color : "#CBD5E1" }}
          transition={{ duration: 0.35 }}
          className="h-2 rounded-full"
        />
      ))}
    </div>
  );
}

/* ─── Description panel ─── */
function DescPanel({ activeIndex, side }: { activeIndex: number; side: "left" | "right" }) {
  const f = FEATURES[activeIndex];
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, x: side === "left" ? -32 : 32 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: side === "left" ? 32 : -32 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4"
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
          style={{ backgroundColor: f.color, boxShadow: `0 8px 24px ${f.glow}` }}
        >
          {f.icon}
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: f.color }}>
            {f.subtitle}
          </p>
          <h3 className="text-2xl font-extrabold mb-3" style={{ color: "#1A1A2E" }}>{f.title}</h3>
          <p className="leading-relaxed text-sm" style={{ color: "rgba(26,26,46,0.65)" }}>{f.description}</p>
        </div>
        <p className="text-6xl font-black" style={{ color: `${f.color}12` }}>0{activeIndex + 1}</p>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Scroll hint ─── */
function ScrollHint({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-1 text-slate-400"
        >
          <span className="text-xs font-medium tracking-wide">Scroll pour explorer</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main ─── */
export default function ScrollOrbit() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const rawRotation = useTransform(scrollYProgress, [0, 1], [0, -(NUM - 1) * ANGLE_STEP]);
  const rotation = useSpring(rawRotation, { stiffness: 55, damping: 22, mass: 0.8 });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      setActiveIndex(Math.min(Math.floor(v * NUM * 1.02), NUM - 1));
      if (v > 0.02) setHasScrolled(true);
    });
  }, [scrollYProgress]);

  const f = FEATURES[activeIndex];
  const isOdd = activeIndex % 2 === 1;

  return (
    <section ref={sectionRef} id="features" className="relative" style={{ height: `${(NUM + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-between py-8 px-4">

        {/* Background glow */}
        <motion.div
          className="absolute inset-0 -z-10 pointer-events-none"
          animate={{ background: `radial-gradient(ellipse 70% 55% at 50% 45%, ${f.glow}, transparent 70%)` }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 -z-20 gradient-hero" />

        {/* Header */}
        <div className="text-center flex-shrink-0">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#2B63F5" }}>
            Notre solution intégrée
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: "#1A1A2E" }}>
            Tous les outils SEO dont vous avez besoin
          </h2>
        </div>

        {/* Center row */}
        <div className="flex-1 flex items-center justify-center w-full max-w-6xl">
          <div className={`flex items-center justify-center w-full gap-8 lg:gap-16 ${isOdd ? "flex-row-reverse" : "flex-row"}`}>

            {/* Description */}
            <div className="hidden md:block w-64 lg:w-72 flex-shrink-0">
              <DescPanel activeIndex={activeIndex} side={isOdd ? "right" : "left"} />
            </div>

            {/* Orbit */}
            <div className="relative flex-shrink-0" style={{ width: 420, height: 420 }}>
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 420 420" fill="none">
                <circle cx="210" cy="210" r="200" stroke={f.color} strokeWidth="1.5" strokeDasharray="6 5" opacity="0.25" />
              </svg>
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 420 420" fill="none">
                <motion.line
                  x1="210" y1="210" x2="210" y2="10"
                  stroke={f.color} strokeWidth="1.5" strokeDasharray="4 4"
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </svg>
              <AppMockup activeIndex={activeIndex} />
              {FEATURES.map((feat, i) => (
                <FeatureNode key={i} feature={feat} index={i} rotation={rotation} isActive={i === activeIndex} />
              ))}
            </div>

            {/* Spacer */}
            <div className="hidden md:block w-64 lg:w-72 flex-shrink-0" />
          </div>
        </div>

        {/* Mobile label */}
        <div className="md:hidden text-center px-4 h-14 flex-shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-bold" style={{ color: "#1A1A2E" }}>{f.title}</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(26,26,46,0.55)" }}>{f.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <ProgressDots active={activeIndex} />
          <ScrollHint visible={!hasScrolled} />
        </div>
      </div>
    </section>
  );
}
