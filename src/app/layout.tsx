import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Voiice — La plateforme SEO qui maximise votre visibilité digitale",
  description:
    "Voiice vous aligne à l'une des perspectives les plus efficaces du monde : le SEO parfaitement maîtrisé. Outils + Ressources en une seule plateforme.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${poppins.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
