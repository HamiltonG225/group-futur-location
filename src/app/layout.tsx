import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Group Futur | Location de Véhicules de Prestige & Luxe à Abidjan",
  description: "Réservez votre véhicule avec ou sans chauffeur à Abidjan (Côte d'Ivoire). Berlines, SUV, Pick-up 4x4, Vans VIP au meilleur prix.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 font-sans antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
