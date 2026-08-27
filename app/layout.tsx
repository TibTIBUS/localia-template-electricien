import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Électricité Martin | Électricien à [Votre ville]",
  description:
    "Électricien à [Votre ville] : dépannage, rénovation, tableau électrique et installations. Devis gratuit et intervention rapide.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
