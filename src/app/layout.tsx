import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bárbara Moraes · Century 21 Grupo Aliados V — Site Privado",
  description:
    "Um espaço exclusivo e seguro, criado para lhe oferecer um acompanhamento personalizado. Procure casa, venda com estratégia e conte com um serviço dedicado, do início ao fim. Discrição, confiança e resultados.",
  openGraph: {
    title: "Bárbara Moraes · Century 21 Grupo Aliados V",
    description: "Um espaço exclusivo, criado para lhe oferecer um acompanhamento personalizado e soluções à sua medida.",
    type: "website",
    locale: "pt_PT",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
