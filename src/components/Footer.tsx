import Link from "next/link";

function VoiiceLogoWhite() {
  return (
    <svg viewBox="0 0 110 32" fill="none" className="h-7 w-auto" aria-label="Voiice">
      <text x="0" y="24" fontFamily="Poppins, sans-serif" fontWeight="900" fontSize="26" fill="white" letterSpacing="-0.5">
        voiice
      </text>
      <circle cx="38.5" cy="4" r="3.2" fill="#00C2B2" />
      <circle cx="50.5" cy="4" r="3.2" fill="#00C2B2" />
    </svg>
  );
}

const links = {
  "Solution": ["Audit SEO", "Mots-clés", "Backlinks", "Contenu", "Reporting"],
  "Ressources": ["Blog SEO", "Guides gratuits", "Catalogue d'experts", "Webinaires", "Cas clients"],
  "Entreprise": ["À propos", "Carrières", "Partenaires", "Contact", "Mentions légales"],
};

export default function Footer() {
  return (
    <footer className="py-16" style={{ backgroundColor: "#1A2B6D" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="col-span-2">
            <div className="mb-4">
              <VoiiceLogoWhite />
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
              La plateforme SEO tout-en-un qui maximise votre visibilité digitale. Outils, données et experts au même endroit.
            </p>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {["LinkedIn", "Twitter", "YouTube"].map((s) => (
                <Link
                  key={s}
                  href="#"
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors duration-200"
                  style={{ backgroundColor: "rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.65)" }}
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="text-white font-bold text-sm mb-4">{section}</p>
              <ul className="space-y-2.5 text-sm">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="transition-colors duration-200 hover:text-white"
                      style={{ color: "rgba(255,255,255,0.50)" }}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: "rgba(255,255,255,0.10)" }}>
          <p style={{ color: "rgba(255,255,255,0.40)" }}>© 2026 Voiice. Tous droits réservés.</p>
          <div className="flex gap-6">
            {["Politique de confidentialité", "CGU", "Cookies"].map((l) => (
              <Link key={l} href="#" className="hover:text-white transition-colors duration-200" style={{ color: "rgba(255,255,255,0.40)" }}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
